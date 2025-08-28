import React, { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface Service {
    id: number;
    title: string;
    description: string;
    city: string;
    category: string;
    price?: number;
    images?: string[];
    status: string;
    created_at: string;
    user: {
        id: number;
        name: string;
        surname: string;
        full_name: string;
    };
    offers: Array<{
        id: number;
        price: number;
        message?: string;
        status: string;
        created_at: string;
        user: {
            id: number;
            name: string;
            surname: string;
            full_name: string;
        };
    }>;
}

interface Props {
    service: Service;
    canMakeOffer: boolean;
    auth?: {
        user?: {
            id: number;
            name: string;
            user_type: string;
        };
    };
    [key: string]: unknown;
}

export default function ServiceShow({ service, canMakeOffer, auth }: Props) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showOfferForm, setShowOfferForm] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        price: '',
        message: '',
    });

    const handleSubmitOffer = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/services/${service.id}/offers`, {
            onSuccess: () => {
                reset();
                setShowOfferForm(false);
            },
        });
    };

    const formatTimeAgo = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
        
        if (diffInHours < 1) return 'Az önce';
        if (diffInHours < 24) return `${diffInHours} saat önce`;
        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) return `${diffInDays} gün önce`;
        return date.toLocaleDateString('tr-TR');
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('tr-TR', {
            style: 'currency',
            currency: 'TRY',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <>
            <Head title={`${service.title} - halledilir.net`} />
            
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
                        </div>
                    </div>
                </header>

                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Image Gallery */}
                            {service.images && service.images.length > 0 && (
                                <Card>
                                    <CardContent className="p-0">
                                        <div className="relative">
                                            <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-t-2xl overflow-hidden">
                                                <img
                                                    src={`/storage/${service.images[currentImageIndex]}`}
                                                    alt={service.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            
                                            {service.images.length > 1 && (
                                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                                                    <div className="flex space-x-2">
                                                        {service.images.map((_, index) => (
                                                            <button
                                                                key={index}
                                                                onClick={() => setCurrentImageIndex(index)}
                                                                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                                                                    index === currentImageIndex
                                                                        ? 'bg-white shadow-lg'
                                                                        : 'bg-white/60 hover:bg-white/80'
                                                                }`}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        
                                        {service.images.length > 1 && (
                                            <div className="p-4">
                                                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                                                    {service.images.map((image, index) => (
                                                        <button
                                                            key={index}
                                                            onClick={() => setCurrentImageIndex(index)}
                                                            className={`aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                                                                index === currentImageIndex
                                                                    ? 'border-orange-500'
                                                                    : 'border-transparent hover:border-gray-300'
                                                            }`}
                                                        >
                                                            <img
                                                                src={`/storage/${image}`}
                                                                alt={`${service.title} - ${index + 1}`}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            )}

                            {/* Service Details */}
                            <Card>
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2 mb-3">
                                                <span className="text-sm bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 px-3 py-1 rounded-full">
                                                    {service.category}
                                                </span>
                                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                                    📍 {service.city}
                                                </span>
                                            </div>
                                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                                                {service.title}
                                            </h1>
                                            {service.price && (
                                                <div className="text-2xl font-semibold text-green-600 dark:text-green-400 mb-4">
                                                    {formatPrice(service.price)}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="prose dark:prose-invert max-w-none">
                                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                                            {service.description}
                                        </p>
                                    </div>
                                    
                                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                                        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                                            <div className="flex items-center space-x-4">
                                                <span>👤 {service.user.full_name}</span>
                                                <span>•</span>
                                                <span>🕒 {formatTimeAgo(service.created_at)}</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 px-3 py-1 rounded-full">
                                                    💬 {service.offers.length} teklif
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Offers */}
                            {service.offers.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                            💬 Gelen Teklifler ({service.offers.length})
                                        </h2>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {service.offers.map((offer) => (
                                                <div
                                                    key={offer.id}
                                                    className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
                                                >
                                                    <div className="flex items-start justify-between mb-3">
                                                        <div className="flex items-center space-x-3">
                                                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                                                                <span className="text-white font-semibold text-sm">
                                                                    {offer.user.name.charAt(0)}
                                                                </span>
                                                            </div>
                                                            <div>
                                                                <p className="font-medium text-gray-900 dark:text-white">
                                                                    {offer.user.full_name}
                                                                </p>
                                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                                    {formatTimeAgo(offer.created_at)}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <div className="text-lg font-semibold text-green-600 dark:text-green-400">
                                                                {formatPrice(offer.price)}
                                                            </div>
                                                            <span className={`text-xs px-2 py-1 rounded-full ${
                                                                offer.status === 'pending' 
                                                                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                                                                    : offer.status === 'accepted'
                                                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                                                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                                                            }`}>
                                                                {offer.status === 'pending' ? '⏳ Bekliyor' : 
                                                                 offer.status === 'accepted' ? '✅ Kabul' : '❌ Red'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    {offer.message && (
                                                        <p className="text-gray-700 dark:text-gray-300 text-sm">
                                                            {offer.message}
                                                        </p>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Make Offer */}
                            {canMakeOffer && (
                                <Card>
                                    <CardHeader>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                            💰 Teklif Ver
                                        </h3>
                                    </CardHeader>
                                    <CardContent>
                                        {!showOfferForm ? (
                                            <Button
                                                variant="primary"
                                                className="w-full"
                                                onClick={() => setShowOfferForm(true)}
                                            >
                                                Teklif Ver
                                            </Button>
                                        ) : (
                                            <form onSubmit={handleSubmitOffer} className="space-y-4">
                                                <Input
                                                    label="💵 Teklif Tutarı (₺)"
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={data.price}
                                                    onChange={(e) => setData('price', e.target.value)}
                                                    error={errors.price}
                                                    placeholder="Örn: 500"
                                                    required
                                                />
                                                <Textarea
                                                    label="💬 Mesaj (İsteğe bağlı)"
                                                    value={data.message}
                                                    onChange={(e) => setData('message', e.target.value)}
                                                    error={errors.message}
                                                    placeholder="Teklifiniz hakkında detay vermek istiyorsanız..."
                                                    rows={3}
                                                />
                                                <div className="flex space-x-3">
                                                    <Button
                                                        type="submit"
                                                        variant="primary"
                                                        loading={processing}
                                                        className="flex-1"
                                                    >
                                                        Gönder
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        onClick={() => {
                                                            setShowOfferForm(false);
                                                            reset();
                                                        }}
                                                    >
                                                        İptal
                                                    </Button>
                                                </div>
                                            </form>
                                        )}
                                    </CardContent>
                                </Card>
                            )}

                            {/* Contact Info */}
                            <Card>
                                <CardHeader>
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                        👤 Hizmet Veren
                                    </h3>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center space-x-3 mb-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-blue-500 rounded-full flex items-center justify-center">
                                            <span className="text-white font-bold text-lg">
                                                {service.user.name.charAt(0)}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900 dark:text-white">
                                                {service.user.full_name}
                                            </p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                Hizmet Veren
                                            </p>
                                        </div>
                                    </div>
                                    
                                    {!auth?.user && (
                                        <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-200 dark:border-orange-800/30">
                                            <p className="text-sm text-orange-800 dark:text-orange-300 mb-3">
                                                İletişim bilgileri için giriş yapın
                                            </p>
                                            <Button
                                                variant="primary"
                                                size="sm"
                                                className="w-full"
                                                onClick={() => router.visit('/login')}
                                            >
                                                Giriş Yap
                                            </Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Service Stats */}
                            <Card>
                                <CardHeader>
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                        📊 İlan Bilgileri
                                    </h3>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">📅 Yayın Tarihi</span>
                                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                                            {new Date(service.created_at).toLocaleDateString('tr-TR')}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">🏙️ Şehir</span>
                                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                                            {service.city}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">📂 Kategori</span>
                                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                                            {service.category}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between py-2">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">💬 Teklif Sayısı</span>
                                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                                            {service.offers.length}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}