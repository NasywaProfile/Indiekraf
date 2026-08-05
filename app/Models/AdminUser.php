<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class AdminUser extends Authenticatable
{
    use HasFactory, HasApiTokens;

    protected $table = 'admin_users';

    protected $fillable = [
        'username',
        'email',
        'password_hash',
        'name',
        'reset_token',
        'reset_token_expires_at',
    ];

    protected $hidden = [
        'password_hash',
        'reset_token',
    ];

    protected $casts = [
        'reset_token_expires_at' => 'datetime',
    ];

    public function getAuthPassword()
    {
        return $this->password_hash;
    }
}
