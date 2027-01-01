<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class UploadController extends Controller
{
    public function store(Request $request)
    {
        return $this->saveImage($request, 'image:allow_svg');
    }

    /** Unggahan pengunjung (rilis pers): tanpa SVG, karena SVG bisa memuat skrip. */
    public function storePublic(Request $request)
    {
        return $this->saveImage($request, 'mimes:jpg,jpeg,png,webp,gif');
    }

    /** E-book riset. */
    public function storePdf(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:pdf|max:20480',
        ], [
            'file.uploaded' => 'File melebihi batas unggah server. Pakai tautan Google Drive sebagai gantinya.',
            'file.mimes' => 'File harus berupa PDF.',
            'file.max' => 'Ukuran PDF maksimal 20 MB.',
        ]);

        return response()->json([
            'success' => true,
            'url' => $this->saveToUploads($request->file('file'), 'pdf'),
        ]);
    }

    private function saveToUploads(UploadedFile $file, string $ext): string
    {
        $filename = time() . '-' . uniqid() . '.' . $ext;
        $file->storeAs('uploads', $filename, 'public');

        $publicUploadsDir = public_path('uploads');
        if (!file_exists($publicUploadsDir)) {
            @mkdir($publicUploadsDir, 0777, true);
        }
        @copy(storage_path('app/public/uploads/' . $filename), $publicUploadsDir . '/' . $filename);

        return '/uploads/' . $filename;
    }

    private function saveImage(Request $request, string $typeRule)
    {
        $validator = Validator::make($request->all(), [
            'image' => 'required|file|' . $typeRule . '|max:10240',
        ], [
            'image.required' => 'File gambar tidak ditemukan dalam permintaan.',
            'image.file' => 'Ukuran file gambar melebihi batas maksimal upload server PHP (2MB).',
            'image.image' => 'File yang diunggah harus berupa format gambar (JPG, PNG, WEBP, GIF).',
            'image.mimes' => 'File yang diunggah harus berupa format gambar (JPG, PNG, WEBP, GIF).',
            'image.max' => 'Ukuran file gambar tidak boleh lebih dari 10MB.',
            'image.uploaded' => 'Ukuran file gambar terlalu besar (Melebihi batas upload 2MB server PHP).',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'error' => $validator->errors()->first('image') ?: 'File gambar tidak valid atau ukuran terlalu besar.'
            ], 422);
        }

        if ($request->hasFile('image') && $request->file('image')->isValid()) {
            $file = $request->file('image');
            // Ekstensi diambil dari isi file, bukan dari nama yang dikirim pengunggah.
            $url = $this->saveToUploads($file, $file->extension() ?: 'png');

            return response()->json([
                'success' => true,
                'url' => $url,
            ]);
        }

        return response()->json([
            'success' => false,
            'error' => 'File gambar tidak dapat dibaca atau melebihi batas upload PHP server.'
        ], 400);
    }
}
