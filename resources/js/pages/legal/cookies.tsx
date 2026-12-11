import type { LegalSection } from '@/components/landing/legal-page';
import { LegalPage } from '@/components/landing/legal-page';

const sections: LegalSection[] = [
    {
        heading: 'Qué son las cookies',
        paragraphs: [
            'Son pequeños archivos que un sitio guarda en tu navegador para recordar información, por ejemplo, para que la página funcione de forma segura o para medir cuántas personas la visitan.',
        ],
    },
    {
        heading: 'Qué cookies usa este sitio',
        paragraphs: [
            'Ninguna. Este sitio no guarda cookies en tu navegador: no tiene cuentas, formularios ni sesiones que las necesiten.',
        ],
    },
    {
        heading: 'Lo que no usamos',
        paragraphs: [
            'Tampoco usamos cookies de publicidad, de seguimiento entre sitios ni de analítica de terceros. Por eso no verás un aviso para aceptarlas.',
            'Si en el futuro agregamos herramientas de analítica o de publicidad, actualizaremos esta política y te pediremos tu consentimiento antes de activarlas.',
        ],
    },
    {
        heading: 'Servicios de terceros',
        paragraphs: [
            'Al tocar un botón de WhatsApp sales de este sitio hacia esa plataforma, que puede usar sus propias cookies. Su uso se rige por la política de WhatsApp.',
        ],
    },
    {
        heading: 'Cómo controlarlas',
        paragraphs: [
            'Aunque este sitio no las usa, puedes borrar o bloquear las cookies de cualquier sitio desde la configuración de tu navegador.',
        ],
    },
    {
        heading: 'Cambios a esta política',
        paragraphs: [
            'Si cambia el uso de cookies, publicaremos aquí la versión actualizada con su fecha.',
        ],
    },
];

export default function Cookies() {
    return (
        <LegalPage
            title="Política de cookies"
            description="Política de cookies de Mycleth: el sitio no usa cookies, ni técnicas, ni de publicidad ni de seguimiento."
            intro="Resumen corto: este sitio no usa cookies. No guarda nada en tu navegador y no te rastrea."
            updatedAt="11 de diciembre de 2026"
            sections={sections}
        />
    );
}
