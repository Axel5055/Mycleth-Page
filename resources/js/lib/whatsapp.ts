/**
 * Mycleth's WhatsApp number in international format, without symbols.
 */
export const whatsappNumber = '5215525261379';

/**
 * The number as visitors in Mexico City read it.
 */
export const whatsappDisplayNumber = '55 2526 1379';

/**
 * Build a wa.me link that opens a chat with a pre-filled message.
 */
export function whatsappLink(
    message = 'Hola, me interesa una cotización para mi negocio.',
): string {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
