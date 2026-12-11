import { Head, Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { home } from '@/routes';
import { whatsappDisplayNumber, whatsappLink } from '@/lib/whatsapp';
import { ArrowRightIcon } from './icons';
import { SiteFooter } from './site-footer';

export type LegalSection = {
    heading: string;
    paragraphs?: ReactNode[];
    items?: ReactNode[];
};

type LegalPageProps = {
    title: string;
    description: string;
    intro: string;
    updatedAt: string;
    sections: LegalSection[];
};

/** Shared layout for the privacy, terms and cookies pages. */
export function LegalPage({
    title,
    description,
    intro,
    updatedAt,
    sections,
}: LegalPageProps) {
    return (
        <>
            <Head title={title}>
                <meta
                    name="description"
                    head-key="description"
                    content={description}
                />
                <meta property="og:title" head-key="og:title" content={title} />
                <meta
                    property="og:description"
                    head-key="og:description"
                    content={description}
                />
            </Head>

            <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md">
                <nav
                    aria-label="Principal"
                    className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
                >
                    <Link href={home.url()} className="shrink-0">
                        <img
                            src="/images/logo-cleth.webp"
                            alt="Mycleth"
                            width={600}
                            height={216}
                            className="h-9 w-auto"
                        />
                    </Link>
                    <Link
                        href={home.url()}
                        className="inline-flex items-center gap-2 text-[15px] font-medium text-ink-soft transition-colors hover:text-teal-700"
                    >
                        <ArrowRightIcon className="size-4 rotate-180" />
                        Volver al inicio
                    </Link>
                </nav>
            </header>

            <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
                <div className="grid gap-12 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-20">
                    <aside className="lg:sticky lg:top-28 lg:self-start">
                        <p className="text-sm font-semibold tracking-[0.14em] text-teal-700 uppercase">
                            Información legal
                        </p>
                        <p className="mt-3 text-sm text-muted">
                            Última actualización: {updatedAt}
                        </p>
                        <nav
                            aria-label="Contenido"
                            className="mt-8 hidden lg:block"
                        >
                            <ol className="space-y-3 border-l border-line text-[15px]">
                                {sections.map((section, index) => (
                                    <li key={section.heading}>
                                        <a
                                            href={`#seccion-${index + 1}`}
                                            className="-ml-px block border-l border-transparent pl-4 text-muted transition-colors hover:border-teal-600 hover:text-teal-700"
                                        >
                                            {section.heading}
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                    </aside>

                    <article className="max-w-3xl">
                        <h1 className="font-display text-4xl leading-[1.05] font-semibold text-balance text-ink sm:text-5xl">
                            {title}
                        </h1>
                        <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                            {intro}
                        </p>

                        <div className="mt-12 space-y-12">
                            {sections.map((section, index) => (
                                <section
                                    key={section.heading}
                                    id={`seccion-${index + 1}`}
                                    className="scroll-mt-28"
                                >
                                    <h2 className="font-display text-2xl font-semibold text-ink">
                                        <span className="mr-3 text-teal-600 tabular-nums">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        {section.heading}
                                    </h2>
                                    {section.paragraphs?.map((paragraph, i) => (
                                        <p
                                            key={i}
                                            className="mt-4 leading-relaxed text-ink-soft"
                                        >
                                            {paragraph}
                                        </p>
                                    ))}
                                    {section.items && (
                                        <ul className="mt-4 space-y-2.5">
                                            {section.items.map((item, i) => (
                                                <li
                                                    key={i}
                                                    className="flex gap-3 leading-relaxed text-ink-soft"
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal-500"
                                                    />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </section>
                            ))}
                        </div>

                        <div className="mt-16 rounded-2xl border border-line bg-white p-6">
                            <p className="font-display text-xl font-semibold text-ink">
                                ¿Tienes dudas sobre este documento?
                            </p>
                            <p className="mt-2 text-muted">
                                Escríbenos y te respondemos directamente.
                            </p>
                            <a
                                href={whatsappLink(
                                    'Hola, tengo una duda sobre el aviso legal de su sitio.',
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-2 font-semibold text-teal-700 underline-offset-4 hover:underline"
                            >
                                WhatsApp {whatsappDisplayNumber}
                                <ArrowRightIcon className="size-4" />
                            </a>
                        </div>
                    </article>
                </div>
            </main>

            <SiteFooter />
        </>
    );
}
