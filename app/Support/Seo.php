<?php

namespace App\Support;

use App\Models\BlogPost;
use App\Models\PortfolioItem;
use App\Models\PricingPlan;
use App\Models\ResearchReport;
use App\Models\SiteSetting;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Throwable;

/**
 * Menyisipkan metadata, data terstruktur, dan isi halaman ke HTML hasil build
 * Vite, supaya mesin pencari dan pratinjau tautan tidak menerima halaman kosong.
 * React mengganti isi #root begitu JavaScript berjalan.
 */
class Seo
{
    private ?array $settings = null;

    public function page(string $key): array
    {
        // Halaman riset tidak diindeks selama belum ada riset yang terbit.
        $noindex = $key === 'research' && $this->reports()->isEmpty();

        return ['key' => $key] + config("seo.pages.$key") + ['noindex' => $noindex, 'post' => null];
    }

    public function article(BlogPost $post): array
    {
        $title = trim($post->title);

        return [
            'key' => 'article',
            'path' => $post->path,
            'label' => $title,
            'title' => mb_strlen($title) <= 48 ? "$title | Indiekraf" : $title,
            'description' => Str::limit($this->plain($post->description ?: $post->content) ?: $title, 155),
            // Artikel tanpa isi tidak layak diindeks; otomatis terbuka setelah isinya ditulis di CMS.
            'noindex' => !$post->hasBody(),
            'post' => $post,
        ];
    }

    public function notFound(): array
    {
        return [
            'key' => 'notfound', 'path' => null, 'label' => 'Halaman tidak ditemukan',
            'title' => 'Halaman tidak ditemukan | Indiekraf',
            'description' => 'Halaman yang Anda cari tidak tersedia.',
            'noindex' => true, 'post' => null,
        ];
    }

    public function render(string $html, array $page): string
    {
        $head = $this->head($page);
        // Dibungkus supaya bisa disembunyikan selama JavaScript memuat (lihat web/index.html).
        $body = '<div id="root"><div id="seo-fallback">' . $this->body($page) . '</div></div>';

        $html = preg_replace('/<html[^>]*>/i', '<html lang="id">', $html, 1);
        $html = preg_replace('#\s*<title>.*?</title>#is', '', $html, 1);
        $html = preg_replace_callback('#</head>#i', fn () => $head . "\n  </head>", $html, 1);

        return preg_replace_callback('#<div id="root"></div>#i', fn () => $body, $html, 1);
    }

    public function sitemap(): string
    {
        $rows = [];
        foreach (config('seo.pages') as $key => $page) {
            if (!$this->page($key)['noindex']) {
                $rows[] = [$this->url($page['path']), null];
            }
        }
        foreach ($this->posts() as $post) {
            if ($post->hasBody()) {
                $rows[] = [$this->url($post->path), $post->updated_at?->toAtomString()];
            }
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n"
            . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        foreach ($rows as [$loc, $lastmod]) {
            $xml .= '  <url><loc>' . e($loc) . '</loc>' . ($lastmod ? "<lastmod>$lastmod</lastmod>" : '') . "</url>\n";
        }

        return $xml . '</urlset>' . "\n";
    }

    public function robots(): string
    {
        // /api sengaja tidak diblokir: Googlebot memerlukannya untuk merender halaman.
        return "User-agent: *\nDisallow: /cms\nDisallow: /admin\n\nSitemap: " . $this->url('/sitemap.xml') . "\n";
    }

    public function url(string $path): string
    {
        return Str::startsWith($path, ['http://', 'https://']) ? $path : config('seo.url') . '/' . ltrim($path, '/');
    }

    private function head(array $page): string
    {
        $post = $page['post'];
        $url = $page['path'] ? $this->url($page['path']) : null;
        $meta = fn (string $attr, string $name, ?string $value) => $value ? "<meta $attr=\"$name\" content=\"" . e($value) . '">' : null;

        $tags = [
            '<title>' . e($page['title']) . '</title>',
            $meta('name', 'description', $page['description']),
            $meta('name', 'robots', $page['noindex'] ? 'noindex, follow' : 'index, follow, max-image-preview:large'),
            $url ? '<link rel="canonical" href="' . e($url) . '">' : null,
            $meta('name', 'google-site-verification', config('seo.google_site_verification')),
            $meta('name', 'theme-color', '#283593'),
            '<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96.png">',
            '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
            $meta('property', 'og:type', $post ? 'article' : 'website'),
            $meta('property', 'og:site_name', config('seo.site_name')),
            $meta('property', 'og:locale', 'id_ID'),
            $meta('property', 'og:title', $page['title']),
            $meta('property', 'og:description', $page['description']),
            $meta('property', 'og:url', $url),
            $meta('property', 'og:image', $this->url($post?->image_url ?: config('seo.og_image'))),
            $meta('name', 'twitter:card', 'summary_large_image'),
        ];

        if (!$page['noindex']) {
            $tags[] = '<script type="application/ld+json">' . $this->json(['@context' => 'https://schema.org', '@graph' => $this->schema($page)]) . '</script>';
        }

        // Dipakai React untuk memperbarui judul saat pengunjung berpindah halaman.
        $pages = array_map(fn ($p) => ['title' => $p['title'], 'description' => $p['description']], config('seo.pages'));
        $tags[] = '<script>window.__SEO__=' . $this->json(['url' => config('seo.url'), 'notFound' => $page['key'] === 'notfound', 'pages' => $pages]) . '</script>';

        return '    ' . implode("\n    ", array_filter($tags));
    }

    private function schema(array $page): array
    {
        $org = config('seo.organization');
        $orgId = $this->url('/#organization');
        $url = $this->url($page['path']);

        $graph = [
            array_filter([
                '@type' => 'ProfessionalService',
                '@id' => $orgId,
                'name' => 'Indiekraf',
                'legalName' => $org['legal_name'],
                'url' => $this->url('/'),
                'logo' => $this->url('/logo-full.png'),
                'image' => $this->url(config('seo.og_image')),
                'description' => config('seo.pages.home.description'),
                'foundingDate' => $org['founded'],
                'email' => $this->setting('contact_email'),
                'telephone' => $org['phone'],
                'address' => [
                    '@type' => 'PostalAddress',
                    'streetAddress' => $org['street'],
                    'addressLocality' => $org['city'],
                    'addressRegion' => $org['region'],
                    'postalCode' => $org['postal_code'],
                    'addressCountry' => 'ID',
                ],
                'areaServed' => 'ID',
                'sameAs' => $this->socials(),
            ]),
            [
                '@type' => 'WebSite',
                '@id' => $this->url('/#website'),
                'url' => $this->url('/'),
                'name' => config('seo.site_name'),
                'inLanguage' => 'id',
                'publisher' => ['@id' => $orgId],
            ],
        ];

        if ($page['key'] !== 'home') {
            $trail = [['Beranda', $this->url('/')]];
            if ($page['post']) {
                $trail[] = ['Blog', $this->url(config('seo.pages.blog.path'))];
            }
            $trail[] = [$page['label'], $url];
            $graph[] = [
                '@type' => 'BreadcrumbList',
                'itemListElement' => array_map(fn ($i, $t) => [
                    '@type' => 'ListItem', 'position' => $i + 1, 'name' => $t[0], 'item' => $t[1],
                ], array_keys($trail), $trail),
            ];
        }

        if ($page['key'] === 'services') {
            foreach ($this->pillars() as $pillar) {
                $graph[] = array_filter([
                    '@type' => 'Service',
                    'name' => $pillar['title'],
                    'description' => $pillar['description'],
                    'serviceType' => $pillar['items'],
                    'provider' => ['@id' => $orgId],
                    'areaServed' => 'ID',
                ]);
            }
        }

        if ($post = $page['post']) {
            $graph[] = array_filter([
                '@type' => 'BlogPosting',
                'headline' => trim($post->title),
                'description' => $page['description'],
                'image' => $post->image_url ? $this->url($post->image_url) : null,
                'datePublished' => ($post->published_at ?? $post->created_at)?->toAtomString(),
                'dateModified' => $post->updated_at?->toAtomString(),
                'author' => ['@type' => 'Organization', 'name' => $post->author ?: 'Tim Indiekraf', 'url' => $this->url('/')],
                'publisher' => ['@id' => $orgId],
                'mainEntityOfPage' => $url,
                'inLanguage' => 'id',
            ]);
        }

        return $graph;
    }

    private function body(array $page): string
    {
        $h = fn (string $tag, ?string $text) => trim((string) $text) === '' ? '' : "<$tag>" . e(trim($text)) . "</$tag>";
        $about = fn () => $this->paragraphs($this->setting('about_description_id', $this->setting('about.content1')));
        $org = config('seo.organization');
        $intro = $h('h1', $page['label']) . $h('p', $page['description']);
        $nav = '';
        foreach (config('seo.pages') as $p) {
            $nav .= '<a href="' . e($p['path']) . '" style="margin-right:16px">' . e($p['label']) . '</a>';
        }

        $main = match ($page['key']) {
            'home' => $h('h1', $this->setting('hero_title_id', 'Ekosistem Kreatif Digital Indonesia'))
                . $h('p', $this->setting('hero_subtitle_id', $page['description']))
                . $h('h2', 'Tentang Indiekraf') . $about()
                . $h('h2', 'Layanan & Ekosistem Kami') . $this->pillarsHtml('h3'),
            'about' => $h('h1', $page['label']) . $about()
                . $h('h2', 'Visi') . $h('p', $this->plain($this->setting('about_vision_id')))
                . $h('h2', 'Misi') . $this->paragraphs($this->setting('about_mission_id')),
            'services' => $intro . $this->pillarsHtml('h2'),
            'pricing' => $intro . $this->pricingHtml(),
            'portfolio' => $intro . $this->portfolioHtml(),
            'blog' => $intro . $this->blogHtml(),
            'research' => $intro . $this->researchHtml(),
            'contact' => $intro
                . $h('p', $org['legal_name'])
                . $h('p', "{$org['street']}, {$org['city']}, {$org['region']} {$org['postal_code']}")
                . $h('p', $this->setting('contact_email'))
                . '<p><a href="https://wa.me/' . e(ltrim($org['phone'], '+')) . '">WhatsApp ' . e($org['phone']) . '</a></p>'
                . $h('p', $this->setting('contact_hours_val_id')),
            // Isi HTML dari CMS diturunkan menjadi teks agar tidak ada skrip yang ikut terkirim dari server.
            'article' => '<article>' . $h('h1', $page['label']) . $h('p', $this->plain($page['post']->description))
                . $this->paragraphs($page['post']->content) . '</article>',
            default => $h('h1', $page['label']) . '<p>Silakan kembali ke <a href="/">beranda</a>.</p>',
        };

        return '<div style="max-width:960px;margin:0 auto;padding:24px;font-family:Roboto,system-ui,sans-serif;line-height:1.6;color:#0A2472">'
            . "<nav>$nav</nav><main>$main</main></div>";
    }

    private function blogHtml(): string
    {
        $out = '';
        foreach ($this->posts() as $post) {
            $out .= '<h2><a href="' . e($post->path) . '">' . e(trim($post->title)) . '</a></h2><p>' . e($this->plain($post->description)) . '</p>';
        }

        return $out;
    }

    private function researchHtml(): string
    {
        $out = '';
        foreach ($this->reports() as $report) {
            $title = e(trim($report->title));
            if ($report->type !== 'data') {
                $out .= '<h2><a href="' . e($report->file_url) . '">' . $title . '</a></h2><p>' . e($this->plain($report->description)) . '</p>';

                continue;
            }
            $out .= '<h2>' . $title . '</h2><p>' . e($this->plain($report->description)) . '</p><ul>';
            foreach ($report->chart_data ?? [] as $row) {
                $out .= '<li>' . e($row['label'] . ': ' . $row['value'] . ' ' . $report->unit) . '</li>';
            }
            $out .= '</ul><p>Sumber: ' . e($report->source_name) . '</p>';
        }

        return $out;
    }

    private function portfolioHtml(): string
    {
        $out = '';
        foreach ($this->safely(fn () => PortfolioItem::where('is_active', true)->orderBy('sort_order')->get()) as $item) {
            $out .= '<h2>' . e(trim($item->title)) . '</h2>'
                . ($item->client && $item->client !== $item->title ? '<p>Klien: ' . e($item->client) . '</p>' : '')
                . '<p>' . e($this->plain($item->description)) . '</p>';
        }

        return $out;
    }

    private function pricingHtml(): string
    {
        $out = '';
        foreach ($this->safely(fn () => PricingPlan::where('is_active', true)->orderBy('sort_order')->get())->groupBy('category') as $name => $plans) {
            $out .= '<h2>' . e($name) . '</h2><ul>';
            foreach ($plans as $plan) {
                $out .= '<li>' . e($plan->title ?? $plan->name) . ': ' . e($plan->price) . '</li>';
            }
            $out .= '</ul>';
        }

        return $out;
    }

    private function pillarsHtml(string $tag): string
    {
        $out = '';
        foreach ($this->pillars() as $pillar) {
            $out .= "<$tag>" . e($pillar['title']) . "</$tag><p>" . e($pillar['description']) . '</p>';
            if ($pillar['items']) {
                $out .= '<ul>' . implode('', array_map(fn ($i) => '<li>' . e($i) . '</li>', $pillar['items'])) . '</ul>';
            }
        }

        return $out;
    }

    private function pillars(): array
    {
        $data = json_decode((string) $this->setting('services_pillars_list'), true);

        return collect(is_array($data) ? $data : [])
            ->filter(fn ($p) => is_array($p) && !empty($p['title']))
            ->map(fn ($p) => [
                'title' => $p['title'],
                'description' => $this->plain($p['description_id'] ?? $p['description'] ?? ''),
                'items' => array_values(array_filter(array_map(fn ($c) => $c['title'] ?? null, $p['cards'] ?? []))),
            ])->values()->all();
    }

    private function socials(): array
    {
        return array_map(fn ($key, $default) => $this->setting($key, $default), [
            'social_instagram', 'social_facebook', 'social_twitter', 'social_youtube', 'social_linkedin',
        ], [
            'https://instagram.com/indiekraf', 'https://facebook.com/indiekraf', 'https://x.com/indiekraf',
            'https://youtube.com/@indiekraf', 'https://linkedin.com/company/indiekraf',
        ]);
    }

    private function posts()
    {
        return $this->safely(fn () => BlogPost::where('is_published', true)->latest()->get());
    }

    private function reports()
    {
        return $this->safely(fn () => ResearchReport::where('is_published', true)->orderByDesc('published_at')->orderByDesc('id')->get());
    }

    private function paragraphs(?string $text): string
    {
        $text = preg_replace(
            ['#<(script|style)\b.*?</\1>#is', '#<br\s*/?>|</(p|h[1-6]|li|div|blockquote)>#i'],
            ['', "\n"],
            (string) $text
        );
        $text = html_entity_decode(strip_tags($text), ENT_QUOTES | ENT_HTML5, 'UTF-8');

        return collect(preg_split('/\R+/u', $text) ?: [])->map(fn ($p) => trim($p))->filter()
            ->map(fn ($p) => '<p>' . e($p) . '</p>')->implode('');
    }

    private function plain(?string $text): string
    {
        $text = html_entity_decode(strip_tags((string) $text), ENT_QUOTES | ENT_HTML5, 'UTF-8');

        return trim(preg_replace(['/[^\P{C}\s]+/u', '/\s+/u'], ['', ' '], $text) ?? '');
    }

    private function setting(string $key, ?string $default = null): ?string
    {
        $this->settings ??= $this->safely(fn () => SiteSetting::pluck('value', 'key'))->all();
        $value = $this->settings[$key] ?? null;

        return is_string($value) && trim($value) !== '' ? $value : $default;
    }

    /** Gangguan database tidak boleh menjatuhkan halaman publik. */
    private function safely(callable $query)
    {
        try {
            return $query();
        } catch (Throwable $e) {
            Log::warning('SEO: ' . $e->getMessage());

            return collect();
        }
    }

    private function json(array $data): string
    {
        return json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_INVALID_UTF8_SUBSTITUTE);
    }
}
