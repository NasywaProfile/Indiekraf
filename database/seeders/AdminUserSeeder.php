<?php

namespace Database\Seeders;

use App\Models\AdminUser;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        // Jangan menimpa password admin yang sudah ada.
        if (AdminUser::exists()) {
            return;
        }

        $password = (string) config('auth.admin.password');
        if (strlen($password) < 8) {
            $this->command?->warn('Akun admin tidak dibuat: isi ADMIN_PASSWORD (min 8 karakter) di .env, lalu jalankan db:seed lagi.');

            return;
        }

        AdminUser::create([
            'username' => config('auth.admin.username'),
            'password_hash' => Hash::make($password),
            'name' => 'Indiekraf Creative',
        ]);
    }
}
