<?php

use App\Models\BlogPost;
use App\Support\Seo;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes for Indiekraf Website & CMS
|--------------------------------------------------------------------------
*/

// Nama berkas tidak boleh memuat garis miring: di Windows "..\" bisa keluar dari folder unggahan.
$fileName = '[^/\\\\]+';

// Serve uploads directly
Route::get('/uploads/{file}', function ($file) {
    $path = public_path('uploads/' . $file);
    if (!File::exists($path)) {
        $path = storage_path('app/public/uploads/' . $file);
    }
    if (File::exists($path)) {
        return response()->file($path);
    }
    abort(404);
})->where('file', $fileName);
Route::get('/storage/uploads/{file}', function ($file) {
    $path = public_path('uploads/' . $file);
    if (!File::exists($path)) {
        $path = storage_path('app/public/uploads/' . $file);
    }
    if (File::exists($path)) {
        return response()->file($path);
    }
    abort(404);
})->where('file', $fileName);

// Serve compiled Vite assets in dist/assets
Route::get('/assets/{file}', function ($file) {
    $path = base_path('dist/assets/' . $file);
    if (!File::exists($path)) {
        $path = public_path('dist/assets/' . $file);
    }
    if (File::exists($path)) {
        $mime = 'text/plain';
        if (str_ends_with($file, '.css')) $mime = 'text/css';
        if (str_ends_with($file, '.js')) $mime = 'application/javascript';
        return response()->file($path, ['Content-Type' => $mime]);
    }
    abort(404);
})->where('file', $fileName);

// Serve CMS Admin SPA (/cms and /admin)
$serveCms = function () {
    $paths = [
        base_path('dist/cms/index.html'),
        public_path('dist/cms/index.html'),
        public_path('cms/index.html'),
        base_path('dist/admin.html'),
        public_path('admin.html'),
        base_path('cms/index.html'),
    ];
    foreach ($paths as $path) {
        if (File::exists($path) && is_file($path)) {
            return response(File::get($path), 200, ['Content-Type' => 'text/html']);
        }
    }
    return response('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Indiekraf CMS</title></head><body style="font-family:sans-serif;text-align:center;padding:50px;"><h2>Sistem sedang memperbarui aset...</h2><p>Silakan muat ulang halaman ini dalam beberapa detik.</p></body></html>', 503, ['Content-Type' => 'text/html']);
};

Route::get('/cms/{any?}', $serveCms)->where('any', '.*');
Route::get('/admin/{any?}', $serveCms)->where('any', '.*');

// SEO: robots.txt & sitemap.xml
Route::get('/robots.txt', fn (Seo $seo) => response($seo->robots(), 200, ['Content-Type' => 'text/plain; charset=UTF-8']));
Route::get('/sitemap.xml', fn (Seo $seo) => response($seo->sitemap(), 200, ['Content-Type' => 'application/xml; charset=UTF-8']));

// Serve Main Website SPA
$serveSite = function (Seo $seo, array $page, int $status = 200) {
    foreach ([base_path('dist/web/index.html'), public_path('dist/web/index.html'), base_path('web/index.html')] as $path) {
        if (File::exists($path) && is_file($path)) {
            return response($seo->render(File::get($path), $page), $status, ['Content-Type' => 'text/html']);
        }
    }
    return response('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Indiekraf</title></head><body style="font-family:sans-serif;text-align:center;padding:50px;"><h2>Sistem sedang memperbarui aset...</h2><p>Silakan muat ulang halaman ini dalam beberapa detik.</p></body></html>', 503, ['Content-Type' => 'text/html']);
};

foreach (config('seo.pages') as $key => $page) {
    Route::get($page['path'], fn (Seo $seo) => $serveSite($seo, $seo->page($key)));
}
foreach (config('seo.aliases') as $alias => $key) {
    Route::permanentRedirect($alias, config("seo.pages.$key.path"));
}

Route::get('/blog/{slug}', function (Seo $seo, string $slug) use ($serveSite) {
    $post = BlogPost::where('is_published', true)->find((int) $slug);
    if (!$post) {
        return $serveSite($seo, $seo->notFound(), 404);
    }
    if ('/blog/' . $slug !== $post->path) {
        return redirect($post->path, 301);
    }
    return $serveSite($seo, $seo->article($post));
})->where('slug', '[0-9]+(-[^/]*)?');

// Alamat yang tidak dikenal harus berstatus 404, bukan salinan beranda.
Route::get('/{any?}', fn (Seo $seo) => $serveSite($seo, $seo->notFound(), 404))->where('any', '.*');
