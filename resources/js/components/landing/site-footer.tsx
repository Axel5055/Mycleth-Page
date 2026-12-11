import { Link } from '@inertiajs/react';
import { cookies, privacy, terms } from '@/routes';
import { BackToTop } from './back-to-top';
import { whatsappDisplayNumber, whatsappLink } from '@/lib/whatsapp';

const legalLinks = [
    { label: 'Aviso de privacidad', href: privacy.url() },
    { label: 'Términos y condiciones', href: terms.url() },
    { label: 'Política de cookies', href: cookies.url() },
];

/** Footer shared by the landing page and the legal pages. */
export function SiteFooter() {
    return (
        <>
            <BackToTop />
            <footer className="border-t border-line bg-white">
                <div className="mx-auto max-w-7xl px-5 py-10 text-[15px] text-muted sm:px-8">
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                            <img
                                src="/images/logo-cleth.webp"
                                alt="Mycleth"
                                width={600}
                                height={216}
                                loading="lazy"
                                className="h-8 w-fit self-start"
                            />
                            <p>
                                Software, web e infraestructura en la Ciudad de
                                México.
                            </p>
                        </div>
                        <a
                            href={whatsappLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-teal-700 underline-offset-4 hover:underline"
                        >
                            WhatsApp {whatsappDisplayNumber}
                        </a>
                    </div>

                    <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
                        <p>© {new Date().getFullYear()} Mycleth</p>
                        <nav aria-label="Información legal">
                            <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
                                {legalLinks.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="underline-offset-4 transition-colors hover:text-teal-700 hover:underline"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>
            </footer>
        </>
    );
}
