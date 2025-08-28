import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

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
    offers_count: number;
}

interface Props {
    services: {
        data: Service[];
        links: Array<{
            url: string | null;
            label: string;
            active: boolean;
        }>;
        meta: {
            current_page: number;
            last_page: number;
            total: number;
        };
    };
    cities: string[];
    categories: string[];
    filters: {
        city?: string;
        category?: string;
    };
    auth?: {
        user?: {
            id: number;
            name: string;
            user_type: string;
        };
    };
    [key: string]: unknown;
}

export default function Welcome({ services, cities, categories, filters, auth }: Props) {
    const [filtersOpen, setFiltersOpen] = useState(false);

    const handleFilterChange = (key: string, value: string) => {
        const newFilters = { ...filters };
        if (value) {
            newFilters[key as keyof typeof filters] = value;
        } else {
            delete newFilters[key as keyof typeof filters];
        }
        
        router.get('/', newFilters, { 
            preserveState: true,
            preserveScroll: true,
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

    return (
        <>
            <Head title="halledilir.net - Hizmet Burada Hallolur!" />
            
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-orange-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
                {/* Header */}
                <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-gray-200/50 dark:border-slate-700/50 sticky top-0 z-40">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16">
                            <div className="flex items-center space-x-4">
                                <Link href="/" className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-blue-500 rounded-xl flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">H</span>
                                    </div>
                                    <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                                        halledilir.net
                                    </span>
                                </Link>
                            </div>

                            <nav className="hidden md:flex items-center space-x-4">
                                {auth?.user ? (
                                    <>
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            Hoş geldin, {auth.user.name}
                                        </span>
                                        {auth.user.user_type === 'service_provider' && (
                                            <Button
                                                variant="secondary"
                                                size="sm"
                                                onClick={() => router.visit('/services/create')}
                                            >
                                                + Hizmet Ekle
                                            </Button>
                                        )}
                                        <Link
                                            href="/dashboard"
                                            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                                        >
                                            Dashboard
                                        </Link>
                                    </>
                                ) : (
                                    <div className="flex items-center space-x-4">
                                        <Link
                                            href="/login"
                                            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
                                        >
                                            Giriş Yap
                                        </Link>
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={() => router.visit('/register')}
                                        >
                                            Üye Ol
                                        </Button>
                                    </div>
                                )}
                            </nav>

                            {/* Mobile menu button */}
                            <button 
                                className="md:hidden p-2 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                                onClick={() => setFiltersOpen(!filtersOpen)}
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="relative overflow-hidden bg-gradient-to-r from-orange-500 to-blue-600 text-white">
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                        <div className="text-center">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                                🤝 Hizmet Burada <span className="text-yellow-300">Hallolur!</span>
                            </h1>
                            <p className="text-xl sm:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto leading-relaxed">
                                Türkiye'nin en güvenilir hizmet platformunda ihtiyacınızı karşılayın veya hizmetinizi sunun
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="bg-white text-orange-600 hover:bg-orange-50"
                                    onClick={() => router.visit('/register')}
                                >
                                    🎯 Hizmet Arıyorum
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="lg"
                                    className="border-2 border-white text-white hover:bg-white hover:text-orange-600"
                                    onClick={() => router.visit('/register')}
                                >
                                    💼 Hizmet Veriyorum
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Filters */}
                    <Card className="mb-8">
                        <CardContent>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="flex-1">
                                    <Select
                                        label="🏙️ Şehir"
                                        value={filters?.city || ''}
                                        onChange={(e) => handleFilterChange('city', e.target.value)}
                                        options={cities.map(city => ({ value: city, label: city }))}
                                        placeholder="Tüm şehirler"
                                    />
                                </div>
                                <div className="flex-1">
                                    <Select
                                        label="📂 Kategori"
                                        value={filters?.category || ''}
                                        onChange={(e) => handleFilterChange('category', e.target.value)}
                                        options={categories.map(category => ({ value: category, label: category }))}
                                        placeholder="Tüm kategoriler"
                                    />
                                </div>
                                <div className="flex items-end">
                                    <Button
                                        variant="ghost"
                                        size="md"
                                        onClick={() => router.visit('/')}
                                        className="whitespace-nowrap"
                                    >
                                        🔄 Temizle
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.data.map((service) => (
                            <Card key={service.id} hover className="h-full">
                                <div 
                                    className="cursor-pointer h-full flex flex-col"
                                    onClick={() => router.visit(`/services/${service.id}`)}
                                >
                                    {service.images && service.images.length > 0 && (
                                        <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-t-2xl overflow-hidden">
                                            <img
                                                src={`/storage/${service.images[0]}`}
                                                alt={service.title}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                    )}
                                    
                                    <CardContent className="flex-1 flex flex-col">
                                        <div className="flex items-start justify-between mb-3">
                                            <span className="text-xs bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 px-2 py-1 rounded-full">
                                                {service.category}
                                            </span>
                                            {service.price && (
                                                <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                                                    ₺{service.price}
                                                </span>
                                            )}
                                        </div>
                                        
                                        <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 line-clamp-2">
                                            {service.title}
                                        </h3>
                                        
                                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
                                            {service.description}
                                        </p>
                                        
                                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 border-t pt-3">
                                            <div className="flex items-center space-x-2">
                                                <span>📍 {service.city}</span>
                                                <span>•</span>
                                                <span>{formatTimeAgo(service.created_at)}</span>
                                            </div>
                                            {service.offers_count > 0 && (
                                                <span className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 px-2 py-1 rounded-full">
                                                    💬 {service.offers_count} teklif
                                                </span>
                                            )}
                                        </div>
                                        
                                        <div className="mt-2 pt-2 border-t">
                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                👤 {service.user.full_name}
                                            </p>
                                        </div>
                                    </CardContent>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Empty State */}
                    {services.data.length === 0 && (
                        <Card className="text-center py-12">
                            <CardContent>
                                <div className="text-6xl mb-4">🔍</div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    Henüz hizmet bulunamadı
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    Aradığınız kriterlere uygun hizmet bulunmamaktadır. Filtreleri değiştirmeyi deneyin.
                                </p>
                                <Button
                                    variant="primary"
                                    onClick={() => router.visit('/')}
                                >
                                    Tüm Hizmetleri Görüntüle
                                </Button>
                            </CardContent>
                        </Card>
                    )}

                    {/* Pagination */}
                    {services.data.length > 0 && services.links && (
                        <div className="mt-8 flex justify-center">
                            <div className="flex space-x-2">
                                {services.links.map((link, index: number) => (
                                    <button
                                        key={index}
                                        onClick={() => link.url && router.visit(link.url)}
                                        disabled={!link.url}
                                        className={cn(
                                            'px-3 py-2 text-sm rounded-xl transition-all duration-200',
                                            link.active
                                                ? 'bg-orange-500 text-white'
                                                : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700',
                                            !link.url && 'opacity-50 cursor-not-allowed'
                                        )}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </main>

                {/* Mobile Bottom Navigation */}
                <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-gray-200/50 dark:border-slate-700/50 md:hidden z-50">
                    <div className="flex items-center justify-around py-2">
                        <button className="flex flex-col items-center space-y-1 py-2 px-4">
                            <span className="text-xl">🏠</span>
                            <span className="text-xs text-orange-500 font-medium">Ana Sayfa</span>
                        </button>
                        <button 
                            className="flex flex-col items-center space-y-1 py-2 px-4"
                            onClick={() => setFiltersOpen(!filtersOpen)}
                        >
                            <span className="text-xl">🔍</span>
                            <span className="text-xs text-gray-500">Filtrele</span>
                        </button>
                        {auth?.user ? (
                            <button 
                                className="flex flex-col items-center space-y-1 py-2 px-4"
                                onClick={() => router.visit('/dashboard')}
                            >
                                <span className="text-xl">👤</span>
                                <span className="text-xs text-gray-500">Profil</span>
                            </button>
                        ) : (
                            <button 
                                className="flex flex-col items-center space-y-1 py-2 px-4"
                                onClick={() => router.visit('/login')}
                            >
                                <span className="text-xl">🔐</span>
                                <span className="text-xs text-gray-500">Giriş</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}