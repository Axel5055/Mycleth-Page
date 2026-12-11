import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type Tone = 'light' | 'dark';

/** Small pill above a section title, with a softly pulsing status dot. */
export function SectionEyebrow({
    children,
    tone = 'light',
}: {
    children: ReactNode;
    tone?: Tone;
}) {
    return (
        <p
            className={cn(
                'inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase',
                tone === 'dark'
                    ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                    : 'border-teal-500/25 bg-teal-50 text-teal-700',
            )}
        >
            <span className="relative flex size-2">
                <span
                    className={cn(
                        'absolute inset-0 animate-pulse-dot rounded-full',
                        tone === 'dark' ? 'bg-cyan-400' : 'bg-teal-500',
                    )}
                />
                <span
                    className={cn(
                        'relative size-2 rounded-full',
                        tone === 'dark' ? 'bg-cyan-400' : 'bg-teal-500',
                    )}
                />
            </span>
            {children}
        </p>
    );
}

/**
 * Highlighted phrase whose hand-drawn underline traces itself each time it
 * enters the viewport and clears again once it leaves.
 */
export function DrawnHighlight({
    children,
    tone = 'light',
}: {
    children: string;
    tone?: Tone;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const [isDrawn, setIsDrawn] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setIsDrawn(entry.isIntersecting),
            { rootMargin: '0px 0px -15% 0px' },
        );
        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <span
            ref={ref}
            data-drawn={isDrawn}
            className={cn(
                'relative inline-block whitespace-nowrap',
                tone === 'dark' ? 'text-cyan-300' : 'text-teal-600',
            )}
        >
            {children}
            <svg
                aria-hidden="true"
                viewBox="0 0 220 14"
                preserveAspectRatio="none"
                className={cn(
                    'drawn-underline absolute -bottom-2 left-0 h-3 w-full',
                    tone === 'dark' ? 'text-teal-500' : 'text-cyan-400',
                )}
                fill="none"
            >
                <path
                    pathLength={1}
                    d="M3 9.5C48 4 101 2.5 146 4.5c25 1.1 48 3 71 5.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                />
            </svg>
        </span>
    );
}
