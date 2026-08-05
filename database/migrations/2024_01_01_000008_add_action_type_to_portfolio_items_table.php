<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('portfolio_items', function (Blueprint $table) {
            if (!Schema::hasColumn('portfolio_items', 'action_type')) {
                $table->string('action_type', 50)->default('link')->after('link_url');
            }
            if (!Schema::hasColumn('portfolio_items', 'popup_image_url')) {
                $table->string('popup_image_url', 512)->nullable()->after('action_type');
            }
        });
    }

    public function down(): void
    {
        Schema::table('portfolio_items', function (Blueprint $table) {
            if (Schema::hasColumn('portfolio_items', 'action_type')) {
                $table->dropColumn('action_type');
            }
            if (Schema::hasColumn('portfolio_items', 'popup_image_url')) {
                $table->dropColumn('popup_image_url');
            }
        });
    }
};
