import type { ReactNode } from 'react';
import { ChatIcon, CheckIcon, NetworkIcon } from '@/components/landing/icons';
import {
    DrawnHighlight,
    SectionEyebrow,
} from '@/components/landing/section-accents';

const reasons = [
    {
        icon: CheckIcon,
        title: 'Un solo proveedor',
        description: 'El sistema y la instalación, con el mismo equipo.',
    },
    {
        icon: NetworkIcon,
        title: 'Todo conectado',
        description: 'Cajas, cámaras y computadoras en la misma red.',
    },
    {
        icon: ChatIcon,
        title: 'Trato directo',
        description: 'Hablas con quien hace la instalación.',
    },
];

/** Decorative dot field and cyan glow that sit behind the dark band. */
export function InfrastructureBackdrop() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgb(62_195_216/0.14)_1px,transparent_1.5px)] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_20%,black,transparent)] bg-[size:28px_28px]" />
            <div className="absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="absolute bottom-[-20%] left-[-10%] size-[28rem] rounded-full bg-teal-600/15 blur-3xl" />
        </div>
    );
}

export function InfrastructureIntro({
    titleId,
    cta,
}: {
    titleId: string;
    cta: ReactNode;
}) {
    return (
        <>
            <div>
                <SectionEyebrow tone="dark">
                    Instalación · 3 servicios
                </SectionEyebrow>
                <h2
                    id={titleId}
                    className="mt-6 max-w-xl font-display text-4xl leading-[1.08] font-semibold tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.4rem]"
                >
                    Y la instalación física, con{' '}
                    <DrawnHighlight tone="dark">el mismo equipo</DrawnHighlight>
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-night-muted">
                    Además del software, instalamos y configuramos el equipo de
                    tu negocio.{' '}
                    <span className="font-medium text-white">
                        Un solo proveedor
                    </span>{' '}
                    para el sistema y para lo que lo hace funcionar.
                </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-night-line bg-night-raised/80 p-6 backdrop-blur-sm sm:p-7">
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sheen bg-gradient-to-r from-transparent via-cyan-300/10 to-transparent"
                />
                <ul className="relative space-y-5">
                    {reasons.map((reason) => (
                        <li
                            key={reason.title}
                            className="group/reason flex items-start gap-4"
                        >
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/20 transition-colors duration-300 group-hover/reason:bg-cyan-400 group-hover/reason:text-night">
                                <reason.icon className="size-5" />
                            </span>
                            <div>
                                <p className="font-display text-lg font-semibold text-white">
                                    {reason.title}
                                </p>
                                <p className="mt-0.5 text-[15px] leading-snug text-night-muted">
                                    {reason.description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
                <div className="relative mt-7 border-t border-night-line pt-6">
                    {cta}
                </div>
            </div>
        </>
    );
}
