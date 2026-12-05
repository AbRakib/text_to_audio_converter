import { Link } from '@inertiajs/react';
import { AudioLines } from 'lucide-react';
import { home } from '@/routes';

export default function AuthIllustration() {
    return (
            <aside className="relative flex min-h-64 flex-col overflow-hidden bg-[#1b001e] px-8 pt-9 text-white sm:px-14 lg:min-h-svh lg:px-[8%] lg:pt-14">
                <Link href={home()} className="relative z-10 flex items-center gap-3 text-lg font-semibold sm:text-xl">
                    <AudioLines className="size-7" strokeWidth={2.5} />
                    <span>Text To Voice Converter</span>
                </Link>
                <h1 className="relative z-10 mt-12 font-serif text-5xl leading-[1.05] tracking-tight sm:text-5xl lg:mt-16 lg:text-[clamp(3rem,4vw,4.5rem)]">
                    Give your words<br /><em className="text-[#c7a0ec]">a voice.</em>
                </h1>
                <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] w-full opacity-90" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                        <linearGradient id="wave" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a754fa"/><stop offset=".5" stopColor="#ffb9ff"/><stop offset="1" stopColor="#b139ff"/></linearGradient>
                        <filter id="glow"><feGaussianBlur stdDeviation="5" /></filter>
                    </defs>
                    {Array.from({ length: 42 }, (_, i) => {
                        const y = i * 4;
                        const d = `M -60 ${300 + y} C 80 ${230 + y}, 105 ${510 - y}, 235 ${330 + y / 2} S 365 ${20 + y * 2}, 465 ${230 + y} S 625 ${440 - y}, 860 ${240 + y}`;
                        return <path key={i} d={d} fill="none" stroke="url(#wave)" strokeWidth="1.5" opacity={0.3 + i / 80} />;
                    })}
                    <path d="M -60 370 C 80 300, 105 430, 235 365 S 365 180, 465 300 S 625 370, 860 310" fill="none" stroke="#e333ef" strokeWidth="10" opacity=".45" filter="url(#glow)" />
                </svg>
            </aside>
    );
}
