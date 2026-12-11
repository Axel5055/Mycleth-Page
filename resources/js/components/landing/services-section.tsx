import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import FadeContent from '@/components/FadeContent';
import { ServiceCard } from './service-card';
import type { DetailedService } from './service-card';
import { ServicesIntro } from './services-intro';

const headerOffsetPx = 72;
/** Scroll distance, as a share of the viewport height, spent on each card. */
const stepShare = 0.6;
/** Pinned mode needs room for the intro and one open card, and no reduced motion. */
const pinnedQuery =
    '(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)';

function Reveal(props: ComponentProps<typeof FadeContent>) {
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

/**
 * Services accordion. On large screens the section pins to the viewport and
 * the scroll itself opens each card in turn, releasing the page after the
 * last one. Elsewhere it is a regular accordion the visitor opens by hand.
 */
export function ServicesSection({ services }: { services: DetailedService[] }) {
    const [openService, setOpenService] = useState<string | null>(null);
    const [isPinned, setIsPinned] = useState(false);
    const runwayRef = useRef<HTMLElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const query = window.matchMedia(pinnedQuery);
        const update = () => setIsPinned(query.matches);

        update();
        query.addEventListener('change', update);

        return () => query.removeEventListener('change', update);
    }, []);

    // Scroll position -> continuous progress. Each card owns one unit: it is
    // closed on both edges and fully open around the middle.
    useEffect(() => {
        const runway = runwayRef.current;

        if (!isPinned || !runway) {
            return;
        }

        let frame = 0;

        const sync = () => {
            frame = 0;
            const scrolled =
                headerOffsetPx - runway.getBoundingClientRect().top;
            const step = window.innerHeight * stepShare;
            const next = Math.min(
                Math.max(scrolled / step, 0),
                services.length,
            );

            setProgress(Math.round(next * 400) / 400);
        };
        const onScroll = () => {
            if (!frame) {
                frame = requestAnimationFrame(sync);
            }
        };

        sync();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            cancelAnimationFrame(frame);
        };
    }, [isPinned, services]);

    // Slide the list inside its window so the card in focus stays in view,
    // blending between the neighbouring cards while the scroll is in between.
    useLayoutEffect(() => {
        const viewport = viewportRef.current;
        const list = listRef.current;

        if (!isPinned || !viewport || !list) {
            return;
        }

        const align = () => {
            const cards =
                list.querySelectorAll<HTMLElement>('[role="list"] > *');
            const center = (card: HTMLElement) =>
                card.offsetTop + card.offsetHeight / 2;
            // Card i is in focus at progress i + 0.5; in between, blend its
            // neighbours so the focus point glides from one card to the next.
            const focus = Math.min(
                Math.max(progress - 0.5, 0),
                cards.length - 1,
            );
            const from = Math.floor(focus);
            const to = Math.min(from + 1, cards.length - 1);
            const middle =
                center(cards[from]) +
                (center(cards[to]) - center(cards[from])) * (focus - from);
            const maxShift = Math.max(
                list.offsetHeight - viewport.clientHeight,
                0,
            );
            const shift = Math.min(
                Math.max(middle - viewport.clientHeight / 2, 0),
                maxShift,
            );

            list.style.transform = `translate3d(0, ${-shift}px, 0)`;
        };

        align();
        window.addEventListener('resize', align);

        return () => window.removeEventListener('resize', align);
    }, [isPinned, progress]);

    // In pinned mode a click scrolls to that card's moment instead of toggling.
    const scrollToCard = (index: number) => {
        const runway = runwayRef.current;

        if (!runway) {
            return;
        }

        const top =
            runway.getBoundingClientRect().top +
            window.scrollY -
            headerOffsetPx +
            (index + 0.5) * window.innerHeight * stepShare;

        window.scrollTo({ top, behavior: 'smooth' });
    };

    const toggle = (title: string) =>
        setOpenService((current) => (current === title ? null : title));

    const cards = services.map((service, index) => {
        // Closed at both edges of its unit, held open around the middle. The
        // last card stays open until the page is released.
        const distance =
            index === services.length - 1 && progress > index + 0.5
                ? 0
                : Math.abs(progress - (index + 0.5));
        const openness = isPinned
            ? Math.min(Math.max((0.5 - distance) / 0.3, 0), 1)
            : undefined;

        return (
            <ServiceCard
                key={service.title}
                service={service}
                index={index}
                isOpen={
                    openness !== undefined
                        ? openness > 0.5
                        : openService === service.title
                }
                openness={openness}
                onToggle={() =>
                    isPinned ? scrollToCard(index) : toggle(service.title)
                }
            />
        );
    });

    if (isPinned) {
        return (
            <section
                ref={runwayRef}
                id="servicios"
                aria-labelledby="servicios-title"
                style={{
                    height: `calc(100vh - ${headerOffsetPx}px + ${services.length * stepShare * 100}vh)`,
                }}
            >
                <div
                    className="sticky flex items-center"
                    style={{
                        top: headerOffsetPx,
                        height: `calc(100vh - ${headerOffsetPx}px)`,
                    }}
                >
                    <div className="mx-auto grid w-full max-w-7xl items-center gap-20 px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                        <Reveal stagger={110}>
                            <ServicesIntro titleId="servicios-title" />
                        </Reveal>

                        <Reveal distance={32} duration={800} className="-mx-2">
                            <div
                                ref={viewportRef}
                                className="overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_1.25rem,#000_calc(100%-1.25rem),transparent)] px-2"
                                style={{
                                    height: `calc(100vh - ${headerOffsetPx}px - 4rem)`,
                                }}
                            >
                                <div
                                    ref={listRef}
                                    className="relative py-3 will-change-transform"
                                >
                                    <div
                                        role="list"
                                        className="flex flex-col gap-4"
                                    >
                                        {cards}
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section
            id="servicios"
            aria-labelledby="servicios-title"
            className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
        >
            <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
                <div className="lg:sticky lg:top-32 lg:self-start">
                    <Reveal stagger={110}>
                        <ServicesIntro titleId="servicios-title" />
                    </Reveal>
                </div>

                <Reveal
                    role="list"
                    distance={24}
                    duration={650}
                    stagger={90}
                    className="flex flex-col gap-4"
                >
                    {cards}
                </Reveal>
            </div>
        </section>
    );
}
