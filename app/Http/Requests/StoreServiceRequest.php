<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreServiceRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->check() && auth()->user()->user_type === 'service_provider';
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'description' => 'required|string|max:2000',
            'city' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'price' => 'nullable|numeric|min:0',
            'images' => 'nullable|array|max:5',
            'images.*' => 'image|mimes:jpeg,png,jpg,webp|max:2048',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'title.required' => 'Hizmet başlığı zorunludur.',
            'description.required' => 'Hizmet açıklaması zorunludur.',
            'city.required' => 'Şehir seçimi zorunludur.',
            'category.required' => 'Kategori seçimi zorunludur.',
            'price.numeric' => 'Fiyat sayısal bir değer olmalıdır.',
            'images.max' => 'En fazla 5 resim yükleyebilirsiniz.',
            'images.*.image' => 'Yüklenen dosyalar resim formatında olmalıdır.',
            'images.*.max' => 'Her resim en fazla 2MB olabilir.',
        ];
    }
}