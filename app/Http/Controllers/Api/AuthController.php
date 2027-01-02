<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AdminUser;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        $username = trim($request->username);
        $password = trim($request->password);

        $user = AdminUser::where('username', $username)
            ->orWhere('email', $username)
            ->first();

        // password_verify juga menerima hash lama berformat $2a$.
        if (!$user || !password_verify($password, $user->password_hash)) {
            return response()->json(['error' => 'Username atau password salah'], 401);
        }

        return response()->json([
            'success' => true,
            'token' => $user->createToken('cms-auth-token')->plainTextToken,
            'user' => $this->publicUser($user),
        ]);
    }

    public function verify(Request $request)
    {
        return response()->json([
            'valid' => true,
            'user' => $this->publicUser($request->user()),
        ]);
    }

    /** Batalkan token yang sedang dipakai, supaya tidak bisa dipakai lagi setelah keluar. */
    public function logout(Request $request)
    {
        $request->user()->tokens()->where('id', $request->user()->currentAccessToken()->id)->delete();

        return response()->json(['success' => true]);
    }

    public function getProfile(Request $request)
    {
        // Jangan pernah mengirim password atau master key dari sini.
        return response()->json($this->publicUser($request->user()));
    }

    public function updateAccountDirect(Request $request)
    {
        $request->validate([
            'username' => 'required|string|min:3|max:100',
            'password' => 'nullable|string|min:8',
        ]);

        $user = $request->user();
        $username = trim($request->username);

        if ($this->usernameTaken($username, $user)) {
            return $this->usernameTakenResponse($username);
        }

        $user->username = $username;
        if ($request->filled('password')) {
            $this->changePassword($user, $request->password, $user->currentAccessToken()->id ?? null);
        }
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Akun admin berhasil diperbarui!',
            'user' => $this->publicUser($user),
        ]);
    }

    public function updatePassword(Request $request)
    {
        $request->validate([
            'password' => 'required|string|min:8',
        ]);

        $user = $request->user();
        $this->changePassword($user, $request->password, $user->currentAccessToken()->id ?? null);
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

        $user = $request->user();
        $user->email = trim($request->email);
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Email admin berhasil diperbarui.',
            'user' => $this->publicUser($user),
        ]);
    }

    public function updateMasterKey(Request $request)
    {
        $request->validate([
            'master_key' => 'required|string|min:12',
        ]);

        SiteSetting::updateOrCreate(
            ['key' => 'admin_master_key'],
            ['value' => Hash::make(trim($request->master_key))]
        );

        return response()->json([
            'success' => true,
            'message' => 'Security Master Key Admin berhasil diperbarui!',
        ]);
    }

    public function verifyMasterKey(Request $request)
    {
        $request->validate([
            'master_key' => 'required|string',
        ]);

        if (!$this->masterKeyMatches(trim($request->master_key))) {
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

        return response()->json([
            'success' => true,
            'message' => 'Master Key terverifikasi! Silakan perbarui Username & Password Anda.',
            'token' => $this->issueResetToken($user),
            'current_username' => $user->username,
        ]);
    }

    public function forgotPassword(Request $request)
    {
        $request->validate([
            'identity' => 'required|string',
        ]);

        $identity = trim($request->identity);
        $user = AdminUser::where('username', $identity)
            ->orWhere('email', $identity)
            ->first();

        if ($user && $user->email) {
            $resetToken = $this->issueResetToken($user);
            try {
                Mail::raw(
                    "Halo " . ($user->name ?: $user->username) . ",\n\n" .
                    "Berikut adalah Kode Token Verifikasi untuk reset password akun Indiekraf CMS Anda:\n\n" .
                    "KODE TOKEN: {$resetToken}\n\n" .
                    "Masa berlaku kode token ini adalah 15 menit. Jika Anda tidak merasa meminta reset password, silakan abaikan email ini.\n\n" .
                    "Salam,\nIndiekraf CMS Admin",
                    function ($message) use ($user) {
                        $message->to($user->email)
                            ->subject('Kode Token Reset Password - Indiekraf CMS');
                    }
                );
            } catch (\Throwable $e) {
                Log::error('Failed to send reset email: ' . $e->getMessage());
            }
        }

        // Jawaban selalu sama supaya akun dan email admin tidak bisa ditebak.
        return response()->json([
            'success' => true,
            'message' => 'Jika akun terdaftar, kode token reset password telah dikirim ke emailnya.',
        ]);
    }

    public function verifyToken(Request $request)
    {
        $request->validate([
            'token' => 'required|string',
        ]);

        $user = $this->findByResetToken($request->token);
        if (!$user) {
            return $this->invalidResetTokenResponse();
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
            'password' => 'required|string|min:8',
        ]);

        $user = $this->findByResetToken($request->token);
        if (!$user) {
            return $this->invalidResetTokenResponse();
        }

        $username = trim($request->username);
        if ($this->usernameTaken($username, $user)) {
            return $this->usernameTakenResponse($username);
        }

        $user->username = $username;
        $this->changePassword($user, $request->password);
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Username & Password berhasil diperbarui!',
            'token' => $user->createToken('cms-auth-token')->plainTextToken,
            'user' => $this->publicUser($user),
        ]);
    }

    private function publicUser(AdminUser $user): array
    {
        return [
            'id' => $user->id,
            'username' => $user->username,
            'name' => $user->name,
            'email' => $user->email,
        ];
    }

    /** Ganti password, batalkan token reset, dan keluarkan semua sesi lain. */
    private function changePassword(AdminUser $user, string $password, ?int $keepTokenId = null): void
    {
        $user->password_hash = Hash::make(trim($password));
        $user->reset_token = null;
        $user->reset_token_expires_at = null;

        $user->tokens()
            ->when($keepTokenId, fn ($query) => $query->where('id', '!=', $keepTokenId))
            ->delete();

        // Versi lama menyimpan password asli di tabel ini.
        SiteSetting::where('key', 'admin_active_password')->delete();
    }

    private function masterKeyMatches(string $input): bool
    {
        $stored = SiteSetting::where('key', 'admin_master_key')->value('value');
        if ($stored) {
            // Master key lama berupa teks biasa dan pernah bocor, jadi sengaja ditolak.
            return password_verify($input, $stored);
        }

        $configured = (string) config('auth.admin.master_key');

        return $configured !== '' && hash_equals($configured, $input);
    }

    private function issueResetToken(AdminUser $user): string
    {
        $token = Str::random(48);
        $user->reset_token = hash('sha256', $token);
        $user->reset_token_expires_at = now()->addMinutes(15);
        $user->save();

        return $token;
    }

    private function findByResetToken(string $token): ?AdminUser
    {
        return AdminUser::where('reset_token', hash('sha256', trim($token)))
            ->where('reset_token_expires_at', '>', now())
            ->first();
    }

    private function invalidResetTokenResponse()
    {
        return response()->json([
            'success' => false,
            'message' => 'Kode token tidak valid atau sudah kedaluwarsa. Silakan ulangi dari awal.',
        ], 422);
    }

    private function usernameTaken(string $username, AdminUser $except): bool
    {
        return AdminUser::where('username', $username)
            ->where('id', '!=', $except->id)
            ->exists();
    }

    private function usernameTakenResponse(string $username)
    {
        return response()->json([
            'success' => false,
            'message' => 'Username ' . $username . ' sudah digunakan oleh akun lain.',
        ], 422);
    }
}
