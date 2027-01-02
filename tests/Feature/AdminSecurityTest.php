<?php

namespace Tests\Feature;

use App\Models\AdminUser;
use App\Models\BlogPost;
use App\Models\SiteSetting;
use Database\Seeders\AdminUserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class AdminSecurityTest extends TestCase
{
    use RefreshDatabase;

    private const PASSWORD = 'password-uji-123';

    private function admin(): AdminUser
    {
        return AdminUser::create([
            'username' => 'admin-uji',
            'email' => 'admin@example.test',
            'password_hash' => Hash::make(self::PASSWORD),
            'name' => 'Admin Uji',
        ]);
    }

    private function login(string $password = self::PASSWORD, string $username = 'admin-uji')
    {
        return $this->postJson('/api/auth/login', compact('username', 'password'));
    }

    public static function adminRoutes(): array
    {
        $routes = [
            ['POST', '/api/auth/verify'], ['POST', '/api/auth/logout'], ['GET', '/api/auth/profile'],
            ['POST', '/api/auth/update-email'], ['POST', '/api/auth/update-password'],
            ['POST', '/api/auth/update-account-direct'], ['POST', '/api/auth/update-master-key'],
            ['PUT', '/api/settings'], ['PUT', '/api/settings/hero_title_id'], ['POST', '/api/upload'],
            ['POST', '/api/research/upload'],
        ];
        foreach (['services', 'pricing', 'portfolio', 'blog', 'research'] as $name) {
            array_push($routes, ['GET', "/api/$name/all"], ['POST', "/api/$name"],
                ['PUT', "/api/$name/1"], ['DELETE', "/api/$name/1"]);
        }

        return $routes;
    }

    #[DataProvider('adminRoutes')]
    public function test_admin_routes_reject_guests(string $method, string $url): void
    {
        $this->admin();
        // Tanpa header Accept, seperti permintaan curl biasa.
        $this->call($method, $url)->assertStatus(401);
        $this->withToken('1|token-palsu')->call($method, $url)->assertStatus(401);
    }

    public function test_public_content_stays_public(): void
    {
        foreach (['settings', 'services', 'pricing', 'portfolio', 'blog', 'research'] as $name) {
            $this->getJson("/api/$name")->assertOk();
        }
    }

    public function test_login_gives_access_and_profile_has_no_secrets(): void
    {
        $this->admin();
        SiteSetting::create(['key' => 'admin_active_password', 'value' => 'rahasia-lama']);
        $token = $this->login()->assertOk()->json('token');

        $this->withToken($token)->postJson('/api/auth/verify')->assertOk()->assertJson(['valid' => true]);
        $profile = $this->withToken($token)->getJson('/api/auth/profile')->assertOk();
        $this->assertSame(['id', 'username', 'name', 'email'], array_keys($profile->json()));
        $this->withToken($token)->putJson('/api/settings', ['hero_title_id' => 'Baru'])->assertOk();
        $this->assertSame('Baru', SiteSetting::where('key', 'hero_title_id')->value('value'));
    }

    public function test_login_rejects_wrong_username_and_raw_hash(): void
    {
        $user = $this->admin();
        $this->login(self::PASSWORD, 'salah')->assertStatus(401);
        $this->login($user->password_hash)->assertStatus(401);
        $this->login('salah')->assertStatus(401);
    }

    public function test_login_accepts_legacy_2a_hash(): void
    {
        $user = $this->admin();
        $user->update(['password_hash' => '$2a$' . substr($user->password_hash, 4)]);
        $this->login()->assertOk();
    }

    public function test_login_is_rate_limited(): void
    {
        $this->admin();
        for ($i = 0; $i < 10; $i++) {
            $this->login('salah')->assertStatus(401);
        }
        $this->login('salah')->assertStatus(429);
    }

    public function test_settings_never_expose_or_change_credentials(): void
    {
        $token = $this->admin()->createToken('t')->plainTextToken;
        SiteSetting::create(['key' => 'admin_master_key', 'value' => 'kunci-lama']);
        SiteSetting::create(['key' => 'admin_active_password', 'value' => 'rahasia-lama']);

        $json = $this->getJson('/api/settings')->assertOk()->json();
        $this->assertArrayNotHasKey('admin_master_key', $json);
        $this->assertArrayNotHasKey('admin_active_password', $json);

        $this->withToken($token)->putJson('/api/settings', ['admin_master_key' => 'x'])->assertOk();
        $this->withToken($token)->putJson('/api/settings/admin_master_key', ['value' => 'x'])->assertForbidden();
        $this->assertSame('kunci-lama', SiteSetting::where('key', 'admin_master_key')->value('value'));
    }

    public function test_account_reset_requires_valid_unexpired_single_use_token(): void
    {
        config(['auth.admin.master_key' => 'master-key-uji-123']);
        $this->admin();
        $new = ['username' => 'admin-baru', 'password' => 'password-baru-123'];

        $this->postJson('/api/auth/update-account', $new + ['token' => '000000'])->assertStatus(422);
        $this->login()->assertOk();

        $this->postJson('/api/auth/verify-master-key', ['master_key' => 'salah'])->assertStatus(422);
        $verify = fn () => $this->postJson('/api/auth/verify-master-key', ['master_key' => 'master-key-uji-123'])
            ->assertOk()->json('token');

        $expired = $verify();
        $this->travel(16)->minutes();
        $this->postJson('/api/auth/update-account', $new + ['token' => $expired])->assertStatus(422);

        $token = $verify();
        $this->postJson('/api/auth/update-account', $new + ['token' => $token])->assertOk();
        $this->postJson('/api/auth/update-account', $new + ['token' => $token])->assertStatus(422);
        $this->login('password-baru-123', 'admin-baru')->assertOk();
    }

    public function test_master_key_has_no_default_and_is_stored_hashed(): void
    {
        config(['auth.admin.master_key' => null]);
        $token = $this->admin()->createToken('t')->plainTextToken;
        $check = fn (string $key) => $this->postJson('/api/auth/verify-master-key', ['master_key' => $key]);

        $check('apa-saja')->assertStatus(422);
        SiteSetting::create(['key' => 'admin_master_key', 'value' => 'kunci-lama-polos']);
        $check('kunci-lama-polos')->assertStatus(422);

        $this->withToken($token)->postJson('/api/auth/update-master-key', ['master_key' => 'kunci-baru-123'])
            ->assertOk()->assertJsonMissingPath('master_key');
        $this->assertNotSame('kunci-baru-123', SiteSetting::where('key', 'admin_master_key')->value('value'));
        $check('kunci-baru-123')->assertOk();
    }

    public function test_password_change_logs_out_other_sessions_and_removes_plaintext(): void
    {
        $user = $this->admin();
        $other = $user->createToken('lain');
        $mine = $user->createToken('saya');
        SiteSetting::create(['key' => 'admin_active_password', 'value' => 'rahasia-lama']);

        $this->withToken($mine->plainTextToken)->postJson('/api/auth/update-account-direct', [
            'username' => 'admin-uji', 'password' => 'password-baru-123',
        ])->assertOk();

        $this->assertDatabaseMissing('personal_access_tokens', ['id' => $other->accessToken->id]);
        $this->assertDatabaseHas('personal_access_tokens', ['id' => $mine->accessToken->id]);
        $this->assertDatabaseMissing('site_settings', ['key' => 'admin_active_password']);
        $this->login('password-baru-123')->assertOk();
    }

    public function test_blog_drafts_are_hidden(): void
    {
        $base = ['category' => 'a', 'title' => 'a', 'description' => 'a', 'content' => 'a', 'type' => 'marketing'];
        $draft = BlogPost::create($base + ['is_published' => false]);
        $live = BlogPost::create($base + ['is_published' => true]);

        $this->getJson("/api/blog/{$draft->id}")->assertNotFound();
        $this->getJson("/api/blog/{$live->id}")->assertOk();
    }

    public function test_uploads_ignore_client_extension_and_public_upload_rejects_svg(): void
    {
        $this->app->usePublicPath(sys_get_temp_dir() . '/indiekraf-test-public');
        $this->app->useStoragePath(sys_get_temp_dir() . '/indiekraf-test-storage');
        config(['filesystems.disks.public.root' => storage_path('app/public')]);
        $gif = "GIF89a\x01\x00\x01\x00\x80\x00\x00\x00\x00\x00\xff\xff\xff!\xf9\x04\x01\x00\x00\x00\x00,\x00\x00\x00\x00\x01\x00\x01\x00\x00\x02\x02D\x01\x00;";

        // Bukan UploadedFile::fake(), karena itu menebak tipe dari nama file.
        $upload = function (string $name, string $content) {
            $path = tempnam(sys_get_temp_dir(), 'img');
            file_put_contents($path, $content);

            return new UploadedFile($path, $name, null, null, true);
        };

        $url = $this->post('/api/press-release/upload', ['image' => $upload('jahat.html', $gif)])
            ->assertOk()->json('url');
        $this->assertStringEndsWith('.gif', $url);

        $svg = '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>';
        $this->post('/api/press-release/upload', ['image' => $upload('x.svg', $svg)])
            ->assertStatus(422);
    }

    public function test_seeder_needs_env_password_and_never_overwrites(): void
    {
        config(['auth.admin.password' => null]);
        $this->seed(AdminUserSeeder::class);
        $this->assertSame(0, AdminUser::count());

        config(['auth.admin.password' => self::PASSWORD, 'auth.admin.username' => 'admin-uji']);
        $this->seed(AdminUserSeeder::class);
        $this->login()->assertOk();

        config(['auth.admin.password' => 'password-lain-123']);
        $this->seed(AdminUserSeeder::class);
        $this->login()->assertOk();
    }

    public function test_visitor_forms_are_rate_limited_and_reject_huge_text(): void
    {
        $this->postJson('/api/press-release', ['article' => str_repeat('a', 50001)])->assertStatus(422);
        for ($i = 0; $i < 4; $i++) {
            $this->postJson('/api/newsletter', ['email' => 'uji@example.com'])->assertOk();
        }
        foreach (['newsletter', 'contact', 'press-release'] as $form) {
            $this->postJson("/api/$form", ['email' => 'uji@example.com'])->assertStatus(429);
        }
    }

    public function test_upload_urls_cannot_leave_the_folder(): void
    {
        foreach (['/uploads/', '/storage/uploads/', '/assets/'] as $base) {
            foreach (['..%5C..%5Ccomposer.json', '..%2F..%2Fcomposer.json', '..%5C..%2Fcomposer.json'] as $file) {
                $this->get($base . $file)->assertNotFound();
            }
        }
    }

    public function test_logout_revokes_token_and_sessions_expire(): void
    {
        $this->admin();
        $first = $this->login()->json('token');
        $second = $this->login()->json('token');

        $this->withToken($first)->postJson('/api/auth/logout')->assertOk();
        $this->app['auth']->forgetGuards();
        $this->withToken($first)->getJson('/api/auth/profile')->assertStatus(401);
        $this->app['auth']->forgetGuards();
        $this->withToken($second)->getJson('/api/auth/profile')->assertOk();

        $this->travel(8)->days();
        $this->app['auth']->forgetGuards();
        $this->withToken($second)->getJson('/api/auth/profile')->assertStatus(401);
    }

    public function test_inactive_items_are_hidden(): void
    {
        $token = $this->admin()->createToken('t')->plainTextToken;
        $items = ['portfolio' => ['title' => 'a'], 'pricing' => ['name' => 'a', 'slug' => 'a', 'category' => 'a'], 'services' => ['title' => 'a', 'slug' => 'a']];
        foreach ($items as $name => $data) {
            $id = $this->withToken($token)->postJson("/api/$name", $data + ['is_active' => true])->assertOk()->json('id');
            $this->getJson("/api/$name/$id")->assertOk();
            $this->withToken($token)->putJson("/api/$name/$id", $data + ['is_active' => false])->assertOk();
            $this->getJson("/api/$name/$id")->assertNotFound();
        }
    }

    public function test_security_headers_are_sent(): void
    {
        foreach (['/', '/cms', '/api/settings'] as $url) {
            $this->get($url)->assertHeader('X-Frame-Options', 'SAMEORIGIN')->assertHeader('X-Content-Type-Options', 'nosniff');
        }
    }
}
