import type { ComponentType, CSSProperties, ReactNode, SVGProps } from 'react';
import {
    ArrowRightIcon,
    CameraIcon,
    NetworkIcon,
    ServerIcon,
    StoreIcon,
} from '@/components/landing/icons';
import SpotlightCard from '@/components/SpotlightCard';
import { cn } from '@/lib/utils';
import { whatsappLink } from '@/lib/whatsapp';

const cardSurface = {
    '--spotlight-card-surface': '#252f33',
    '--spotlight-card-border': '#36444a',
    '--spotlight-card-shadow': 'none',
} as CSSProperties;

function EquipmentCard({
    icon: Icon,
    title,
    description,
    message,
    visual,
    className,
}: {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    title: string;
    description: string;
    message: string;
    visual: ReactNode;
    className?: string;
}) {
    return (
        <SpotlightCard
            theme="dark"
            spotlightColor="#3ec3d8"
            intensity={0.28}
            borderGlow={0.5}
            spotlightSize={360}
            style={cardSurface}
            className={cn(
                'group/equip flex flex-col !p-0 transition-transform duration-500 ease-out-expo hover:-translate-y-1',
                className,
            )}
        >
            <div className="relative flex-1 overflow-hidden border-b border-night-line bg-night/60">
                {visual}
            </div>
            <div className="flex items-start gap-4 p-6 sm:p-7">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/20 transition-colors duration-300 group-hover/equip:bg-cyan-400 group-hover/equip:text-night">
                    <Icon className="size-[22px]" />
                </span>
                <div className="min-w-0 flex-1">
                    <h3 className="font-display text-2xl font-semibold text-white">
                        {title}
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-night-muted">
                        {description}
                    </p>
                    <a
                        href={whatsappLink(message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-cyan-300 underline-offset-4 hover:underline"
                    >
                        Cotizar
                        <span className="sr-only">{title.toLowerCase()}</span>
                        <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover/equip:translate-x-0.5" />
                    </a>
                </div>
            </div>
        </SpotlightCard>
    );
}

const cameraFeeds = ['Entrada', 'Caja', 'Bodega', 'Estacionamiento'];

function CameraVisual() {
    return (
        <div
            aria-hidden="true"
            className="grid h-full min-h-56 grid-cols-2 gap-2 p-4 sm:p-5"
        >
            {cameraFeeds.map((feed, index) => (
                <div
                    key={feed}
                    className="relative overflow-hidden rounded-lg border border-night-line bg-gradient-to-b from-night-raised to-night"
                >
                    <div className="absolute inset-0 bg-[linear-gradient(rgb(62_195_216/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(62_195_216/0.06)_1px,transparent_1px)] bg-[size:18px_18px]" />
                    <div className="absolute inset-x-[18%] bottom-0 h-[38%] rounded-t-[40%] bg-night-line/60" />
                    <div
                        className="absolute inset-x-0 top-0 h-1/4 animate-scan bg-gradient-to-b from-transparent via-cyan-300/15 to-transparent"
                        style={{ animationDelay: `${index * -0.8}s` }}
                    />
                    <span className="absolute top-2 left-2.5 font-mono text-[10px] tracking-wide text-night-muted">
                        CAM {String(index + 1).padStart(2, '0')}
                        <span className="hidden sm:inline"> · {feed}</span>
                    </span>
                    <span className="absolute top-2 right-2.5 flex items-center gap-1 font-mono text-[10px] font-semibold text-red-400">
                        <span
                            className="size-1.5 animate-rec rounded-full bg-red-500"
                            style={{ animationDelay: `${index * 0.2}s` }}
                        />
                        REC
                    </span>
                </div>
            ))}
        </div>
    );
}

const serverUnits = [
    { name: 'SRV-01', speed: '1.1s', meterFrom: 0.35, meterTo: 0.8 },
    { name: 'SRV-02', speed: '1.7s', meterFrom: 0.55, meterTo: 0.9 },
    { name: 'NAS-01', speed: '2.3s', meterFrom: 0.25, meterTo: 0.6 },
];

function ServerVisual() {
    return (
        <div
            aria-hidden="true"
            className="flex h-full min-h-44 flex-col justify-center gap-2.5 p-5"
        >
            {serverUnits.map((unit, index) => (
                <div
                    key={unit.name}
                    className="flex items-center gap-3 rounded-lg border border-night-line bg-night-raised px-3 py-2.5"
                >
                    <span className="flex gap-1">
                        <span
                            className="size-1.5 animate-led rounded-full bg-cyan-400"
                            style={
                                { '--led-speed': unit.speed } as CSSProperties
                            }
                        />
                        <span
                            className="size-1.5 animate-led rounded-full bg-emerald-400"
                            style={
                                {
                                    '--led-speed': unit.speed,
                                    animationDelay: `${index * 0.35}s`,
                                } as CSSProperties
                            }
                        />
                    </span>
                    <span className="font-mono text-[11px] text-night-muted">
                        {unit.name}
                    </span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-night">
                        <span
                            className="block h-full w-full animate-meter rounded-full bg-gradient-to-r from-teal-500 to-cyan-300"
                            style={
                                {
                                    '--meter-from': unit.meterFrom,
                                    '--meter-to': unit.meterTo,
                                    '--meter-speed': `${3 + index}s`,
                                } as CSSProperties
                            }
                        />
                    </span>
                    <span className="flex gap-0.5">
                        {[0, 1, 2, 3].map((vent) => (
                            <span
                                key={vent}
                                className="h-3 w-px bg-night-line"
                            />
                        ))}
                    </span>
                </div>
            ))}
        </div>
    );
}

const networkDevices = [
    { label: 'Caja', x: 40, y: 34 },
    { label: 'PC', x: 40, y: 146 },
    { label: 'Cámara', x: 280, y: 34 },
    { label: 'Wi‑Fi', x: 280, y: 146 },
    { label: 'Impresora', x: 160, y: 168 },
];

function NetworkVisual() {
    return (
        <div
            aria-hidden="true"
            className="flex h-full min-h-44 items-center justify-center p-4"
        >
            <svg viewBox="0 0 320 190" className="h-full max-h-52 w-full">
                {networkDevices.map((device) => (
                    <g key={device.label}>
                        <line
                            x1="160"
                            y1="90"
                            x2={device.x}
                            y2={device.y}
                            stroke="#36444a"
                            strokeWidth="2"
                        />
                        <line
                            x1="160"
                            y1="90"
                            x2={device.x}
                            y2={device.y}
                            stroke="#3ec3d8"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeDasharray="2 12"
                            className="animate-dash-flow"
                        />
                    </g>
                ))}
                {networkDevices.map((device) => (
                    <g key={`${device.label}-node`}>
                        <circle
                            cx={device.x}
                            cy={device.y}
                            r="13"
                            fill="#252f33"
                            stroke="#3ec3d8"
                            strokeOpacity="0.5"
                            strokeWidth="1.5"
                        />
                        <circle
                            cx={device.x}
                            cy={device.y}
                            r="3.5"
                            fill="#6fd3e6"
                        />
                        <text
                            x={device.x}
                            y={device.y < 90 ? device.y - 20 : device.y + 28}
                            textAnchor="middle"
                            className="fill-night-muted font-mono text-[10px]"
                        >
                            {device.label}
                        </text>
                    </g>
                ))}
                <rect
                    x="136"
                    y="74"
                    width="48"
                    height="32"
                    rx="8"
                    fill="#1c2427"
                    stroke="#3ec3d8"
                    strokeWidth="1.5"
                />
                {[146, 156, 166, 176].map((x, index) => (
                    <circle
                        key={x}
                        cx={x - 2}
                        cy="90"
                        r="2.5"
                        fill="#3ec3d8"
                        className="animate-led"
                        style={
                            {
                                '--led-speed': `${0.9 + index * 0.3}s`,
                            } as CSSProperties
                        }
                    />
                ))}
            </svg>
        </div>
    );
}

const hubStatus = ['Cámaras en línea', 'Servidor activo', 'Red conectada'];

function BusinessHub() {
    return (
        <div className="relative overflow-hidden rounded-3xl border border-cyan-400/30 bg-gradient-to-r from-teal-700/40 via-night-raised to-night-raised p-6 sm:p-8 lg:col-span-2">
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-sheen bg-gradient-to-r from-transparent via-cyan-300/10 to-transparent"
            />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-5">
                    <span className="relative flex size-14 shrink-0 items-center justify-center">
                        <span className="absolute inset-0 animate-pulse-dot rounded-full bg-cyan-400/40" />
                        <span className="relative flex size-14 items-center justify-center rounded-full bg-cyan-400 text-night">
                            <StoreIcon className="size-6" />
                        </span>
                    </span>
                    <div>
                        <h3 className="font-display text-2xl font-semibold text-cyan-300">
                            Tu negocio
                        </h3>
                        <p className="mt-1 max-w-md leading-relaxed text-night-muted">
                            Tus cajas, cámaras y computadoras trabajando juntas,
                            con el mismo equipo que hizo tu sistema.
                        </p>
                    </div>
                </div>
                <ul className="flex flex-wrap gap-2">
                    {hubStatus.map((status, index) => (
                        <li
                            key={status}
                            className="flex items-center gap-2 rounded-full border border-night-line bg-night/70 px-3.5 py-1.5 text-sm text-white"
                        >
                            <span
                                className="size-2 animate-led rounded-full bg-emerald-400"
                                style={
                                    {
                                        '--led-speed': '2.4s',
                                        animationDelay: `${index * 0.4}s`,
                                    } as CSSProperties
                                }
                            />
                            {status}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

/**
 * Bento of the three installation services, each with a small live visual of
 * the equipment, closed by the business they all connect to.
 */
export function InfrastructureShowcase() {
    return (
        <>
            <EquipmentCard
                icon={CameraIcon}
                title="Cámaras de seguridad"
                description="Instalamos tus cámaras y las dejamos listas para que veas tu negocio desde el celular."
                message="Hola, me interesa instalar cámaras de seguridad."
                visual={<CameraVisual />}
                className="lg:row-span-2"
            />
            <EquipmentCard
                icon={ServerIcon}
                title="Servidores"
                description="Configuramos e instalamos tu servidor para que tu información y tus sistemas trabajen en un solo lugar."
                message="Hola, me interesa configurar un servidor."
                visual={<ServerVisual />}
            />
            <EquipmentCard
                icon={NetworkIcon}
                title="Redes y nodos"
                description="Cableado, nodos y red para que todas tus computadoras, cajas y equipos estén conectados."
                message="Hola, me interesa la instalación de red y nodos."
                visual={<NetworkVisual />}
            />
            <BusinessHub />
        </>
    );
}
