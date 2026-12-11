import { useEffect, useRef, useState } from 'react';
import FadeContent from '@/components/FadeContent';
import Magnet from '@/components/Magnet';
import { cn } from '@/lib/utils';
import { whatsappDisplayNumber, whatsappLink } from '@/lib/whatsapp';
import { ArrowRightIcon, ChatIcon, CheckIcon } from './icons';
import { DrawnHighlight, SectionEyebrow } from './section-accents';

const topics = [
    {
        label: 'Sistema o app',
        message: 'Hola, quiero cotizar un sistema o app.',
    },
    { label: 'Página web', message: 'Hola, quiero cotizar una página web.' },
    {
        label: 'Tienda en línea',
        message: 'Hola, quiero cotizar una tienda en línea.',
    },
    { label: 'Cámaras', message: 'Hola, quiero cotizar cámaras de seguridad.' },
    {
        label: 'Redes y servidores',
        message: 'Hola, quiero cotizar redes o servidores.',
    },
];

const chat = [
    { from: 'client', text: 'Hola, quiero una página para mi negocio.' },
    {
        from: 'team',
        text: '¡Hola! Cuéntame a qué te dedicas y te armo una propuesta.',
    },
    { from: 'client', text: 'Tengo una tienda de ropa en Iztapalapa.' },
    { from: 'team', text: 'Perfecto. Hoy te mando alcance y precio por aquí.' },
] as const;

const bubbleStepMs = 650;

/** Reports whether the element is on screen so its animation can replay. */
function useOnScreen<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    const [isOnScreen, setIsOnScreen] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setIsOnScreen(entry.isIntersecting),
            { rootMargin: '0px 0px -15% 0px' },
        );
        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return { ref, isOnScreen };
}

export default function ContactCta() {
    const { ref, isOnScreen } = useOnScreen<HTMLUListElement>();

    return (
        <section
            aria-labelledby="contacto-title"
            className="px-5 pb-24 sm:px-8 lg:pb-32"
        >
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-teal-700 px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                >
                    <div className="absolute -top-32 -left-20 size-[26rem] rounded-full bg-cyan-400/20 blur-3xl" />
                    <div className="absolute -right-24 -bottom-40 size-[30rem] rounded-full bg-teal-500/40 blur-3xl" />
                    <div
                        className="absolute inset-0 opacity-[0.12]"
                        style={{
                            backgroundImage:
                                'radial-gradient(circle, #fff 1px, transparent 1.5px)',
                            backgroundSize: '26px 26px',
                            maskImage:
                                'linear-gradient(to right, transparent 35%, #000)',
                        }}
                    />
                </div>

                <FadeContent
                    blur={0}
                    distance={28}
                    duration={800}
                    ease="expo.out"
                    threshold={0.12}
                    once={false}
                    stagger={120}
                    className="relative grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16"
                >
                    <div>
                        <SectionEyebrow tone="dark">
                            Respondemos hoy
                        </SectionEyebrow>
                        <h2
                            id="contacto-title"
                            className="mt-6 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.01em] text-balance sm:text-6xl"
                        >
                            ¿Qué necesita{' '}
                            <DrawnHighlight tone="dark">
                                tu negocio
                            </DrawnHighlight>
                            ?
                        </h2>
                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-teal-50 sm:text-xl">
                            Escríbenos y platícanos tu idea. Te atiende
                            directamente el equipo que la va a hacer.
                        </p>

                        <p className="mt-8 text-sm font-semibold tracking-[0.14em] text-teal-50 uppercase">
                            Empieza por lo que necesitas
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2.5">
                            {topics.map((topic) => (
                                <li key={topic.label}>
                                    <a
                                        href={whatsappLink(topic.message)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[15px] font-medium text-white transition-[background-color,border-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/20"
                                    >
                                        {topic.label}
                                        <ArrowRightIcon className="size-3.5 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
                            <Magnet padding={70} magnetStrength={3}>
                                <a
                                    href={whatsappLink()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-14 items-center gap-2.5 rounded-full bg-white px-7 text-[17px] font-semibold text-teal-700 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.35)] transition-[background-color,transform] duration-300 ease-out-expo hover:bg-teal-50 active:translate-y-px"
                                >
                                    <ChatIcon className="size-5" />
                                    Escríbenos por WhatsApp
                                </a>
                            </Magnet>
                            <a
                                href={whatsappLink()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-lg font-semibold text-white tabular-nums underline-offset-4 hover:underline"
                            >
                                {whatsappDisplayNumber}
                            </a>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-md lg:mr-0">
                        <div className="animate-float rounded-3xl border border-white/20 bg-white/10 p-2 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] backdrop-blur-sm">
                            <div className="overflow-hidden rounded-[1.25rem] bg-[#efeae2]">
                                <div className="flex items-center gap-3 bg-teal-800 px-4 py-3 text-white">
                                    <span className="flex size-10 items-center justify-center rounded-full bg-white/15 font-display text-lg font-semibold">
                                        M
                                    </span>
                                    <div className="leading-tight">
                                        <p className="font-semibold">Mycleth</p>
                                        <p className="flex items-center gap-1.5 text-xs text-teal-50/80">
                                            <span className="size-1.5 rounded-full bg-emerald-400" />
                                            en línea
                                        </p>
                                    </div>
                                    <CheckIcon className="ml-auto size-5 text-cyan-300" />
                                </div>
                                <ul
                                    ref={ref}
                                    className="flex min-h-[19rem] flex-col gap-2.5 p-4"
                                >
                                    {chat.map((message, index) => (
                                        <li
                                            key={message.text}
                                            style={{
                                                animationDelay: `${300 + index * bubbleStepMs}ms`,
                                            }}
                                            className={cn(
                                                'max-w-[85%] rounded-2xl px-3.5 py-2 text-[15px] leading-snug text-ink shadow-[0_1px_1px_rgb(38_48_51/0.08)]',
                                                isOnScreen
                                                    ? 'animate-bubble'
                                                    : 'opacity-0 motion-reduce:opacity-100',
                                                message.from === 'client'
                                                    ? 'self-end rounded-br-md bg-[#d7f5df]'
                                                    : 'self-start rounded-bl-md bg-white',
                                            )}
                                        >
                                            {message.text}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </FadeContent>
            </div>
        </section>
    );
}
