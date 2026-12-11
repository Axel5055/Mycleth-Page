import type { LegalSection } from '@/components/landing/legal-page';
import { LegalPage } from '@/components/landing/legal-page';

const sections: LegalSection[] = [
    {
        heading: 'Aceptación',
        paragraphs: [
            'Al usar este sitio aceptas estos términos. Si no estás de acuerdo con ellos, te pedimos que no lo utilices.',
        ],
    },
    {
        heading: 'Qué es este sitio',
        paragraphs: [
            'Es la página informativa de Mycleth. Presenta nuestros servicios de desarrollo de software, páginas web, puntos de venta, tiendas en línea, marketing digital e instalación de cámaras, servidores y redes en la Ciudad de México, y es un medio para contactarnos.',
        ],
    },
    {
        heading: 'Cotizaciones y contratación',
        paragraphs: [
            'La información del sitio es de carácter general y no constituye una oferta vinculante. Los alcances, precios, tiempos y condiciones de cada servicio se acuerdan por escrito, normalmente por el mismo chat, antes de comenzar el trabajo.',
            'Los ejemplos que aparecen en el sitio (como pantallas, conversaciones o cifras de muestra) son ilustrativos.',
        ],
    },
    {
        heading: 'Uso adecuado',
        items: [
            'No debes usar el sitio para actividades ilícitas ni para dañar su funcionamiento.',
            'No debes intentar acceder a áreas o sistemas que no sean públicos.',
            'Debes proporcionar información veraz cuando nos contactes.',
        ],
    },
    {
        heading: 'Propiedad intelectual',
        paragraphs: [
            'Los textos, diseños, logotipos, imágenes y demás contenidos del sitio pertenecen a Mycleth o a sus titulares y están protegidos por la ley. Los nombres y logotipos de clientes que aparecen son de sus respectivos propietarios. No puedes copiarlos ni reutilizarlos sin autorización por escrito.',
        ],
    },
    {
        heading: 'Enlaces y servicios de terceros',
        paragraphs: [
            'El sitio enlaza a WhatsApp. Esa plataforma pertenece a un tercero y se rige por sus propios términos y políticas, sobre los que Mycleth no tiene control.',
        ],
    },
    {
        heading: 'Limitación de responsabilidad',
        paragraphs: [
            'Procuramos que la información sea correcta y esté actualizada, pero no garantizamos que el sitio esté libre de errores o disponible sin interrupciones. Mycleth no será responsable por daños derivados del uso del sitio, salvo en los casos que la ley no permita excluir.',
        ],
    },
    {
        heading: 'Privacidad y cookies',
        paragraphs: [
            'El tratamiento de tus datos se describe en el aviso de privacidad y el uso de cookies, en la política de cookies. Ambos forman parte de estos términos.',
        ],
    },
    {
        heading: 'Cambios, ley aplicable y jurisdicción',
        paragraphs: [
            'Podemos modificar estos términos en cualquier momento; la versión vigente será la publicada aquí. Se rigen por las leyes de los Estados Unidos Mexicanos y, para cualquier controversia, las partes se someten a los tribunales competentes de la Ciudad de México.',
        ],
    },
];

export default function Terms() {
    return (
        <LegalPage
            title="Términos y condiciones"
            description="Términos y condiciones de uso del sitio de Mycleth: alcance de la información, cotizaciones, propiedad intelectual y responsabilidad."
            intro="Estas son las reglas básicas para usar nuestro sitio y para entender cómo funcionan las cotizaciones y los servicios que ofrecemos."
            updatedAt="11 de diciembre de 2026"
            sections={sections}
        />
    );
}
