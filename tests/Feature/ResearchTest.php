<?php

namespace Tests\Feature;

use App\Models\AdminUser;
use App\Models\ResearchReport;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class ResearchTest extends TestCase
{
    use RefreshDatabase;

    private array $report = [
        'title' => 'Riset Uji',
        'category' => 'Pendidikan',
        'file_url' => '/uploads/uji.pdf',
        'published_at' => '2027-01-01',
        'is_published' => true,
    ];

    private function asAdmin(): static
    {
        $admin = AdminUser::create(['username' => 'admin-uji', 'password_hash' => 'x', 'name' => 'Uji']);

        return $this->withToken($admin->createToken('t')->plainTextToken);
    }

    public function test_admin_can_manage_reports_and_drafts_stay_hidden(): void
    {
        $this->asAdmin();
        $id = $this->postJson('/api/research', $this->report)->assertOk()->json('id');
        $this->getJson('/api/research')->assertOk()->assertJsonCount(1)
            ->assertJsonPath('0.published_at', '2027-01-01');

        $this->putJson("/api/research/$id", ['is_published' => false] + $this->report)->assertOk();
        $this->getJson('/api/research')->assertOk()->assertJsonCount(0);
        $this->getJson('/api/research/all')->assertOk()->assertJsonCount(1);

        $this->deleteJson("/api/research/$id")->assertOk();
        $this->assertSame(0, ResearchReport::count());
    }

    public function test_rejects_unsafe_links_and_missing_file(): void
    {
        $this->asAdmin();
        foreach (['javascript:alert(1)', '//jahat.test/x.pdf', ''] as $url) {
            $this->postJson('/api/research', ['file_url' => $url] + $this->report)->assertStatus(422);
        }
    }

    public function test_data_entry_needs_numbers_and_source_and_counts_views(): void
    {
        $this->asAdmin();
        $data = [
            'type' => 'data', 'title' => 'Jumlah Uji', 'category' => 'Pendidikan', 'chart_type' => 'bar',
            'chart_data' => [['label' => '2024', 'value' => 10.5], ['label' => '2025', 'value' => 12]],
            'unit' => 'ribu', 'source_name' => 'BPS', 'is_published' => true,
        ];
        foreach ([['source_name' => ''], ['chart_type' => 'pie'], ['chart_data' => []], ['chart_data' => [['label' => 'a', 'value' => 'x'], ['label' => 'b', 'value' => 1]]], ['source_url' => 'javascript:alert(1)']] as $bad) {
            $this->postJson('/api/research', $bad + $data)->assertStatus(422);
        }
        $id = $this->postJson('/api/research', $data)->assertOk()->json('id');

        $this->postJson("/api/research/$id/view")->assertOk();
        $this->getJson('/api/research')->assertOk()
            ->assertJsonPath('0.chart_data.0.value', 10.5)->assertJsonPath('0.views', 1);
        $this->get('/riset')->assertOk()->assertSee('2024: 10.5 ribu')->assertSee('Sumber: BPS');

        $this->putJson("/api/research/$id", ['is_published' => false] + $data)->assertOk();
        $this->postJson("/api/research/$id/view")->assertOk();
        $this->assertSame(1, ResearchReport::find($id)->views);
    }

    public function test_only_pdf_can_be_uploaded(): void
    {
        $this->app->usePublicPath(sys_get_temp_dir() . '/indiekraf-test-public');
        $this->app->useStoragePath(sys_get_temp_dir() . '/indiekraf-test-storage');
        config(['filesystems.disks.public.root' => storage_path('app/public')]);
        $file = function (string $name, string $content) {
            $path = tempnam(sys_get_temp_dir(), 'pdf');
            file_put_contents($path, $content);

            return new UploadedFile($path, $name, null, null, true);
        };

        $this->asAdmin();
        $url = $this->post('/api/research/upload', ['file' => $file('a.pdf', "%PDF-1.4\n%%EOF")])->assertOk()->json('url');
        $this->assertStringEndsWith('.pdf', $url);
        $this->post('/api/research/upload', ['file' => $file('b.pdf', '<html><script></script></html>')])->assertStatus(422);
    }
}
