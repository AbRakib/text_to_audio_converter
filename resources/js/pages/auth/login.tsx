import { Form, Head, Link } from '@inertiajs/react';
import { ArrowRight, KeyRound, Mail } from 'lucide-react';
import AuthIllustration from '@/components/auth-illustration';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = { status?: string; canResetPassword: boolean };

export default function Login({ status, canResetPassword }: Props) {
    return (
        <div className="min-h-svh bg-white text-[#18151a] lg:grid lg:grid-cols-2">
            <Head title="Log in" />
            <AuthIllustration />
            <main className="flex items-center justify-center bg-[#f8f6fa] px-6 py-14 sm:px-12 lg:px-[8%]">
                <div className="w-full max-w-[490px] rounded-2xl border border-[#eee8f0] bg-white p-7 shadow-[0_18px_50px_-20px_rgba(53,0,61,0.2)] sm:p-10">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Welcome back</h2>
                    <p className="mt-3 text-base text-[#626064]">Sign in to your voice workspace.</p>
                    <Form {...store.form()} resetOnSuccess={['password']} className="mt-8 flex flex-col gap-5">
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-2">
                                    <div className="group relative">
                                        <Input id="email" type="email" name="email" required autoFocus autoComplete="email" placeholder=" " className="peer h-12 rounded-lg border-[#d6e0ed] bg-white px-4 pt-2 text-sm text-[#263d5c] focus-visible:border-[#89a9ce]" />
                                        <Label htmlFor="email" className="pointer-events-none absolute left-3 top-0 flex -translate-y-1/2 items-center gap-1.5 bg-white px-1 text-xs text-[#263d5c] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#718096] peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#263d5c]"><Mail className="size-3.5 text-[#7b8794]" /> Email address</Label>
                                    </div>
                                    <InputError message={errors.email} />
                                </div>
                                <div className="grid gap-2">
                                    <div className="group relative">
                                        <PasswordInput id="password" name="password" required autoComplete="current-password" placeholder=" " className="h-12 rounded-lg border-[#d6e0ed] bg-white px-4 pt-2 text-sm text-[#263d5c] focus-visible:border-[#89a9ce]" />
                                        <Label htmlFor="password" className="pointer-events-none absolute left-3 top-0 flex -translate-y-1/2 items-center gap-1.5 bg-white px-1 text-xs text-[#263d5c] transition-all group-has-[:placeholder-shown:not(:focus)]:top-1/2 group-has-[:placeholder-shown:not(:focus)]:text-sm group-has-[:placeholder-shown:not(:focus)]:text-[#718096] group-focus-within:top-0 group-focus-within:text-xs group-focus-within:text-[#263d5c]"><KeyRound className="size-3.5 text-[#7b8794]" /> Password</Label>
                                    </div>
                                    <InputError message={errors.password} />
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex items-center gap-3"><Checkbox id="remember" name="remember" className="size-5 border-[#888]" /><Label htmlFor="remember" className="text-sm font-normal">Remember me</Label></div>
                                    {canResetPassword && <Link href={request()} className="text-sm font-semibold text-[#1680ff] hover:underline">Forgot password?</Link>}
                                </div>
                                <button type="submit" disabled={processing} data-test="login-button" className="mt-2 flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-[#35003d] text-base font-semibold text-white transition hover:bg-[#50005c] disabled:opacity-60">
                                    {processing ? 'Signing in...' : 'Sign in'} <ArrowRight className="size-5" />
                                </button>
                                <p className="text-center text-sm text-[#626064]">New here? <Link href={register()} className="font-semibold text-[#43004c] hover:underline">Create an account</Link></p>
                            </>
                        )}
                    </Form>
                    {status && <p className="mt-4 text-center text-sm font-medium text-green-700">{status}</p>}
                </div>
            </main>
        </div>
    );
}
