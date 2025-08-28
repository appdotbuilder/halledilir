import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface Props {
    auth: {
        user: {
            id: number;
            name: string;
            surname: string;
            full_name: string;
            email: string;
            phone?: string;
            user_type: string;
        };
    };
    [key: string]: unknown;
}

export default function Dashboard({ auth }: Props) {
    const { user } = auth;

    return (
        <>
            <Head title="Dashboard - halledilir.net" />
            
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
                            <nav className="flex items-center space-x-4">
                                <Link
                                    href="/"
                                    className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
                                >
                                    Ana Sayfa
                                </Link>
                                <button
                                    onClick={() => router.post('/logout')}
                                    className="text-red-600 hover:text-red-700 transition-colors font-medium"
                                >
                                    Çıkış Yap
                                </button>
                            </nav>
                        </div>
                    </div>
                </header>

                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Welcome Section */}
                    <div className="mb-8">
                        <div className="bg-gradient-to-r from-orange-500 to-blue-500 rounded-2xl p-6 text-white">
                            <h1 className="text-3xl font-bold mb-2">
                                Hoş Geldin, {user.name}! 👋
                            </h1>
                            <p className="text-orange-100 text-lg">
                                {user.user_type === 'service_provider' 
                                    ? '💼 Hizmet veren olarak platformdayız' 
                                    : '🎯 Hizmet arayan olarak platformdayız'
                                }
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Profile Card */}
                        <Card>
                            <CardHeader>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                    👤 Profil Bilgileri
                                </h2>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center space-x-3">
                                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-blue-500 rounded-full flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">
                                            {user.name.charAt(0)}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {user.full_name}
                                        </p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            {user.user_type === 'service_provider' ? 'Hizmet Veren' : 'Hizmet Alan'}
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-2 pt-3 border-t">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        <span className="font-medium">📧 E-posta:</span> {user.email}
                                    </p>
                                    {user.phone && (
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            <span className="font-medium">📱 Telefon:</span> {user.phone}
                                        </p>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Service Provider Actions */}
                        {user.user_type === 'service_provider' && (
                            <Card>
                                <CardHeader>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                        💼 Hizmet Yönetimi
                                    </h2>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Hizmetlerinizi yönetin ve yeni ilanlar oluşturun
                                    </p>
                                    <div className="space-y-3">
                                        <Button
                                            variant="primary"
                                            className="w-full"
                                            onClick={() => router.visit('/services/create')}
                                        >
                                            ➕ Yeni Hizmet İlanı
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            className="w-full"
                                            onClick={() => router.visit('/services')}
                                        >
                                            📋 Hizmetlerimi Görüntüle
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Service Seeker Actions */}
                        {user.user_type === 'service_seeker' && (
                            <Card>
                                <CardHeader>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                        🎯 Hizmet Arama
                                    </h2>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        İhtiyacınız olan hizmeti bulun ve teklif verin
                                    </p>
                                    <div className="space-y-3">
                                        <Button
                                            variant="primary"
                                            className="w-full"
                                            onClick={() => router.visit('/')}
                                        >
                                            🔍 Hizmet Ara
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            className="w-full"
                                            onClick={() => router.visit('/offers')}
                                        >
                                            💬 Tekliflerimi Görüntüle
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Statistics */}
                        <Card>
                            <CardHeader>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                    📊 İstatistikler
                                </h2>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-xl text-center">
                                        <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">0</div>
                                        <div className="text-xs text-gray-600 dark:text-gray-400">
                                            {user.user_type === 'service_provider' ? 'Aktif İlan' : 'Teklif'}
                                        </div>
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl text-center">
                                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">0</div>
                                        <div className="text-xs text-gray-600 dark:text-gray-400">
                                            {user.user_type === 'service_provider' ? 'Gelen Teklif' : 'Kabul Edilen'}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                                    Aktiviteleriniz arttıkça burada görünecek
                                </p>
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card>
                            <CardHeader>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                    ⚡ Hızlı İşlemler
                                </h2>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="w-full justify-start"
                                    onClick={() => router.visit('/profile')}
                                >
                                    ⚙️ Profil Ayarları
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="w-full justify-start"
                                    onClick={() => router.visit('/help')}
                                >
                                    ❓ Yardım & Destek
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="w-full justify-start"
                                    onClick={() => router.visit('/notifications')}
                                >
                                    🔔 Bildirimler
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Platform Stats */}
                        <Card>
                            <CardHeader>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                    🌟 Platform İstatistikleri
                                </h2>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Toplam Hizmet</span>
                                        <span className="font-semibold text-orange-600">500+</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Aktif Kullanıcı</span>
                                        <span className="font-semibold text-blue-600">1.2K+</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Başarılı İşlem</span>
                                        <span className="font-semibold text-green-600">850+</span>
                                    </div>
                                </div>
                                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                                    <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                                        Türkiye'nin güvenilir hizmet platformu
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Call to Action */}
                    <Card className="mt-8">
                        <CardContent className="text-center py-8">
                            <div className="max-w-2xl mx-auto">
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                    🚀 Hizmet Dünyasına Adım At!
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    {user.user_type === 'service_provider' 
                                        ? 'İlk hizmet ilanınızı oluşturun ve potansiyel müşterilerden teklifler almaya başlayın.'
                                        : 'İhtiyacınız olan hizmeti bulun ve en uygun teklifleri karşılaştırın.'
                                    }
                                </p>
                                <Button
                                    variant="primary"
                                    size="lg"
                                    onClick={() => router.visit(user.user_type === 'service_provider' ? '/services/create' : '/')}
                                    className="px-8"
                                >
                                    {user.user_type === 'service_provider' ? '💼 İlk İlanımı Oluştur' : '🔍 Hizmet Aramaya Başla'}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </main>
            </div>
        </>
    );
}