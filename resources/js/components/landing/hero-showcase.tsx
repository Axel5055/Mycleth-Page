import { CheckIcon } from '@/components/landing/icons';
import { cn } from '@/lib/utils';

type ChatMessage = {
    from: 'client' | 'team';
    text: string;
    time: string;
};

/**
 * Illustrative conversation; it is labeled as an example on the page.
 */
const conversation: ChatMessage[] = [
    {
        from: 'client',
        text: 'Hola, tengo una tienda y quiero un punto de venta que lleve mi inventario.',
        time: '10:02',
    },
    {
        from: 'team',
        text: '¡Hola! Claro. ¿Cuántas cajas manejas? ¿Te gustaría vender también por internet?',
        time: '10:04',
    },
    {
        from: 'client',
        text: 'Una caja. Y sí, me gustaría vender en línea.',
        time: '10:05',
    },
    {
        from: 'team',
        text: 'Perfecto: punto de venta con inventario y tu tienda en línea conectada. ¿Te llamo para platicarlo?',
        time: '10:06',
    },
];

/**
 * Illustrative point-of-sale ticket shown behind the chat.
 */
const ticketLines = [
    { item: 'Café molido 500 g', quantity: 2, price: '178.00' },
    { item: 'Leche entera 1 L', quantity: 3, price: '87.00' },
    { item: 'Pan de caja', quantity: 1, price: '52.50' },
    { item: 'Huevo 18 pzas', quantity: 1, price: '69.90' },
];

const firstBubbleDelayMs = 700;
const bubbleStepMs = 550;

export function HeroShowcase() {
    return (
        <figure className="relative mx-auto w-full max-w-[34rem] lg:mx-0">
            <div
                aria-hidden="true"
                className="absolute top-0 left-0 hidden w-[74%] animate-hero-ticket rounded-2xl border border-line bg-white shadow-card sm:block"
            >
                <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                    <div className="flex items-center gap-2">
                        <span className="size-2.5 rounded-full bg-teal-500" />
                        <span className="font-display text-[15px] font-semibold tracking-wide text-ink">
                            Punto de venta
                        </span>
                    </div>
                    <span className="text-xs font-medium text-muted">
                        Caja 1 · Ejemplo
                    </span>
                </div>
                <div className="flex items-end justify-between gap-4 border-b border-line bg-paper-deep px-5 py-4">
                    <div>
                        <span className="block text-xs font-medium text-muted">
                            Total de ejemplo
                        </span>
                        <span className="font-display text-3xl font-semibold text-ink tabular-nums">
                            $387.40
                        </span>
                    </div>
                    <span className="rounded-lg bg-teal-600 px-3.5 py-2 text-sm font-semibold text-white">
                        Cobrar
                    </span>
                </div>
                <ul className="divide-y divide-line px-5 text-sm">
                    {ticketLines.map((line) => (
                        <li
                            key={line.item}
                            className="flex items-baseline justify-between gap-4 py-2.5"
                        >
                            <span className="text-ink-soft">
                                <span className="mr-2 text-muted tabular-nums">
                                    {line.quantity}×
                                </span>
                                {line.item}
                            </span>
                            <span className="font-medium text-ink tabular-nums">
                                ${line.price}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="relative z-10 w-full animate-hero-chat overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-float sm:mt-[13.5rem] sm:ml-auto sm:w-[68%]">
                <div className="flex items-center gap-3 bg-teal-700 px-4 py-3 text-white">
                    <img
                        src="/images/logo-cleth.webp"
                        alt=""
                        className="h-9 w-9 rounded-full bg-white object-cover object-left p-1"
                    />
                    <div className="leading-tight">
                        <p className="text-[15px] font-semibold">Mycleth</p>
                        <p className="text-xs text-teal-100">en línea</p>
                    </div>
                </div>
                <ol className="flex flex-col gap-2.5 bg-[#eef3f1] px-3.5 py-4 text-[14px] leading-snug sm:px-4">
                    {conversation.map((message, index) => (
                        <li
                            key={message.time}
                            style={{
                                animationDelay: `${firstBubbleDelayMs + index * bubbleStepMs}ms`,
                            }}
                            className={cn(
                                'max-w-[85%] animate-bubble rounded-2xl px-3.5 py-2 shadow-[0_1px_1px_rgb(38_48_51/0.08)]',
                                message.from === 'client'
                                    ? 'self-end rounded-br-md bg-[#d7f5df] text-ink'
                                    : 'self-start rounded-bl-md bg-white text-ink',
                            )}
                        >
                            <span className="sr-only">
                                {message.from === 'client'
                                    ? 'Cliente: '
                                    : 'Mycleth: '}
                            </span>
                            {message.text}
                            <span className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-muted tabular-nums">
                                {message.time}
                                {message.from === 'client' && (
                                    <CheckIcon className="size-3.5 text-teal-500" />
                                )}
                            </span>
                        </li>
                    ))}
                </ol>
            </div>
            <figcaption className="mt-3 text-xs text-muted sm:pl-1">
                Conversación y ticket de ejemplo.
            </figcaption>
        </figure>
    );
}
