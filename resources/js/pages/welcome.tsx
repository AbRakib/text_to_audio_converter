import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowDown, ArrowRight, AudioLines, Download, Languages, Play, Sparkles } from 'lucide-react';
import { dashboard, login, register } from '@/routes';

const bars = [14, 25, 18, 32, 46, 29, 55, 38, 65, 42, 76, 52, 84, 58, 72, 43, 62, 36, 51, 28, 40, 22, 31, 16, 24, 12];

export default function Welcome() {
    const { auth } = usePage().props;
    const start = auth.user ? dashboard() : register();

    return (
        <>
            <Head title="Text to Audio" />
            <div className="min-h-screen bg-[#f8f9fd] text-[#20233d]">
                <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
                    <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white"><AudioLines size={22} /></span>
                        <span>text<span className="text-indigo-600">to</span>audio<span className="text-indigo-600">.</span></span>
                    </Link>
                    <nav className="flex items-center gap-4 text-sm font-semibold sm:gap-7">
                        <a href="#how-it-works" className="hidden text-slate-500 transition hover:text-indigo-600 sm:block">How it works</a>
                        {auth.user ? <Link href={dashboard()} className="rounded-full bg-[#252443] px-5 py-2.5 text-white transition hover:bg-indigo-600">Dashboard</Link> : <><Link href={login()} className="text-slate-600 transition hover:text-indigo-600">Log in</Link><Link href={register()} className="rounded-full bg-[#252443] px-5 py-2.5 text-white transition hover:bg-indigo-600">Get started</Link></>}
                    </nav>
                </header>

                <main>
                    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-14 sm:px-10 sm:pt-20 lg:grid-cols-2 lg:gap-16 lg:pb-28 lg:pt-28">
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3.5 py-2 text-xs font-semibold tracking-wide text-indigo-600"><Sparkles size={14} /> A LITTLE MAGIC FOR YOUR WORDS</div>
                            <h1 className="max-w-xl text-5xl font-bold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">Give your words <span className="text-indigo-600">a voice.</span></h1>
                            <p className="mt-6 max-w-md text-lg leading-8 text-slate-500">Turn your text into audio in just a few clicks. Type it, choose your language, and listen wherever you are.</p>
                            <div className="mt-9 flex flex-wrap items-center gap-5">
                                <Link href={start} className="inline-flex items-center gap-3 rounded-full bg-indigo-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700">Start converting <ArrowRight size={17} /></Link>
                                <a href="#how-it-works" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600">See how it works <ArrowDown size={15} /></a>
                            </div>
                            <p className="mt-6 text-sm text-slate-400">Simple to use · Bangla & English</p>
                        </div>
                        <div className="relative mx-auto w-full max-w-lg">
                            <div className="absolute -inset-6 rounded-[3rem] bg-indigo-100/60 blur-2xl" />
                            <div className="relative rounded-[2rem] border border-white bg-white p-6 shadow-[0_24px_70px_-25px_rgba(64,62,130,0.25)] sm:p-8">
                                <div className="flex items-center justify-between border-b border-slate-100 pb-5"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-indigo-500">Your audio studio</p><p className="mt-1 text-lg font-bold">From text to sound</p></div><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600"><AudioLines size={22} /></span></div>
                                <div className="mt-6 rounded-2xl bg-[#f7f8fc] p-5"><p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Your text</p><p className="text-base leading-7 text-slate-600">Every great idea starts with a few words. Let's bring yours to life.</p><div className="mt-6 flex items-center justify-between text-xs text-slate-400"><span>Ready to convert</span><span>English</span></div></div>
                                <div className="mt-5 flex items-center gap-4 rounded-2xl bg-[#252443] p-4 text-white"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-500"><Play size={18} fill="currentColor" /></span><div className="flex h-12 flex-1 items-center justify-between gap-[3px] overflow-hidden" aria-hidden="true">{bars.map((height, index) => <span key={index} className="w-1 rounded-full bg-indigo-300" style={{ height: `${height}%`, opacity: index > 17 ? 0.35 : 1 }} />)}</div><span className="text-xs text-indigo-200">0:12</span></div>
                                <p className="mt-4 text-center text-xs text-slate-400">A little preview of what's possible</p>
                            </div>
                        </div>
                    </section>
                    <section id="how-it-works" className="border-t border-slate-100 bg-white px-6 py-20 sm:px-10">
                        <div className="mx-auto max-w-6xl"><div className="mb-12 text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-indigo-500">As easy as it sounds</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Three steps to listening</h2><p className="mt-3 text-slate-500">Your words are only a few clicks away from audio.</p></div>
                            <div className="grid gap-8 sm:grid-cols-3">{[{ icon: Sparkles, title: 'Add your text', text: 'Type or paste the words you want to hear.' }, { icon: Languages, title: 'Choose a language', text: 'Select Bangla or English for your audio.' }, { icon: Download, title: 'Listen & download', text: 'Play your audio and save it for later.' }].map((step, index) => <div key={step.title} className="rounded-2xl border border-slate-100 bg-[#fafbff] p-7"><div className="mb-6 flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600"><step.icon size={22} /></span><span className="text-sm font-semibold text-indigo-300">0{index + 1}</span></div><h3 className="text-lg font-bold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{step.text}</p></div>)}</div>
                        </div>
                    </section>
                </main>
                <footer className="border-t border-slate-100 bg-white px-6 py-7 text-center text-sm text-slate-400">Made for words worth listening to.</footer>
            </div>
        </>
    );
}
