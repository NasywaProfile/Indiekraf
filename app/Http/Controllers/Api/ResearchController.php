<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ResearchReport;
use Illuminate\Http\Request;

class ResearchController extends Controller
{
    public function index()
    {
        return response()->json(
            ResearchReport::where('is_published', true)->orderByDesc('published_at')->orderByDesc('id')->get()
        );
    }

    public function all()
    {
        return response()->json(
            ResearchReport::orderByDesc('published_at')->orderByDesc('id')->get()
        );
    }

    /** Dihitung saat pengunjung membuka riset, untuk daftar "Data Populer". */
    public function view(int $id)
    {
        ResearchReport::where('is_published', true)->where('id', $id)->toBase()->increment('views');

        return response()->json(['success' => true]);
    }

    public function store(Request $request)
    {
        $report = ResearchReport::create($this->validated($request));

        return response()->json(['success' => true, 'id' => $report->id]);
    }

    public function update(Request $request, int $id)
    {
        ResearchReport::findOrFail($id)->update($this->validated($request));

        return response()->json(['success' => true]);
    }

    public function destroy(int $id)
    {
        ResearchReport::findOrFail($id)->delete();

        return response()->json(['success' => true]);
    }

    private function validated(Request $request): array
    {
        // Hanya tautan web atau file unggahan, supaya tidak bisa diisi "javascript:...".
        $link = ['string', 'max:500', 'regex:#^(https?://|/(?!/))#i'];

        return $request->validate([
            'type' => 'sometimes|in:ebook,data',
            'title' => 'required|string|max:300',
            'title_en' => 'nullable|string|max:300',
            'category' => 'required|string|max:100',
            'category_en' => 'nullable|string|max:100',
            'description' => 'nullable|string|max:5000',
            'description_en' => 'nullable|string|max:5000',
            'synopsis' => 'nullable|string|max:5000',
            'synopsis_en' => 'nullable|string|max:5000',
            'page_count' => 'nullable|integer|min:1|max:10000',
            'cover_url' => ['nullable', ...$link],
            'file_url' => ['nullable', 'required_unless:type,data', ...$link],
            'chart_type' => 'nullable|required_if:type,data|in:bar,line',
            'chart_data' => 'nullable|required_if:type,data|array|min:2|max:60',
            'chart_data.*.label' => 'required|string|max:100',
            'chart_data.*.value' => 'required|numeric',
            'unit' => 'nullable|string|max:50',
            'source_name' => 'nullable|required_if:type,data|string|max:200',
            'source_url' => ['nullable', ...$link],
            'published_at' => 'nullable|date',
            'is_published' => 'required|boolean',
        ], [
            'title.required' => 'Judul wajib diisi.',
            'category.required' => 'Kategori wajib diisi.',
            'file_url.required_unless' => 'Unggah PDF atau isi tautannya dulu.',
            'file_url.regex' => 'Tautan PDF harus diawali https://',
            'chart_type.required_if' => 'Pilih bentuk grafiknya.',
            'chart_data.required_if' => 'Isi angkanya dulu, minimal 2 baris.',
            'chart_data.min' => 'Isi angkanya minimal 2 baris.',
            'chart_data.max' => 'Maksimal 60 baris angka.',
            'source_name.required_if' => 'Sumber data wajib diisi.',
            'source_url.regex' => 'Tautan sumber harus diawali https://',
            'cover_url.regex' => 'Tautan sampul harus diawali https://',
            'page_count.integer' => 'Jumlah halaman harus berupa angka.',
            'page_count.min' => 'Jumlah halaman minimal 1.',
        ]);
    }
}
