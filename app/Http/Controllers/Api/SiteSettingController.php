<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\Request;

class SiteSettingController extends Controller
{
    /** Kredensial admin: tidak boleh dibaca atau diubah lewat API pengaturan. */
    private const PROTECTED_KEYS = ['admin_master_key', 'admin_active_password'];

    private function isProtected(string $key): bool
    {
        return in_array(strtolower(trim($key)), self::PROTECTED_KEYS, true);
    }

    public function index()
    {
        $rows = SiteSetting::whereNotIn('key', self::PROTECTED_KEYS)->get();
        $settings = [];
        foreach ($rows as $row) {
            $settings[$row->key] = $row->value;
        }

        return response()->json($settings);
    }

    public function updateSingle(Request $request, string $key)
    {
        if ($this->isProtected($key)) {
            return response()->json(['error' => 'Pengaturan ini tidak bisa diubah dari sini.'], 403);
        }

        $value = $request->input('value');
        SiteSetting::updateOrCreate(
            ['key' => $key],
            ['value' => $value]
        );

        return response()->json(['success' => true]);
    }

    public function updateBulk(Request $request)
    {
        $settings = $request->all();
        $updatedCount = 0;

        foreach ($settings as $key => $value) {
            if (is_string($key) && !$this->isProtected($key)) {
                SiteSetting::updateOrCreate(
                    ['key' => $key],
                    ['value' => is_array($value) ? json_encode($value) : $value]
                );
                $updatedCount++;
            }
        }

        return response()->json(['success' => true, 'updated' => $updatedCount]);
    }
}
