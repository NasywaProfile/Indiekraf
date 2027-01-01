<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Sinopsis dan jumlah halaman untuk popup buku di /riset. Hanya menambah kolom; data lama tetap.
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('research_reports', function (Blueprint $table) {
            if (!Schema::hasColumn('research_reports', 'synopsis')) {
                $table->text('synopsis')->nullable()->after('description_en');
            }
            if (!Schema::hasColumn('research_reports', 'synopsis_en')) {
                $table->text('synopsis_en')->nullable()->after('synopsis');
            }
            if (!Schema::hasColumn('research_reports', 'page_count')) {
                $table->unsignedSmallInteger('page_count')->nullable()->after('file_url');
            }
        });
    }

    public function down(): void
    {
        Schema::table('research_reports', function (Blueprint $table) {
            $table->dropColumn(['synopsis', 'synopsis_en', 'page_count']);
        });
    }
};
