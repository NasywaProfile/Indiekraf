<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BlogController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\NewsletterController;
use App\Http\Controllers\Api\PortfolioController;
use App\Http\Controllers\Api\PressReleaseController;
use App\Http\Controllers\Api\PricingController;
use App\Http\Controllers\Api\ResearchController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\SiteSettingController;
use App\Http\Controllers\Api\UploadController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes for Indiekraf CMS & Website
|--------------------------------------------------------------------------
*/

// ── Publik ──────────────────────────────────────────────────────────────────

// Masuk & pemulihan akun (dibatasi per IP)
Route::middleware('throttle:admin-auth')->group(function () {
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/auth/verify-token', [AuthController::class, 'verifyToken']);
    Route::post('/auth/verify-master-key', [AuthController::class, 'verifyMasterKey']);
    Route::post('/auth/update-account', [AuthController::class, 'updateAccountWithToken']);
});

// Isi website
Route::get('/settings', [SiteSettingController::class, 'index']);
Route::get('/services', [ServiceController::class, 'index']);
Route::get('/pricing', [PricingController::class, 'index']);
Route::get('/portfolio', [PortfolioController::class, 'index']);
Route::get('/blog', [BlogController::class, 'index']);
Route::get('/research', [ResearchController::class, 'index']);
Route::post('/research/{id}/view', [ResearchController::class, 'view'])->whereNumber('id')->middleware('throttle:30,1');

// Formulir pengunjung
Route::middleware('throttle:public-form')->group(function () {
    Route::post('/contact', [ContactController::class, 'store']);
    Route::post('/newsletter', [NewsletterController::class, 'store']);
    Route::post('/press-release', [PressReleaseController::class, 'store']);
});
Route::post('/press-release/upload', [UploadController::class, 'storePublic'])
    ->middleware('throttle:public-upload');

// ── Khusus admin (wajib login) ──────────────────────────────────────────────

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/verify', [AuthController::class, 'verify']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/profile', [AuthController::class, 'getProfile']);
    Route::post('/auth/update-email', [AuthController::class, 'updateEmail']);
    Route::post('/auth/update-password', [AuthController::class, 'updatePassword']);
    Route::post('/auth/update-account-direct', [AuthController::class, 'updateAccountDirect']);
    Route::post('/auth/update-master-key', [AuthController::class, 'updateMasterKey']);

    Route::put('/settings', [SiteSettingController::class, 'updateBulk']);
    Route::put('/settings/{key}', [SiteSettingController::class, 'updateSingle']);

    Route::get('/services/all', [ServiceController::class, 'all']);
    Route::post('/services', [ServiceController::class, 'store']);
    Route::put('/services/{id}', [ServiceController::class, 'update']);
    Route::delete('/services/{id}', [ServiceController::class, 'destroy']);

    Route::get('/pricing/all', [PricingController::class, 'all']);
    Route::post('/pricing', [PricingController::class, 'store']);
    Route::put('/pricing/{id}', [PricingController::class, 'update']);
    Route::delete('/pricing/{id}', [PricingController::class, 'destroy']);

    Route::get('/portfolio/all', [PortfolioController::class, 'all']);
    Route::post('/portfolio', [PortfolioController::class, 'store']);
    Route::put('/portfolio/{id}', [PortfolioController::class, 'update']);
    Route::delete('/portfolio/{id}', [PortfolioController::class, 'destroy']);

    Route::get('/blog/all', [BlogController::class, 'all']);
    Route::post('/blog', [BlogController::class, 'store']);
    Route::put('/blog/{id}', [BlogController::class, 'update']);
    Route::delete('/blog/{id}', [BlogController::class, 'destroy']);

    Route::get('/research/all', [ResearchController::class, 'all']);
    Route::post('/research/upload', [UploadController::class, 'storePdf']);
    Route::post('/research', [ResearchController::class, 'store']);
    Route::put('/research/{id}', [ResearchController::class, 'update'])->whereNumber('id');
    Route::delete('/research/{id}', [ResearchController::class, 'destroy'])->whereNumber('id');

    Route::post('/upload', [UploadController::class, 'store']);
});

// Detail publik. Harus di bawah rute /all supaya "all" tidak terbaca sebagai id.
Route::get('/services/{id}', [ServiceController::class, 'show']);
Route::get('/pricing/{id}', [PricingController::class, 'show']);
Route::get('/portfolio/{id}', [PortfolioController::class, 'show']);
Route::get('/blog/{id}', [BlogController::class, 'show']);
