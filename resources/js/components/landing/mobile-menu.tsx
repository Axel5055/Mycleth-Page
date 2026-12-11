import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { whatsappLink } from '@/lib/whatsapp';
import { ArrowRightIcon, ChatIcon } from './icons';

type NavLink = { href: string; label: string };

/**
 * Hamburger button plus a full-width panel that drops from the sticky header.
 * Only shown below the `md` breakpoint, where the inline links are hidden.
 */
export function MobileMenu({ links }: { links: NavLink[] }) {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };
        const desktop = window.matchMedia('(min-width: 1024px)');
        const onChange = () => desktop.matches && setIsOpen(false);

        document.addEventListener('keydown', onKeyDown);
        desktop.addEventListener('change', onChange);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKeyDown);
            desktop.removeEventListener('change', onChange);
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <div className="lg:hidden">
            <button
                type="button"
                aria-expanded={isOpen}
                aria-controls="menu-movil"
                aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
                onClick={() => setIsOpen((current) => !current)}
                className="flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-teal-500/50 hover:text-teal-700"
            >
                <span aria-hidden="true" className="relative block h-3.5 w-5">
                    <span
                        className={cn(
                            'absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300',
                            isOpen ? 'top-1.5 rotate-45' : 'top-0',
                        )}
                    />
                    <span
                        className={cn(
                            'absolute top-1.5 left-0 h-0.5 w-5 rounded-full bg-current transition-opacity duration-200',
                            isOpen && 'opacity-0',
                        )}
                    />
                    <span
                        className={cn(
                            'absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300',
                            isOpen ? 'top-1.5 -rotate-45' : 'top-3',
                        )}
                    />
                </span>
            </button>

            <div
                aria-hidden={!isOpen}
                inert={!isOpen}
                onClick={() => setIsOpen(false)}
                className={cn(
                    'absolute inset-x-0 top-full h-[100dvh] bg-night/40 backdrop-blur-[2px] transition-opacity duration-300',
                    isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
                )}
            />
            <div
                id="menu-movil"
                inert={!isOpen}
                className={cn(
                    'absolute inset-x-0 top-full border-b border-line bg-paper px-5 pt-2 pb-6 shadow-[0_24px_40px_-24px_rgb(28_36_39/0.4)] transition-[opacity,transform] duration-300 ease-out-expo sm:px-8',
                    isOpen
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none -translate-y-3 opacity-0',
                )}
            >
                <ul>
                    {links.map((link, index) => (
                        <li
                            key={link.href}
                            className="border-b border-line last:border-b-0"
                        >
                            <a
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                style={{
                                    transitionDelay: isOpen
                                        ? `${index * 50 + 60}ms`
                                        : '0ms',
                                }}
                                className={cn(
                                    'flex items-center justify-between py-4 font-display text-2xl font-semibold text-ink transition-[color,opacity,transform] duration-500 ease-out-expo hover:text-teal-700',
                                    isOpen
                                        ? 'translate-y-0 opacity-100'
                                        : 'translate-y-2 opacity-0',
                                )}
                            >
                                {link.label}
                                <ArrowRightIcon className="size-5 text-teal-600" />
                            </a>
                        </li>
                    ))}
                </ul>
                <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="mt-4 inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-teal-600 text-[17px] font-semibold text-white shadow-[0_8px_20px_-8px_rgb(11_103_116/0.6)] transition-colors hover:bg-teal-700"
                >
                    <ChatIcon className="size-5" />
                    Escríbenos por WhatsApp
                </a>
            </div>
        </div>
    );
}
