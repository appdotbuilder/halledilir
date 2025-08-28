import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<Required<LoginForm>>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout 
            title="🔐 halledilir.net'e Giriş" 
            description="Hesabınıza giriş yapın ve hizmet dünyasına katılın"
        >
            <Head title="Giriş Yap - halledilir.net" />

            <form className="flex flex-col gap-6" onSubmit={submit}>
                <div className="grid gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="email">📧 E-posta veya 📱 Telefon</Label>
                        <Input
                            id="email"
                            type="text"
                            required
                            autoFocus
                            tabIndex={1}
                            autoComplete="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="ornek@email.com veya +90 555 123 4567"
                        />
                        <InputError message={errors.email} />
                    </div>

                    <div className="grid gap-2">
                        <div className="flex items-center">
                            <Label htmlFor="password">🔒 Şifre</Label>
                            {canResetPassword && (
                                <TextLink 
                                    href={route('password.request')} 
                                    className="ml-auto text-sm text-orange-600 hover:text-orange-700" 
                                    tabIndex={5}
                                >
                                    Şifremi Unuttum
                                </TextLink>
                            )}
                        </div>
                        <Input
                            id="password"
                            type="password"
                            required
                            tabIndex={2}
                            autoComplete="current-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Şifrenizi girin"
                        />
                        <InputError message={errors.password} />
                    </div>

                    <div className="flex items-center space-x-3">
                        <Checkbox
                            id="remember"
                            name="remember"
                            checked={data.remember}
                            onClick={() => setData('remember', !data.remember)}
                            tabIndex={3}
                        />
                        <Label htmlFor="remember" className="text-sm">Beni hatırla</Label>
                    </div>

                    <Button 
                        type="submit" 
                        className="mt-4 w-full bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-xl transform transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl" 
                        tabIndex={4} 
                        disabled={processing}
                    >
                        {processing && <LoaderCircle className="h-4 w-4 animate-spin mr-2" />}
                        🚀 Giriş Yap
                    </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                    Hesabınız yok mu?{' '}
                    <TextLink 
                        href={route('register')} 
                        tabIndex={5}
                        className="font-medium text-orange-600 hover:text-orange-700"
                    >
                        Üye Olun
                    </TextLink>
                </div>
                
                {/* Quick Login Helper */}
                <div className="bg-gradient-to-r from-orange-50 to-blue-50 dark:from-orange-900/20 dark:to-blue-900/20 rounded-xl p-4 border border-orange-200/50 dark:border-orange-800/50">
                    <div className="text-center">
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">
                            🎯 Hızlı Test Girişi
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-2">
                                <p className="font-medium text-orange-600">Hizmet Veren:</p>
                                <p className="text-gray-600 dark:text-gray-400">provider@test.com</p>
                            </div>
                            <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-2">
                                <p className="font-medium text-blue-600">Hizmet Alan:</p>
                                <p className="text-gray-600 dark:text-gray-400">seeker@test.com</p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                            Şifre: <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">password</code>
                        </p>
                    </div>
                </div>
            </form>

            {status && (
                <div className="mb-4 text-center text-sm font-medium text-green-600 bg-green-50 dark:bg-green-900/20 p-3 rounded-xl">
                    {status}
                </div>
            )}
        </AuthLayout>
    );
}