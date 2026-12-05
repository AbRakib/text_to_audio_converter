import { Form, Head, Link } from '@inertiajs/react';
import { ArrowRight, KeyRound, Mail, UserRound } from 'lucide-react';
import AuthIllustration from '@/components/auth-illustration';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { login } from '@/routes';
import { store } from '@/routes/register';

type Props = { passwordRules: string };

export default function Register({ passwordRules }: Props) {
    const inputClass = 'h-12 rounded-lg border-[#d6e0ed] bg-white px-4 pt-2 text-sm text-[#263d5c] focus:border-[#89a9ce] focus:ring-[3px] focus:ring-[#e2e5e9] focus:outline-none';
    const labelClass = 'pointer-events-none absolute left-3 top-0 flex -translate-y-1/2 items-center gap-1.5 bg-white px-1 text-xs text-[#263d5c] transition-all group-has-[:placeholder-shown:not(:focus)]:top-1/2 group-has-[:placeholder-shown:not(:focus)]:text-sm group-has-[:placeholder-shown:not(:focus)]:text-[#718096] group-focus-within:top-0 group-focus-within:text-xs group-focus-within:text-[#263d5c]';
    return (
        <div className="min-h-svh bg-white text-[#18151a] lg:grid lg:grid-cols-2">
            <Head title="Register" />
            <AuthIllustration />
            <main className="flex items-center justify-center bg-[#f8f6fa] px-6 py-14 sm:px-12 lg:px-[8%]">
                <div className="w-full max-w-[490px] rounded-2xl border border-[#eee8f0] bg-white p-7 shadow-[0_18px_50px_-20px_rgba(53,0,61,0.2)] sm:p-10">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Create an account</h2>
                    <p className="mt-3 text-base text-[#626064]">Start giving your words a voice.</p>
                    <Form {...store.form()} resetOnSuccess={['password', 'password_confirmation']} disableWhileProcessing className="mt-8 flex flex-col gap-5">
                        {({ processing, errors }) => <>
                            <div className="grid gap-2"><div className="group relative"><Input id="name" name="name" type="text" required autoFocus autoComplete="name" placeholder=" " className={inputClass} /><Label htmlFor="name" className={labelClass}><UserRound className="size-3.5 text-[#7b8794]" /> Name</Label></div><InputError message={errors.name} /></div>
                            <div className="grid gap-2"><div className="group relative"><Input id="email" name="email" type="email" required autoComplete="email" placeholder=" " className={inputClass} /><Label htmlFor="email" className={labelClass}><Mail className="size-3.5 text-[#7b8794]" /> Email address</Label></div><InputError message={errors.email} /></div>
                            <div className="grid gap-2"><div className="group relative"><PasswordInput id="password" name="password" required autoComplete="new-password" placeholder=" " passwordrules={passwordRules} className={inputClass} /><Label htmlFor="password" className={labelClass}><KeyRound className="size-3.5 text-[#7b8794]" /> Password</Label></div><InputError message={errors.password} /></div>
                            <div className="grid gap-2"><div className="group relative"><PasswordInput id="password_confirmation" name="password_confirmation" required autoComplete="new-password" placeholder=" " passwordrules={passwordRules} className={inputClass} /><Label htmlFor="password_confirmation" className={labelClass}><KeyRound className="size-3.5 text-[#7b8794]" /> Confirm password</Label></div><InputError message={errors.password_confirmation} /></div>
                            <button type="submit" disabled={processing} data-test="register-user-button" className="mt-2 flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-[#35003d] text-base font-semibold text-white transition hover:bg-[#50005c] disabled:opacity-60">{processing ? 'Creating account...' : 'Create account'} <ArrowRight className="size-5" /></button>
                            <p className="text-center text-sm text-[#626064]">Already have an account? <Link href={login()} className="font-semibold text-[#43004c] hover:underline">Log in</Link></p>
                        </>}
                    </Form>
                </div>
            </main>
        </div>
    );
}
