import { Head } from '@inertiajs/react';
import type { ComponentProps, ReactNode } from 'react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { HeroShowcase } from '@/components/landing/hero-showcase';
import { ServicesSection } from '@/components/landing/services-section';
import { InfrastructureShowcase } from '@/components/landing/infrastructure-showcase';
import {
    InfrastructureBackdrop,
    InfrastructureIntro,
} from '@/components/landing/infrastructure-intro';
import type { DetailedService } from '@/components/landing/service-card';
import {
    ArrowRightIcon,
    BagIcon,
    BrowserIcon,
    ChatIcon,
    ReceiptIcon,
    SmartphoneIcon,
} from '@/components/landing/icons';
import FadeContent from '@/components/FadeContent';
import type { LogoItem } from '@/components/LogoLoop';
import LogoLoop from '@/components/LogoLoop';
import Magnet from '@/components/Magnet';
import RotatingText from '@/components/RotatingText';
import SplitText from '@/components/SplitText';
import ContactCta from '@/components/landing/contact-cta';
import { SiteFooter } from '@/components/landing/site-footer';
import { MobileMenu } from '@/components/landing/mobile-menu';
import ProcessSection from '@/components/landing/process-section';
import { cn } from '@/lib/utils';
import { whatsappLink } from '@/lib/whatsapp';

const softwareServices: DetailedService[] = [
    {
        icon: SmartphoneIcon,
        title: 'Aplicaciones',
        description:
            'Apps y sistemas web hechos a la medida de cómo trabaja tu negocio: control de clientes, pedidos, inventario o lo que necesites.',
        message: 'Hola, me interesa desarrollar una aplicación.',
        includes: [
            'Pantallas diseñadas según cómo trabaja tu negocio',
            'Usuarios y permisos para tu equipo',
            'Reportes de clientes, pedidos o inventario',
            'Acceso desde computadora, tablet o celular',
            'Mejoras y nuevas funciones cuando las necesites',
        ],
        idealFor: [
            'Distribuidoras',
            'Talleres',
            'Despachos',
            'Negocios con sucursales',
        ],
    },
    {
        icon: BrowserIcon,
        title: 'Páginas web',
        description:
            'Tu negocio en internet con una página rápida, que se vea bien en el celular y que lleve a tus clientes directo a contactarte.',
        message: 'Hola, me interesa una página web para mi negocio.',
        includes: [
            'Diseño a la medida de tu marca',
            'Adaptada a celular, tablet y computadora',
            'Botón directo a WhatsApp y formulario de contacto',
            'Tu ubicación en Google Maps',
            'Dominio, hosting y correo configurados',
        ],
        idealFor: [
            'Negocios locales',
            'Profesionistas',
            'Restaurantes',
            'Servicios',
        ],
    },
    {
        icon: ReceiptIcon,
        title: 'Punto de venta',
        description:
            'Cobra, lleva tu inventario y consulta tus ventas del día desde un sistema configurado para tu tienda o restaurante.',
        message: 'Hola, me interesa un punto de venta.',
        includes: [
            'Cobro en efectivo, tarjeta y transferencia',
            'Inventario que se descuenta con cada venta',
            'Corte de caja y reporte de ventas del día',
            'Tickets e impresora configurados',
            'Capacitación para ti y tu equipo',
        ],
        idealFor: [
            'Tiendas',
            'Abarrotes',
            'Restaurantes y cafeterías',
            'Farmacias',
        ],
    },
    {
        icon: BagIcon,
        title: 'Tienda en línea',
        description:
            'Vende por internet con tu propio e-commerce: catálogo, carrito y pedidos, conectado con la forma en que ya vendes.',
        message: 'Hola, me interesa una tienda en línea.',
        includes: [
            'Catálogo con fotos, precios y existencias',
            'Carrito y pagos en línea',
            'Panel para administrar tus pedidos',
            'Envíos o recolección en tienda',
            'Conexión con tu punto de venta',
        ],
        idealFor: [
            'Tiendas',
            'Marcas propias',
            'Distribuidores',
            'Ventas por redes sociales',
        ],
    },
];

/**
 * Client logos, with a per-logo scale so their optical weight matches.
 *
 * @var array<int, array{file: string, name: string, scale: number}>
 */
const clientLogos = [
    { file: 'circle', name: 'ML', scale: 1.05 },
    { file: 'codelab', name: 'Astro', scale: 1.2 },
    { file: 'earth', name: 'PackMac', scale: 1.1 },
    { file: 'hexa', name: 'Reciclapak', scale: 1.15 },
    { file: 'lightai', name: 'Astro Biker', scale: 0.85 },
    { file: 'sepycom', name: 'Sepycom', scale: 1.25 },
    { file: 'setiyci', name: 'Setiyci', scale: 1.25 },
    { file: 'sisi', name: 'cliente (hexágono)', scale: 0.62 },
];

const clientLogoItems: LogoItem[] = clientLogos.map((logo) => ({
    title: logo.name,
    node: (
        <div className="group/logo flex h-24 w-40 items-center justify-center rounded-2xl border border-line bg-paper/70 transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-teal-500/40 hover:bg-white hover:shadow-[0_14px_28px_-18px_rgb(28_36_39/0.4)]">
            <img
                src={`/images/clientes/${logo.file}.webp`}
                alt={`Logo de ${logo.name}`}
                style={{ scale: logo.scale }}
                width={360}
                height={360}
                loading="lazy"
                className="size-16 object-contain mix-blend-multiply contrast-125 grayscale transition-[filter,opacity] duration-300 group-hover/logo:contrast-100 group-hover/logo:grayscale-0"
            />
        </div>
    ),
}));

const heroAudiences = [
    'negocio',
    'tienda',
    'restaurante',
    'consultorio',
    'empresa',
];

/** Structured data that lets search engines show the business correctly. */
const businessData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Mycleth',
    description:
        'Desarrollo de software, páginas web, puntos de venta y tiendas en línea, e instalación de cámaras, servidores y redes.',
    telephone: '+525525261379',
    areaServed: { '@type': 'City', name: 'Ciudad de México' },
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ciudad de México',
        addressCountry: 'MX',
    },
    knowsLanguage: 'es',
};

const navLinks = [
    { href: '#servicios', label: 'Servicios' },
    { href: '#infraestructura', label: 'Infraestructura' },
    { href: '#como-trabajamos', label: 'Cómo trabajamos' },
];

function WhatsappButton({
    id,
    children,
    message,
    className,
    size = 'large',
}: {
    children: ReactNode;
    id?: string;
    message?: string;
    className?: string;
    size?: 'small' | 'large';
}) {
    return (
        <a
            id={id}
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                'group inline-flex items-center justify-center gap-2.5 rounded-full bg-teal-600 font-semibold text-white shadow-[0_1px_2px_rgb(11_103_116/0.3),0_8px_20px_-8px_rgb(11_103_116/0.6)] transition-[background-color,box-shadow,transform] duration-300 ease-out-expo hover:bg-teal-700 hover:shadow-[0_1px_2px_rgb(11_103_116/0.3),0_12px_28px_-8px_rgb(11_103_116/0.7)] active:translate-y-px',
                size === 'large'
                    ? 'h-14 px-7 text-[17px]'
                    : 'h-11 px-5 text-[15px]',
                className,
            )}
        >
            <ChatIcon className={size === 'large' ? 'size-5' : 'size-[18px]'} />
            {children}
        </a>
    );
}

/**
 * Scroll reveal shared by every section: content rises and sharpens on the way
 * down and recedes the same way when it leaves through the bottom on the way up.
 */
function Reveal({
    effect = 'fade',
    blur = 0,
    distance = 28,
    duration = 700,
    ease = 'expo.out',
    threshold = 0.12,
    once = false,
    ...props
}: ComponentProps<typeof FadeContent>) {
    return (
        <FadeContent
            effect={effect}
            blur={blur}
            distance={distance}
            duration={duration}
            ease={ease}
            threshold={threshold}
            once={once}
            {...props}
        />
    );
}

const DotGrid = lazy(() => import('@/components/DotGrid'));

export default function Welcome() {
    const heroRef = useRef<HTMLElement>(null);
    const [isPastHero, setIsPastHero] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    const [areLogosPaused, setAreLogosPaused] = useState(false);
    const [hasDotField, setHasDotField] = useState(false);

    useEffect(() => {
        // The interactive dot field only reacts to a mouse, so touch devices skip it.
        const canHover = window.matchMedia(
            '(hover: hover) and (pointer: fine)',
        ).matches;

        if (!canHover) {
            return;
        }

        const schedule =
            window.requestIdleCallback ?? ((cb) => setTimeout(cb, 400));
        const handle = schedule(() => setHasDotField(true));

        return () => {
            if (window.cancelIdleCallback) {
                window.cancelIdleCallback(handle);
            }
        };
    }, []);

    useEffect(() => {
        const hero = heroRef.current;

        if (!hero) {
            return;
        }

        const observer = new IntersectionObserver(([entry]) => {
            setIsPastHero(!entry.isIntersecting);
        });
        observer.observe(hero);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setPrefersReducedMotion(query.matches);

        update();
        query.addEventListener('change', update);

        return () => query.removeEventListener('change', update);
    }, []);

    return (
        <>
            <Head title="Mycleth Servicio de Calidad">
                <meta
                    name="description"
                    head-key="description"
                    content="Mycleth desarrolla apps, páginas web, puntos de venta y tiendas en línea, e instala cámaras, servidores y redes en Ciudad de México. Más de 10 años de experiencia y trato directo."
                />
                <meta
                    property="og:title"
                    head-key="og:title"
                    content="Mycleth Servicio de Calidad"
                />
                <meta
                    property="og:description"
                    head-key="og:description"
                    content="Mycleth desarrolla apps, páginas web, puntos de venta y tiendas en línea, e instala cámaras, servidores y redes en Ciudad de México. Más de 10 años de experiencia y trato directo."
                />
                <script type="application/ld+json" head-key="ld-json">
                    {JSON.stringify(businessData)}
                </script>
            </Head>

            <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md">
                <nav
                    aria-label="Principal"
                    className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
                >
                    <a href="#inicio" className="shrink-0">
                        <img
                            src="/images/logo-cleth.webp"
                            alt="Mycleth"
                            width={600}
                            height={216}
                            className="h-9 w-auto"
                        />
                    </a>
                    <ul className="hidden items-center gap-8 text-[15px] font-medium whitespace-nowrap text-ink-soft lg:flex">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className="transition-colors hover:text-teal-700"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="flex items-center gap-2.5">
                        <WhatsappButton
                            size="small"
                            className="hidden sm:inline-flex"
                        >
                            Escríbenos por WhatsApp
                        </WhatsappButton>
                        <MobileMenu links={navLinks} />
                    </div>
                </nav>
            </header>

            <main id="inicio">
                <section
                    ref={heroRef}
                    className="relative isolate overflow-hidden"
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10"
                        style={{
                            backgroundImage:
                                'radial-gradient(circle, #d3dddf 2px, transparent 2.5px)',
                            backgroundSize: '26px 26px',
                            opacity: hasDotField ? 0 : 0.7,
                            transition: 'opacity 600ms',
                        }}
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10"
                    >
                        <Suspense fallback={null}>
                            {hasDotField && (
                                <DotGrid
                                    dotSize={4}
                                    gap={26}
                                    baseColor="#d3dddf"
                                    activeColor="#1597a8"
                                    proximity={170}
                                    strength={0.8}
                                    glow={0.45}
                                    swell={0.4}
                                    fade={0.55}
                                    clickShock={false}
                                />
                            )}
                        </Suspense>
                    </div>
                    <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12 lg:pt-16 lg:pb-24">
                        <div>
                            <h1
                                aria-label="Software, web e instalación para tu negocio. Directo con quien lo hace."
                                className="font-display text-[2.75rem] leading-[1.08] font-semibold tracking-[-0.02em] text-ink sm:text-6xl lg:text-[3.75rem] xl:text-[4rem]"
                            >
                                <span aria-hidden="true">
                                    <SplitText
                                        text="Software, web e instalación"
                                        tag="span"
                                        splitType="words"
                                        effect="blur"
                                        delay={35}
                                        duration={0.6}
                                        textAlign="left"
                                        trigger="load"
                                    />
                                    <span className="flex flex-wrap items-baseline gap-x-[0.25em] sm:flex-nowrap">
                                        <span>para tu</span>
                                        <RotatingText
                                            texts={heroAudiences}
                                            effect="slide"
                                            highlight
                                            highlightColor="#0f7f8f"
                                            rotationInterval={2600}
                                            staggerDuration={0.012}
                                            staggerFrom="first"
                                            splitBy="characters"
                                            mainClassName="inline-flex translate-y-[0.06em] align-baseline"
                                        />
                                    </span>
                                    <span className="mt-1 block text-teal-700">
                                        <SplitText
                                            text="Directo con quien lo hace."
                                            tag="span"
                                            splitType="words"
                                            effect="blur"
                                            delay={35}
                                            duration={0.6}
                                            textAlign="left"
                                            trigger="load"
                                        />
                                    </span>
                                </span>
                            </h1>
                            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">
                                Desarrollamos apps, páginas web, puntos de venta
                                y tiendas en línea, e instalamos cámaras,
                                servidores y redes. Más de 10 años en la Ciudad
                                de México.
                            </p>
                            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
                                <Magnet padding={60} magnetStrength={3}>
                                    <WhatsappButton id="hero-cta">
                                        Escríbenos por WhatsApp
                                    </WhatsappButton>
                                </Magnet>
                                <a
                                    href="#servicios"
                                    className="group inline-flex items-center gap-2 text-[17px] font-semibold text-teal-700 underline-offset-4 hover:underline"
                                >
                                    Ver servicios
                                    <ArrowRightIcon className="size-[18px] transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
                                </a>
                            </div>
                            <ul className="mt-10 flex flex-col gap-x-6 gap-y-2 text-[15px] font-medium text-ink-soft sm:flex-row sm:flex-wrap">
                                <li className="flex items-center gap-2">
                                    <span className="size-1.5 rounded-full bg-teal-500" />
                                    Más de 10 años de experiencia
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="size-1.5 rounded-full bg-teal-500" />
                                    Ciudad de México
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="size-1.5 rounded-full bg-teal-500" />
                                    Hablas directo con el equipo
                                </li>
                            </ul>
                        </div>
                        <HeroShowcase />
                    </div>
                </section>

                <section
                    aria-labelledby="clientes-title"
                    className="border-y border-line bg-white"
                >
                    <Reveal
                        stagger={120}
                        className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:gap-12"
                    >
                        <div className="shrink-0 lg:w-56">
                            <span
                                aria-hidden="true"
                                className="block h-1 w-10 rounded-full bg-teal-600"
                            />
                            <h2
                                id="clientes-title"
                                className="mt-4 font-display text-2xl leading-tight font-semibold text-ink"
                            >
                                Negocios destacados que confían en nosotros
                            </h2>
                        </div>
                        {prefersReducedMotion ? (
                            <ul
                                aria-label="Logos de clientes"
                                className="flex flex-1 flex-wrap items-center gap-4"
                            >
                                {clientLogoItems.map((logo) => (
                                    <li key={logo.title}>
                                        {'node' in logo ? logo.node : null}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="flex min-w-0 flex-1 items-center gap-4">
                                <LogoLoop
                                    className="min-w-0 flex-1"
                                    logos={clientLogoItems}
                                    speed={areLogosPaused ? 0 : 32}
                                    logoHeight={96}
                                    gap={20}
                                    pauseOnHover
                                    fadeOut
                                    fadeOutColor="#ffffff"
                                    draggable={false}
                                    intro={false}
                                    ariaLabel="Logos de clientes"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setAreLogosPaused((paused) => !paused)
                                    }
                                    aria-pressed={areLogosPaused}
                                    aria-label={
                                        areLogosPaused
                                            ? 'Reanudar logos'
                                            : 'Pausar logos'
                                    }
                                    className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-teal-600 hover:text-teal-700"
                                >
                                    <svg
                                        viewBox="0 0 16 16"
                                        aria-hidden="true"
                                        className="size-3.5 fill-current"
                                    >
                                        {areLogosPaused ? (
                                            <path d="M4.5 2.8v10.4L13 8z" />
                                        ) : (
                                            <path d="M4 3h2.6v10H4zm5.4 0H12v10H9.4z" />
                                        )}
                                    </svg>
                                </button>
                            </div>
                        )}
                    </Reveal>
                </section>

                <ServicesSection services={softwareServices} />

                <section
                    id="infraestructura"
                    aria-labelledby="infraestructura-title"
                    className="relative isolate overflow-hidden bg-night text-white"
                >
                    <InfrastructureBackdrop />
                    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
                        <Reveal
                            stagger={150}
                            className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-16"
                        >
                            <InfrastructureIntro
                                titleId="infraestructura-title"
                                cta={
                                    <Magnet
                                        padding={50}
                                        magnetStrength={4}
                                        style={{ display: 'block' }}
                                        innerClassName="w-full"
                                    >
                                        <WhatsappButton
                                            message="Hola, me interesa una instalación para mi negocio."
                                            className="w-full"
                                        >
                                            Cotizar una instalación
                                        </WhatsappButton>
                                    </Magnet>
                                }
                            />
                        </Reveal>
                        <Reveal
                            stagger={130}
                            distance={32}
                            duration={800}
                            className="mt-16 grid gap-4 lg:grid-cols-2"
                        >
                            <InfrastructureShowcase />
                        </Reveal>
                    </div>
                </section>

                <ProcessSection />

                <ContactCta />
            </main>

            <SiteFooter />

            <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Escríbenos por WhatsApp"
                tabIndex={isPastHero ? 0 : -1}
                aria-hidden={!isPastHero}
                className={cn(
                    'group fixed right-5 bottom-[4.75rem] z-50 flex size-14 items-center justify-center rounded-full bg-teal-600 text-white shadow-[0_10px_24px_-8px_rgb(11_103_116/0.65)] transition-[opacity,transform,background-color] duration-500 ease-out-expo hover:bg-teal-700 active:scale-95 sm:hidden',
                    isPastHero
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-4 opacity-0',
                )}
            >
                <span
                    aria-hidden="true"
                    className="absolute inset-0 animate-ripple rounded-full bg-teal-500"
                />
                <span
                    aria-hidden="true"
                    style={{ animationDelay: '1.6s' }}
                    className="absolute inset-0 animate-ripple rounded-full bg-cyan-400"
                />
                <ChatIcon className="relative size-7" />
            </a>
        </>
    );
}
