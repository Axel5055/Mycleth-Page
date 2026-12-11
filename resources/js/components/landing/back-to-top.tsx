import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { ArrowRightIcon } from './icons';

const revealAfterPx = 640;

/** Round button, bottom right, that returns to the top once the page is scrolled. */
export function BackToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const update = () => setIsVisible(window.scrollY > revealAfterPx);

        update();
        window.addEventListener('scroll', update, { passive: true });

        return () => window.removeEventListener('scroll', update);
    }, []);

    const scrollToTop = () => {
        const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label="Volver arriba"
            tabIndex={isVisible ? 0 : -1}
            aria-hidden={!isVisible}
            className={cn(
                // On small screens it sits right under the floating WhatsApp button, centered on it.
                'group fixed right-[1.625rem] bottom-5 z-40 flex size-11 items-center justify-center rounded-full border border-line bg-white/90 text-teal-700 shadow-[0_8px_20px_-10px_rgb(28_36_39/0.4)] backdrop-blur-sm transition-[opacity,transform,background-color,color,border-color] duration-500 ease-out-expo hover:border-teal-600 hover:bg-teal-600 hover:text-white active:scale-95 sm:right-8 sm:bottom-8',
                isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0',
            )}
        >
            <ArrowRightIcon className="size-5 -rotate-90 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5" />
        </button>
    );
}
