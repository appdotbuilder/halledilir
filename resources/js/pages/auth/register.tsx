import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

type RegisterForm = {
    name: string;
    surname: string;
    email: string;
    phone: string;
    user_type: string;
    password: string;
    password_confirmation: string;
};

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm<Required<RegisterForm>>({
        name: '',
        surname: '',
        email: '',
        phone: '',
        user_type: 'service_seeker',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout 
            title="🤝 halledilir.net'e Katıl" 
            description="Hizmet almanın ya da vermenin en kolay yolu"
        >
            <Head title="Üye Ol - halledilir.net" />
            <form className="flex flex-col gap-6" onSubmit={submit}>
                <div className="grid gap-6">
                    {/* User Type Selection */}
                    <div className="grid gap-3">
                        <Label>👤 Kullanıcı Tipi</Label>
                        <div className="grid grid-cols-2 gap-3">
                            <label
                                className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                    data.user_type === 'service_seeker'
                                        ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                                }`}
                            >
                                <input
                                    type="radio"
                                    name="user_type"
                                    value="service_seeker"
                                    checked={data.user_type === 'service_seeker'}
                                    onChange={(e) => setData('user_type', e.target.value)}
                                    className="sr-only"
                                />
                                <div className="text-center w-full">
                                    <div className="text-2xl mb-1">🎯</div>
                                    <div className="text-sm font-medium">Hizmet Alıyorum</div>
                                    <div className="text-xs text-gray-500">Hizmet arıyorum</div>
                                </div>
                            </label>
                            <label
                                className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                    data.user_type === 'service_provider'
                                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                                }`}
                            >
                                <input
                                    type="radio"
                                    name="user_type"
                                    value="service_provider"
                                    checked={data.user_type === 'service_provider'}
                                    onChange={(e) => setData('user_type', e.target.value)}
                                    className="sr-only"
                                />
                                <div className="text-center w-full">
                                    <div className="text-2xl mb-1">💼</div>
                                    <div className="text-sm font-medium">Hizmet Veriyorum</div>
                                    <div className="text-xs text-gray-500">İş sunuyorum</div>
                                </div>
                            </label>
                        </div>
                        <InputError message={errors.user_type} />
                    </div>

                    {/* Personal Information */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">✏️ Ad</Label>
                            <Input
                                id="name"
                                type="text"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="given-name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                disabled={processing}
                                placeholder="Adınız"
                            />
                            <InputError message={errors.name} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="surname">👥 Soyad</Label>
                            <Input
                                id="surname"
                                type="text"
                                required
                                tabIndex={2}
                                autoComplete="family-name"
                                value={data.surname}
                                onChange={(e) => setData('surname', e.target.value)}
                                disabled={processing}
                                placeholder="Soyadınız"
                            />
                            <InputError message={errors.surname} />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="email">📧 E-posta Adresi</Label>
                        <Input
                            id="email"
                            type="email"
                            required
                            tabIndex={3}
                            autoComplete="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            disabled={processing}
                            placeholder="ornek@email.com"
                        />
                        <InputError message={errors.email} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="phone">📱 Telefon Numarası (İsteğe bağlı)</Label>
                        <Input
                            id="phone"
                            type="tel"
                            tabIndex={4}
                            autoComplete="tel"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                            disabled={processing}
                            placeholder="+90 555 123 4567"
                        />
                        <InputError message={errors.phone} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password">🔒 Şifre</Label>
                        <Input
                            id="password"
                            type="password"
                            required
                            tabIndex={5}
                            autoComplete="new-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            disabled={processing}
                            placeholder="Güvenli şifreniz"
                        />
                        <InputError message={errors.password} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password_confirmation">🔒 Şifre Tekrarı</Label>
                        <Input
                            id="password_confirmation"
                            type="password"
                            required
                            tabIndex={6}
                            autoComplete="new-password"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            disabled={processing}
                            placeholder="Şifrenizi tekrar girin"
                        />
                        <InputError message={errors.password_confirmation} />
                    </div>

                    <Button 
                        type="submit" 
                        className="mt-2 w-full bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-xl transform transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl" 
                        tabIndex={7} 
                        disabled={processing}
                    >
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin mr-2" />}
                        🚀 Hesap Oluştur
                    </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                    Zaten hesabınız var mı?{' '}
                    <TextLink href={route('login')} tabIndex={8} className="font-medium text-orange-600 hover:text-orange-700">
                        Giriş Yapın
                    </TextLink>
                </div>
                
                <div className="text-center text-xs text-gray-500 dark:text-gray-400">
                    Kaydolarak{' '}
                    <a href="#" className="text-orange-600 hover:underline">Kullanım Şartları</a>{' '}
                    ve{' '}
                    <a href="#" className="text-orange-600 hover:underline">Gizlilik Politikası</a>'nı{' '}
                    kabul etmiş olursunuz.
                </div>
            </form>
        </AuthLayout>
    );
}