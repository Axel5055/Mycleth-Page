import {
    ArrowRightIcon,
    ChatIcon,
    MegaphoneIcon,
    SparkleIcon,
    TrendUpIcon,
} from '@/components/landing/icons';
import {
    DrawnHighlight,
    SectionEyebrow,
} from '@/components/landing/section-accents';
import { whatsappLink } from '@/lib/whatsapp';

const pillars = [
    { icon: SparkleIcon, label: 'Hecho a tu medida' },
    { icon: TrendUpIcon, label: 'Crece con tu idea' },
    { icon: ChatIcon, label: 'Trato directo' },
];

export function ServicesIntro({ titleId }: { titleId: string }) {
    return (
        <>
            <SectionEyebrow>Software y web · 4 servicios</SectionEyebrow>

            <h2
                id={titleId}
                className="mt-6 max-w-xl font-display text-4xl leading-[1.08] font-semibold tracking-[-0.015em] text-ink sm:text-5xl lg:text-[3.4rem]"
            >
                Software y web <DrawnHighlight>a la medida</DrawnHighlight> de
                tu negocio
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Hacemos la herramienta que tu negocio necesita,{' '}
                <span className="font-medium text-ink-soft">
                    no un paquete genérico.
                </span>{' '}
                Y si tu idea crece, la seguimos desarrollando contigo.
            </p>

            <ul className="mt-8 grid max-w-xl grid-cols-3 gap-3">
                {pillars.map((pillar) => (
                    <li
                        key={pillar.label}
                        className="group/pillar rounded-xl border border-line bg-white px-3 py-4 text-center transition-[border-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-teal-500/40 sm:px-4"
                    >
                        <span className="mx-auto flex size-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700 transition-colors duration-300 group-hover/pillar:bg-teal-600 group-hover/pillar:text-white">
                            <pillar.icon className="size-[18px]" />
                        </span>
                        <span className="mt-3 block text-[13px] leading-tight font-semibold text-ink sm:text-sm">
                            {pillar.label}
                        </span>
                    </li>
                ))}
            </ul>

            <div className="relative mt-4 max-w-xl overflow-hidden rounded-2xl bg-teal-700 p-6 text-white shadow-[0_18px_40px_-20px_rgb(11_103_116/0.8)]">
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sheen bg-gradient-to-r from-transparent via-white/15 to-transparent"
                />
                <svg
                    aria-hidden="true"
                    viewBox="0 0 120 120"
                    className="pointer-events-none absolute -right-8 -bottom-10 size-40 text-cyan-300/20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <circle cx="60" cy="60" r="20" />
                    <circle cx="60" cy="60" r="38" />
                    <circle cx="60" cy="60" r="56" />
                </svg>
                <div className="relative flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan-300 ring-1 ring-white/15">
                        <MegaphoneIcon className="size-[22px]" />
                    </span>
                    <div>
                        <p className="font-display text-xl font-semibold">
                            También marketing digital
                        </p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-teal-50/85">
                            Te ayudamos a que más clientes encuentren tu página,
                            tu tienda o tu negocio.
                        </p>
                        <a
                            href={whatsappLink(
                                'Hola, me interesa marketing digital para mi negocio.',
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-cyan-300 underline-offset-4 hover:underline"
                        >
                            Cotizar marketing
                            <ArrowRightIcon className="size-4" />
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}
