import type { ComponentType, MouseEvent, SVGProps } from 'react';
import { useId } from 'react';
import {
    ArrowRightIcon,
    ChatIcon,
    CheckIcon,
    ChevronDownIcon,
} from '@/components/landing/icons';
import { cn } from '@/lib/utils';
import { whatsappLink } from '@/lib/whatsapp';

export type DetailedService = {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    title: string;
    description: string;
    message: string;
    includes: string[];
    idealFor: string[];
};

type ServiceCardProps = {
    service: DetailedService;
    index: number;
    isOpen: boolean;
    onToggle: () => void;
    /**
     * Optional 0-1 value that drives how far the panel is unfolded, used when
     * scrolling scrubs the card open and shut. Without it the card animates
     * between two states.
     */
    openness?: number;
};

/**
 * Expandable service row: the summary and its quote link stay visible, the
 * chevron unfolds what the service includes and who it suits.
 */
export function ServiceCard({
    service,
    index,
    isOpen,
    onToggle,
    openness,
}: ServiceCardProps) {
    const panelId = useId();
    const isScrubbed = openness !== undefined;
    const amount = openness ?? (isOpen ? 1 : 0);
    const quoteHref = whatsappLink(service.message);

    const toggleFromHeader = (event: MouseEvent<HTMLDivElement>) => {
        if ((event.target as HTMLElement).closest('a, button')) {
            return;
        }

        onToggle();
    };

    return (
        <div
            role="listitem"
            className={cn(
                'group/card relative overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-500 ease-out-expo',
                isOpen
                    ? 'border-teal-500/50 shadow-card'
                    : 'border-line hover:border-teal-500/40 hover:shadow-[0_10px_30px_-18px_rgb(11_103_116/0.45)]',
            )}
        >
            <span
                aria-hidden="true"
                style={
                    isScrubbed ? { transform: `scaleY(${amount})` } : undefined
                }
                className={cn(
                    'absolute inset-y-0 left-0 w-1 origin-top bg-teal-600',
                    !isScrubbed &&
                        'transition-transform duration-500 ease-out-expo motion-reduce:transition-none',
                    !isScrubbed && (isOpen ? 'scale-y-100' : 'scale-y-0'),
                )}
            />

            <div
                onClick={toggleFromHeader}
                className="grid cursor-pointer grid-cols-[auto_1fr_auto] gap-x-4 p-5 sm:gap-x-6 sm:p-7"
            >
                <span
                    className={cn(
                        'flex size-12 items-center justify-center rounded-xl transition-colors duration-300',
                        isOpen
                            ? 'bg-teal-600 text-white'
                            : 'bg-teal-50 text-teal-700 group-hover/card:bg-teal-100',
                    )}
                >
                    <service.icon className="size-6" />
                </span>

                <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.14em] text-teal-600 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-[1.75rem]">
                        {service.title}
                    </h3>
                    <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">
                        {service.description}
                    </p>
                    <a
                        href={quoteHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-teal-700 underline-offset-4 hover:underline sm:hidden"
                    >
                        Cotizar
                        <span className="sr-only">
                            {service.title.toLowerCase()}
                        </span>
                        <ArrowRightIcon className="size-4" />
                    </a>
                </div>

                <div className="flex items-start gap-5">
                    <a
                        href={quoteHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 hidden items-center gap-1.5 text-[15px] font-semibold whitespace-nowrap text-teal-700 underline-offset-4 hover:underline sm:inline-flex"
                    >
                        Cotizar
                        <span className="sr-only">
                            {service.title.toLowerCase()}
                        </span>
                        <ArrowRightIcon className="size-4" />
                    </a>
                    <button
                        type="button"
                        onClick={onToggle}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        aria-label={`${isOpen ? 'Ocultar' : 'Ver'} detalles de ${service.title.toLowerCase()}`}
                        className={cn(
                            'flex size-10 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color] duration-300',
                            isOpen
                                ? 'border-teal-600 bg-teal-600 text-white'
                                : 'border-line text-ink-soft hover:border-teal-600 hover:text-teal-700',
                        )}
                    >
                        <ChevronDownIcon
                            style={
                                isScrubbed
                                    ? {
                                          transform: `rotate(${amount * 180}deg)`,
                                      }
                                    : undefined
                            }
                            className={cn(
                                'size-5',
                                !isScrubbed &&
                                    'transition-transform duration-500 ease-out-expo motion-reduce:transition-none',
                                !isScrubbed && isOpen && 'rotate-180',
                            )}
                        />
                    </button>
                </div>
            </div>

            <div
                id={panelId}
                inert={!isOpen}
                style={
                    isScrubbed ? { gridTemplateRows: `${amount}fr` } : undefined
                }
                className={cn(
                    'grid',
                    !isScrubbed &&
                        'transition-[grid-template-rows] duration-500 ease-out-expo motion-reduce:transition-none',
                    !isScrubbed &&
                        (isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'),
                )}
            >
                <div className="overflow-hidden">
                    <div className="px-5 pb-6 sm:pr-7 sm:pb-8 sm:pl-[6.25rem]">
                        <div className="border-t border-dashed border-line pt-6">
                            <p className="text-xs font-semibold tracking-[0.14em] text-teal-700 uppercase">
                                Qué incluye
                            </p>
                            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                                {service.includes.map((item, itemIndex) => (
                                    <li
                                        key={item}
                                        style={
                                            isScrubbed
                                                ? {
                                                      opacity: Math.min(
                                                          Math.max(
                                                              amount * 1.5 -
                                                                  0.25,
                                                              0,
                                                          ),
                                                          1,
                                                      ),
                                                      transform: `translateY(${(1 - amount) * 8}px)`,
                                                  }
                                                : {
                                                      transitionDelay: isOpen
                                                          ? `${120 + itemIndex * 60}ms`
                                                          : '0ms',
                                                  }
                                        }
                                        className={cn(
                                            'flex items-start gap-3 text-[15px] leading-snug text-ink-soft',
                                            !isScrubbed &&
                                                'transition-[opacity,translate] duration-500 ease-out-expo motion-reduce:transition-none',
                                            !isScrubbed &&
                                                (isOpen
                                                    ? 'translate-y-0 opacity-100'
                                                    : 'translate-y-2 opacity-0'),
                                        )}
                                    >
                                        <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                                            <CheckIcon className="size-3.5" />
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-7 flex flex-col gap-6 rounded-xl bg-paper p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
                                <div>
                                    <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                                        Ideal para
                                    </p>
                                    <ul className="mt-3 flex flex-wrap gap-2">
                                        {service.idealFor.map((audience) => (
                                            <li
                                                key={audience}
                                                className="rounded-full border border-line bg-white px-3 py-1 text-sm text-ink-soft"
                                            >
                                                {audience}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <a
                                    href={quoteHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-teal-600 px-5 text-[15px] font-semibold text-white shadow-[0_1px_2px_rgb(11_103_116/0.3),0_8px_20px_-8px_rgb(11_103_116/0.6)] transition-colors duration-300 hover:bg-teal-700 lg:self-auto"
                                >
                                    <ChatIcon className="size-[18px]" />
                                    Cotizar {service.title.toLowerCase()}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
