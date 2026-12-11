import { useEffect, useRef, useState } from 'react';
import type { ComponentType, CSSProperties, SVGProps } from 'react';
import CountUp from '@/components/CountUp';
import FadeContent from '@/components/FadeContent';
import { cn } from '@/lib/utils';
import { BrowserIcon, ChatIcon, CheckIcon, SparkleIcon } from './icons';
import { DrawnHighlight, SectionEyebrow } from './section-accents';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const stats = [
    {
        value: 10,
        prefix: '+',
        suffix: '',
        label: 'años trabajando con negocios',
    },
    { value: 8, prefix: '', suffix: '', label: 'servicios con un solo equipo' },
    {
        value: 100,
        prefix: '',
        suffix: '%',
        label: 'trato directo, sin intermediarios',
    },
];

const steps: { title: string; description: string; icon: Icon }[] = [
    {
        title: 'Nos escribes',
        description:
            'Por WhatsApp, con tus palabras. No necesitas saber de tecnología.',
        icon: ChatIcon,
    },
    {
        title: 'Lo definimos juntos',
        description:
            'Te proponemos la solución y el alcance antes de empezar a trabajar.',
        icon: SparkleIcon,
    },
    {
        title: 'Lo hacemos',
        description:
            'Desarrollamos o instalamos y te mantenemos al tanto por el mismo chat.',
        icon: BrowserIcon,
    },
    {
        title: 'Lo recibes funcionando',
        description: 'Te lo entregamos listo y te explicamos cómo usarlo.',
        icon: CheckIcon,
    },
];

function Reveal(props: React.ComponentProps<typeof FadeContent>) {
    return (
        <FadeContent
            blur={0}
            distance={28}
            duration={700}
            ease="expo.out"
            threshold={0.12}
            once={false}
            {...props}
        />
    );
}

/** Lights the timeline up while it is on screen and resets when it leaves. */
function useInView<T extends HTMLElement>(rootMargin = '0px 0px -20% 0px') {
    const ref = useRef<T>(null);
    const [isLit, setIsLit] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setIsLit(entry.isIntersecting),
            { rootMargin },
        );
        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return { ref, isLit };
}

/**
 * One timeline step. It watches its own position and reveals with plain CSS
 * transitions, so steps never depend on each other to appear.
 */
function Step({
    step,
    index,
    isLast,
}: {
    step: (typeof steps)[number];
    index: number;
    isLast: boolean;
}) {
    const { ref, isLit } = useInView<HTMLLIElement>('0px 0px -8% 0px');
    const Icon = step.icon;

    return (
        <li
            ref={ref}
            style={{ '--step-delay': `${index * 140}ms` } as CSSProperties}
            className="relative"
        >
            {!isLast && (
                <span
                    aria-hidden="true"
                    className="absolute top-12 -bottom-6 left-6 -ml-px w-0.5 bg-line sm:hidden"
                >
                    <span
                        className={cn(
                            'block h-full origin-top bg-gradient-to-b from-teal-500 to-cyan-400 transition-transform duration-700 ease-out motion-reduce:scale-y-100 motion-reduce:transition-none',
                            isLit ? 'scale-y-100 delay-300' : 'scale-y-0',
                        )}
                    />
                </span>
            )}
            <div
                className={cn(
                    'flex h-full items-stretch gap-4 transition-[opacity,transform] duration-700 ease-out-expo motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none lg:flex-col lg:items-center lg:gap-0 lg:text-center lg:[transition-delay:var(--step-delay)]',
                    isLit
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-8 opacity-0',
                )}
            >
                <span
                    className={cn(
                        'relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 font-display text-lg font-semibold transition-all duration-500 motion-reduce:border-teal-500 motion-reduce:bg-teal-600 motion-reduce:text-white lg:[transition-delay:var(--step-delay)]',
                        isLit
                            ? 'border-teal-500 bg-teal-600 text-white shadow-[0_0_0_6px_rgb(21_151_168/0.14)]'
                            : 'border-line bg-paper text-muted',
                    )}
                >
                    {index + 1}
                </span>
                <div
                    className={cn(
                        'min-w-0 flex-1 rounded-2xl border p-6 text-left transition-[transform,box-shadow] duration-300 hover:-translate-y-1 lg:mt-6 lg:w-full lg:text-center',
                        isLast
                            ? 'border-teal-700 bg-teal-700 text-white shadow-[0_22px_40px_-24px_rgb(15_127_143/0.7)]'
                            : 'border-line bg-white shadow-[0_14px_34px_-26px_rgb(28_36_39/0.35)] hover:shadow-[0_22px_40px_-26px_rgb(28_36_39/0.4)]',
                    )}
                >
                    <span
                        className={cn(
                            'inline-flex size-10 items-center justify-center rounded-xl',
                            isLast
                                ? 'bg-white/15 text-cyan-300'
                                : 'bg-teal-50 text-teal-700',
                        )}
                    >
                        <Icon className="size-5" />
                    </span>
                    <h3
                        className={cn(
                            'mt-4 font-display text-xl font-semibold',
                            isLast ? 'text-white' : 'text-ink',
                        )}
                    >
                        {step.title}
                    </h3>
                    <p
                        className={cn(
                            'mt-2 text-[0.95rem] leading-relaxed',
                            isLast ? 'text-white/80' : 'text-muted',
                        )}
                    >
                        {step.description}
                    </p>
                </div>
            </div>
        </li>
    );
}

export default function ProcessSection() {
    const { ref, isLit } = useInView<HTMLOListElement>();

    return (
        <section
            id="como-trabajamos"
            aria-labelledby="como-trabajamos-title"
            className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
        >
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
                <Reveal stagger={110}>
                    <SectionEyebrow>Cómo trabajamos</SectionEyebrow>
                    <h2
                        id="como-trabajamos-title"
                        className="mt-6 font-display text-4xl leading-[1.05] font-semibold text-balance text-ink sm:text-5xl"
                    >
                        Hablas directo con{' '}
                        <DrawnHighlight>quien lo hace</DrawnHighlight>
                    </h2>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                        Sin intermediarios ni call center. Llevamos más de 10
                        años trabajando así: el mismo equipo te atiende de la
                        primera plática a la entrega.
                    </p>
                </Reveal>

                <Reveal>
                    <ul className="grid grid-cols-3 divide-x divide-line overflow-hidden rounded-3xl border border-line bg-white shadow-[0_18px_40px_-28px_rgb(28_36_39/0.35)]">
                        {stats.map((stat) => (
                            <li key={stat.label} className="px-4 py-6 sm:px-6">
                                <p className="font-display text-3xl leading-none font-semibold text-ink tabular-nums sm:text-5xl">
                                    <span className="text-teal-600">
                                        {stat.prefix}
                                    </span>
                                    <CountUp
                                        to={stat.value}
                                        duration={1.6}
                                        trigger="view"
                                        easing="expo"
                                    />
                                    <span className="text-teal-600">
                                        {stat.suffix}
                                    </span>
                                </p>
                                <p className="mt-3 text-xs leading-snug text-muted sm:text-sm">
                                    {stat.label}
                                </p>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>

            <ol
                ref={ref}
                data-lit={isLit}
                className="group relative mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
            >
                <span
                    aria-hidden="true"
                    className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-0.5 rounded-full bg-line lg:block"
                />
                <span
                    aria-hidden="true"
                    className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400 transition-transform duration-[1400ms] ease-out group-data-[lit=true]:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none lg:block"
                />
                {steps.map((step, index) => (
                    <Step
                        key={step.title}
                        step={step}
                        index={index}
                        isLast={index === steps.length - 1}
                    />
                ))}
            </ol>
        </section>
    );
}
