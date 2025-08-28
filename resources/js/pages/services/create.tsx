import React from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface Props {
    cities: string[];
    categories: string[];
    auth?: {
        user?: {
            id: number;
            name: string;
            user_type: string;
        };
    };
    [key: string]: unknown;
}

export default function ServiceCreate({ cities, categories, auth }: Props) {
    const { data, setData, processing, errors } = useForm({
        title: '',
        description: '',
        city: '',
        category: '',
        price: '',
        images: [] as File[],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('description', data.description);
        formData.append('city', data.city);
        formData.append('category', data.category);
        if (data.price) formData.append('price', data.price);
        
        data.images.forEach((image, index) => {
            formData.append(`images[${index}]`, image);
        });

        router.post('/services', formData);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length + data.images.length > 5) {
            alert('En fazla 5 resim yükleyebilirsiniz.');
            return;
        }
        setData('images', [...data.images, ...files]);
    };

    const removeImage = (index: number) => {
        const newImages = data.images.filter((_, i) => i !== index);
        setData('images', newImages);
    };

    // Check if user is authorized
    if (!auth?.user || auth.user.user_type !== 'service_provider') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-orange-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
                <Card className="max-w-md w-full">
                    <CardHeader>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-center">
                            🚫 Erişim Engellendi
                        </h1>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
                            Hizmet ilanı oluşturmak için hizmet veren olarak kayıtlı olmalısınız.
                        </p>
                        <div className="flex flex-col space-y-3">
                            <Button
                                variant="primary"
                                onClick={() => router.visit('/')}
                                className="w-full"
                            >
                                Ana Sayfaya Dön
                            </Button>
                            <Button
                                variant="ghost"
                                onClick={() => router.visit('/register')}
                                className="w-full"
                            >
                                Hizmet Veren Olarak Kayıt Ol
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <>
            <Head title="Yeni Hizmet İlanı - halledilir.net" />
            
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-orange-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
                {/* Header */}
                <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-gray-200/50 dark:border-slate-700/50 sticky top-0 z-40">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16">
                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={() => window.history.back()}
                                    className="p-2 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <Link href="/" className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-blue-500 rounded-xl flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">H</span>
                                    </div>
                                    <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                                        halledilir.net
                                    </span>
                                </Link>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400 hidden sm:block">
                                Yeni Hizmet İlanı
                            </span>
                        </div>
                    </div>
                </header>

                <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            💼 Yeni Hizmet İlanı Oluştur
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Hizmetinizi tanıtın ve potansiel müşterilerden teklifler alın
                        </p>
                    </div>

                    <Card>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Basic Information */}
                                <div className="space-y-6">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3">
                                        📝 Temel Bilgiler
                                    </h2>
                                    
                                    <Input
                                        label="✏️ Hizmet Başlığı"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        error={errors.title}
                                        placeholder="Örn: Profesyonel Ev Temizlik Hizmeti"
                                        required
                                    />

                                    <Textarea
                                        label="📄 Hizmet Açıklaması"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        error={errors.description}
                                        placeholder="Hizmetinizi detaylı olarak açıklayın. Ne yapıyorsunuz, hangi alanları kapsıyor, özellikleriniz neler?"
                                        rows={6}
                                        required
                                    />

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <Select
                                            label="🏙️ Şehir"
                                            value={data.city}
                                            onChange={(e) => setData('city', e.target.value)}
                                            error={errors.city}
                                            options={cities.map(city => ({ value: city, label: city }))}
                                            placeholder="Şehir seçin"
                                            required
                                        />

                                        <Select
                                            label="📂 Kategori"
                                            value={data.category}
                                            onChange={(e) => setData('category', e.target.value)}
                                            error={errors.category}
                                            options={categories.map(category => ({ value: category, label: category }))}
                                            placeholder="Kategori seçin"
                                            required
                                        />
                                    </div>

                                    <Input
                                        label="💰 Fiyat (₺) - İsteğe bağlı"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        error={errors.price}
                                        placeholder="Örn: 200"
                                    />
                                </div>

                                {/* Image Upload */}
                                <div className="space-y-4">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3">
                                        📸 Fotoğraflar (İsteğe bağlı)
                                    </h2>
                                    
                                    <div className="space-y-4">
                                        {/* Upload Area */}
                                        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-8 text-center hover:border-orange-400 transition-colors">
                                            <input
                                                type="file"
                                                multiple
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                                className="hidden"
                                                id="image-upload"
                                            />
                                            <label htmlFor="image-upload" className="cursor-pointer">
                                                <div className="space-y-2">
                                                    <div className="text-4xl">📷</div>
                                                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                                                        Fotoğraf Ekle
                                                    </p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        En fazla 5 fotoğraf yükleyebilirsiniz (JPG, PNG, WEBP)
                                                    </p>
                                                    <Button type="button" variant="ghost" size="sm">
                                                        Dosya Seç
                                                    </Button>
                                                </div>
                                            </label>
                                        </div>

                                        {/* Image Preview */}
                                        {data.images.length > 0 && (
                                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                                                {data.images.map((image, index) => (
                                                    <div key={index} className="relative group">
                                                        <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden">
                                                            <img
                                                                src={URL.createObjectURL(image)}
                                                                alt={`Preview ${index + 1}`}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeImage(index)}
                                                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                                                        >
                                                            ×
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Submit */}
                                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                                    <Button
                                        type="submit"
                                        variant="primary"
                                        loading={processing}
                                        className="flex-1 sm:flex-none sm:px-8"
                                    >
                                        🚀 İlanı Yayınla
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        onClick={() => router.visit('/')}
                                        className="flex-1 sm:flex-none"
                                    >
                                        İptal
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                    {/* Tips */}
                    <Card className="mt-8">
                        <CardHeader>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                💡 İlan Verme İpuçları
                            </h3>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                                        📝 Başlık için:
                                    </h4>
                                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                        <li>• Kısa ve öz olsun</li>
                                        <li>• Ana hizmetinizi belirtin</li>
                                        <li>• Özelliklerinizi vurgulayın</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                                        📄 Açıklama için:
                                    </h4>
                                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                        <li>• Detaylı bilgi verin</li>
                                        <li>• Deneyiminizi belirtin</li>
                                        <li>• İletişim tercihinizi yazın</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                                        📸 Fotoğraflar için:
                                    </h4>
                                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                        <li>• Kaliteli fotoğraflar kullanın</li>
                                        <li>• Önceki çalışmalarınızı gösterin</li>
                                        <li>• Farklı açılardan çekin</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                                        💰 Fiyatlandırma için:
                                    </h4>
                                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                        <li>• Rekabetçi fiyat belirleyin</li>
                                        <li>• Pazarlığa açık olun</li>
                                        <li>• Net olarak belirtin</li>
                                    </ul>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </main>
            </div>
        </>
    );
}