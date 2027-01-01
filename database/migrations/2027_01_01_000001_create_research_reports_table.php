<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('research_reports', function (Blueprint $table) {
            $table->id();
            $table->string('type', 10)->default('ebook'); // ebook | data
            $table->string('title', 300);
            $table->string('title_en', 300)->nullable();
            $table->string('category', 100);
            $table->string('category_en', 100)->nullable();
            $table->text('description')->nullable();
            $table->text('description_en')->nullable();
            $table->string('cover_url', 500)->nullable();
            $table->string('file_url', 500)->nullable(); // khusus e-book
            // Khusus data: grafik, satuan, dan sumbernya
            $table->string('chart_type', 10)->nullable(); // bar | line
            $table->json('chart_data')->nullable();
            $table->string('unit', 50)->nullable();
            $table->string('source_name', 200)->nullable();
            $table->string('source_url', 500)->nullable();
            $table->unsignedInteger('views')->default(0);
            $table->date('published_at')->nullable();
            $table->boolean('is_published')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('research_reports');
    }
};
