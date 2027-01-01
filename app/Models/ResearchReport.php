<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ResearchReport extends Model
{
    protected $fillable = [
        'type',
        'title',
        'title_en',
        'category',
        'category_en',
        'description',
        'description_en',
        'synopsis',
        'synopsis_en',
        'cover_url',
        'file_url',
        'page_count',
        'chart_type',
        'chart_data',
        'unit',
        'source_name',
        'source_url',
        'published_at',
        'is_published',
    ];

    protected $casts = [
        'chart_data' => 'array',
        'is_published' => 'boolean',
        'page_count' => 'integer',
        'published_at' => 'date:Y-m-d',
    ];
}
