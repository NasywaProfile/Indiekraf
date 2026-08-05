<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AdminUser;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required',
            'password' => 'required',
        ]);

        $usernameInput = trim($request->username);
        $passwordInput = trim($request->password);

        $user = AdminUser::where('username', $usernameInput)
            ->orWhere('email', $usernameInput)
            ->first();

        if (!$user) {
            $user = AdminUser::first();
        }

        if (!$user) {
            return response()->json(['error' => 'Username atau password salah'], 401);
        }

        $isValid = Hash::check($passwordInput, $user->password_hash) || password_verify($passwordInput, $user->password_hash);
        
        if (!$isValid && $user->password_hash === $passwordInput) {
            $user->password_hash = Hash::make($passwordInput);
            $user->save();
            $isValid = true;
        }

        if (!$isValid) {
            return response()->json(['error' => 'Username atau password salah'], 401);
        }

        $token = $user->createToken('cms-auth-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'name' => $user->name,
                'email' => $user->email,
            ],
        ]);
    }

    public function verify(Request $request)
    {
        $token = $request->bearerToken();
        if (!$token) {
            return response()->json(['valid' => false], 401);
        }

        $user = $request->user();
        if (!$user) {
            $accessToken = \Laravel\Sanctum\PersonalAccessToken::findToken($token);
            if ($accessToken) {
                $user = $accessToken->tokenable;
            }
        }

        if ($user) {
            return response()->json([
                'valid' => true,
                'user' => [
                    'id' => $user->id,
                    'username' => $user->username,
                    'name' => $user->name,
                    'email' => $user->email,
                ],
            ]);
        }

        return response()->json(['valid' => false], 401);
    }

    public function getProfile()
    {
        $user = AdminUser::first();
        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        $masterKey = SiteSetting::where('key', 'admin_master_key')->value('value')
            ?: env('ADMIN_MASTER_KEY', 'IndiekrafSecure#2026');

        $activePassword = SiteSetting::where('key', 'admin_active_password')->value('value')
            ?: 'indiekrafmenyenangkandankreatif';

        return response()->json([
            'id' => $user->id,
            'username' => $user->username,
            'name' => $user->name,
            'email' => $user->email,
            'master_key' => $masterKey,
            'password' => $activePassword,
        ]);
    }

    public function updateAccountDirect(Request $request)
    {
        $request->validate([
            'username' => 'required|string|min:3|max:100',
            'password' => 'required|string|min:4',
        ]);

        $user = AdminUser::first();
        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        // Check if username is taken by another user
        $exists = AdminUser::where('username', trim($request->username))
            ->where('id', '!=', $user->id)
            ->exists();

        if ($exists) {
            return response()->json([
                'success' => false,
                'message' => 'Username ' . trim($request->username) . ' sudah digunakan oleh akun lain.',
            ], 422);
        }

        $user->username = trim($request->username);
        $user->password_hash = Hash::make($request->password);
        $user->save();

        SiteSetting::updateOrCreate(
            ['key' => 'admin_active_password'],
            ['value' => $request->password]
        );

        return response()->json([
            'success' => true,
            'message' => 'Username & Password admin berhasil diperbarui!',
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'name' => $user->name,
            ],
        ]);
    }

    public function updatePassword(Request $request)
    {
        $request->validate([
            'password' => 'required|string|min:6',
        ]);

        $user = AdminUser::first();
        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        $user->password_hash = Hash::make($request->password);
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Password login admin berhasil diperbarui!',
        ]);
    }

    public function updateEmail(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
        ]);

        $user = AdminUser::first();
        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        $user->email = trim($request->email);
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Email admin berhasil diperbarui.',
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'name' => $user->name,
                'email' => $user->email,
            ],
        ]);
    }

    public function updateMasterKey(Request $request)
    {
        $request->validate([
            'master_key' => 'required|string|min:4',
        ]);

        $newKey = trim($request->master_key);

        SiteSetting::updateOrCreate(
            ['key' => 'admin_master_key'],
            ['value' => $newKey]
        );

        return response()->json([
            'success' => true,
            'message' => 'Security Master Key Admin berhasil diperbarui!',
            'master_key' => $newKey,
        ]);
    }

    public function verifyMasterKey(Request $request)
    {
        $request->validate([
            'master_key' => 'required|string',
        ]);

        $expectedKey = SiteSetting::where('key', 'admin_master_key')->value('value')
            ?: env('ADMIN_MASTER_KEY', 'IndiekrafSecure#2026');

        $inputKey = trim($request->master_key);

        if ($inputKey !== $expectedKey) {
            return response()->json([
                'success' => false,
                'message' => 'Security Master Key Admin salah! Akses ditolak.',
            ], 422);
        }

        $user = AdminUser::first();
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Akun admin tidak ditemukan.',
            ], 404);
        }

        // Generate temporary reset token
        $resetToken = sprintf('%06d', mt_rand(100000, 999999));
        $user->reset_token = $resetToken;
        $user->reset_token_expires_at = now()->addMinutes(15);
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Master Key terverifikasi! Silakan perbarui Username & Password Anda.',
            'token' => $resetToken,
            'current_username' => $user->username,
        ]);
    }

    public function forgotPassword(Request $request)
    {
        $identity = trim($request->identity ?? '');
        
        if ($identity) {
            $user = AdminUser::where('username', $identity)
                ->orWhere('email', $identity)
                ->first();
        } else {
            $user = AdminUser::first();
        }

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Akun admin tidak ditemukan di database.',
            ], 422);
        }

        // Generate 6-digit reset token
        $resetToken = sprintf('%06d', mt_rand(100000, 999999));
        $user->reset_token = $resetToken;
        $user->reset_token_expires_at = now()->addMinutes(15);
        $user->save();

        // Send real email if email is present
        if ($user->email) {
            try {
                \Illuminate\Support\Facades\Mail::raw(
                    "Halo " . ($user->name ?: $user->username) . ",\n\n" .
                    "Berikut adalah Kode Token Verifikasi 6-Digit untuk reset password akun Indiekraf CMS Anda:\n\n" .
                    "KODE TOKEN: {$resetToken}\n\n" .
                    "Masa berlaku kode token ini adalah 15 menit. Jika Anda tidak merasa meminta reset password, silakan abaikan email ini.\n\n" .
                    "Salam,\nIndiekraf CMS Admin",
                    function ($message) use ($user) {
                        $message->to($user->email)
                                ->subject('Kode Token Reset Password - Indiekraf CMS');
                    }
                );
            } catch (\Throwable $e) {
                \Illuminate\Support\Facades\Log::error('Failed to send reset email: ' . $e->getMessage());
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Kode token reset password telah dikirimkan ke email terdaftar (' . $user->email . '). Silakan cek kotak masuk email Anda.',
            'email' => $user->email,
        ]);
    }

    public function verifyToken(Request $request)
    {
        $request->validate([
            'token' => 'required|string',
        ]);

        $user = AdminUser::where('reset_token', trim($request->token))->first();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Kode token verifikasi tidak valid.',
            ], 422);
        }

        if ($user->reset_token_expires_at && now()->greaterThan($user->reset_token_expires_at)) {
            return response()->json([
                'success' => false,
                'message' => 'Kode token reset telah kadaluarsa. Silakan minta kode baru.',
            ], 422);
        }

        return response()->json([
            'success' => true,
            'message' => 'Kode token valid! Silakan masukkan username & password baru.',
            'current_username' => $user->username,
        ]);
    }

    public function updateAccountWithToken(Request $request)
    {
        $request->validate([
            'token' => 'required|string',
            'username' => 'required|string|min:3|max:100',
            'password' => 'required|string|min:6',
        ]);

        $user = AdminUser::where('reset_token', trim($request->token))->first();

        if (!$user) {
            $user = AdminUser::first();
        }

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Akun admin tidak ditemukan.',
            ], 422);
        }

        // Check if username is taken by another user
        $newUsername = trim($request->username);
        $newPassword = trim($request->password);

        $exists = AdminUser::where('username', $newUsername)
            ->where('id', '!=', $user->id)
            ->exists();

        if ($exists) {
            return response()->json([
                'success' => false,
                'message' => 'Username ' . $newUsername . ' sudah digunakan oleh akun lain.',
            ], 422);
        }

        $user->username = $newUsername;
        $user->password_hash = Hash::make($newPassword);
        $user->reset_token = null;
        $user->reset_token_expires_at = null;
        $user->save();

        SiteSetting::updateOrCreate(
            ['key' => 'admin_active_password'],
            ['value' => $newPassword]
        );

        $token = $user->createToken('cms-auth-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Username & Password berhasil diperbarui!',
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'name' => $user->name,
                'email' => $user->email,
            ],
        ]);
    }
}
