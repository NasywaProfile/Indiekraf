<?php

namespace Tests\Feature;

use App\Models\BlogPost;
use App\Models\ResearchReport;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SeoTest extends TestCase
{
    use RefreshDatabase;

    private function article(array $data = []): BlogPost
    {
        return BlogPost::create($data + [
            'title' => 'Artikel Uji', 'description' => 'Ringkasan', 'content' => str_repeat('isi artikel ', 40),
            'category' => 'Uji', 'author' => 'Uji', 'is_published' => true, 'published_at' => '2027-01-01',
        ]);
    }

    public function test_every_page_has_its_own_title_and_canonical(): void
    {
        $titles = [];
        foreach (config('seo.pages') as $page) {
            $html = $this->get($page['path'])->assertOk()->getContent();
            foreach (['<title>', 'rel="canonical"', 'name="description"', 'property="og:image"'] as $tag) {
                $this->assertSame(1, substr_count($html, $tag), "$tag di {$page['path']}");
            }
            $this->assertStringContainsString('href="' . e(rtrim(config('seo.url') . $page['path'], '/')), $html);
            preg_match('#<title>(.*?)</title>#', $html, $m);
            $titles[] = $m[1];
        }
        $this->assertSame($titles, array_unique($titles));
        $this->assertFileExists(public_path(config('seo.og_image')));
    }

    public function test_unknown_address_is_404_and_alias_redirects(): void
    {
        $this->get('/tidak-ada')->assertNotFound()->assertSee('noindex');
        $this->get('/pricing')->assertStatus(301)->assertRedirect('/harga');
        $this->get('/research')->assertStatus(301)->assertRedirect('/riset');
        $this->get('/robots.txt')->assertOk()->assertSee('Sitemap:');
    }

    public function test_drafts_and_empty_articles_stay_out_of_search(): void
    {
        $full = $this->article();
        $empty = $this->article(['title' => 'Kosong', 'content' => '']);
        $draft = $this->article(['title' => 'Draf', 'is_published' => false]);

        $this->get($full->path)->assertOk()->assertSee('index, follow, max', false);
        $this->get("/blog/{$full->id}-judul-lama")->assertRedirect($full->path);
        $this->get($empty->path)->assertOk()->assertSee('noindex, follow', false);
        $this->get($draft->path)->assertNotFound()->assertDontSee('Draf');

        $map = $this->get('/sitemap.xml')->assertOk()->getContent();
        $this->assertStringContainsString($full->path, $map);
        $this->assertStringNotContainsString($empty->path, $map);
        $this->assertStringNotContainsString($draft->path, $map);
    }

    public function test_research_page_is_indexed_only_when_it_has_reports(): void
    {
        $this->get('/riset')->assertOk()->assertSee('noindex, follow', false);
        $this->assertStringNotContainsString('/riset', $this->get('/sitemap.xml')->getContent());

        $report = ['category' => 'Uji', 'file_url' => '/uploads/a.pdf', 'published_at' => '2027-01-01'];
        ResearchReport::create($report + ['title' => 'Draf Riset', 'is_published' => false]);
        ResearchReport::create($report + ['title' => 'Riset <b>Terbit</b>', 'is_published' => true]);

        $this->get('/riset')->assertOk()->assertSee('index, follow, max', false)
            ->assertSee('Riset <b>Terbit</b>')->assertDontSee('Draf Riset');
        $this->assertStringContainsString('/riset', $this->get('/sitemap.xml')->getContent());
    }
}
