import type { LegalSection } from '@/components/landing/legal-page';
import { LegalPage } from '@/components/landing/legal-page';
import { whatsappDisplayNumber } from '@/lib/whatsapp';

const sections: LegalSection[] = [
    {
        heading: 'Quién es el responsable',
        paragraphs: [
            'Mycleth, con atención en la Ciudad de México, es responsable del tratamiento de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.',
            `Puedes contactarnos por WhatsApp al ${whatsappDisplayNumber}.`,
        ],
    },
    {
        heading: 'Qué datos recabamos',
        paragraphs: [
            'Este sitio no tiene formularios ni cuentas de usuario. Los datos llegan solo cuando tú nos escribes por WhatsApp:',
        ],
        items: [
            'Tu nombre o el nombre con el que aparece tu perfil.',
            'Tu número de teléfono.',
            'El contenido de tus mensajes y los archivos que decidas compartir.',
            'Datos de tu negocio que nos proporciones para cotizar un servicio.',
        ],
    },
    {
        heading: 'Para qué usamos tus datos',
        items: [
            'Responder tus mensajes y atender tus solicitudes.',
            'Elaborar cotizaciones y propuestas de software, páginas web, instalaciones y marketing.',
            'Dar seguimiento al servicio contratado y a su soporte.',
            'Cumplir obligaciones legales, fiscales y contractuales.',
        ],
        paragraphs: [
            'No usamos tus datos para elaborar perfiles ni para enviarte publicidad de terceros.',
        ],
    },
    {
        heading: 'Con quién los compartimos',
        paragraphs: [
            'No vendemos ni cedemos tus datos personales. Solo los compartimos cuando una autoridad competente lo exige, o con proveedores que nos ayudan a prestarte el servicio (por ejemplo, plataformas de facturación o de alojamiento), y únicamente en lo necesario.',
            'La conversación se realiza en WhatsApp, un servicio de un tercero que trata los datos conforme a sus propias políticas.',
        ],
    },
    {
        heading: 'Tus derechos ARCO',
        paragraphs: [
            'Tienes derecho a Acceder a tus datos, Rectificarlos si son inexactos, Cancelarlos cuando consideres que no se necesitan, y Oponerte a su uso para fines específicos.',
            'Para ejercerlos, escríbenos por WhatsApp indicando tu nombre, el número desde el que nos contactaste y qué derecho quieres ejercer. Te responderemos en un plazo máximo de 20 días hábiles.',
        ],
    },
    {
        heading: 'Cómo retirar tu consentimiento',
        paragraphs: [
            'Puedes pedirnos en cualquier momento que dejemos de usar tus datos o que los eliminemos, salvo los que debamos conservar por obligación legal. Hazlo por el mismo medio de contacto.',
        ],
    },
    {
        heading: 'Cuánto tiempo los conservamos',
        paragraphs: [
            'Conservamos tus datos mientras mantengamos una relación contigo y, después, durante los plazos que exijan las leyes aplicables. Pasado ese tiempo, los eliminamos de forma segura.',
        ],
    },
    {
        heading: 'Seguridad',
        paragraphs: [
            'Aplicamos medidas razonables para proteger tus datos contra pérdida, uso o acceso no autorizado. Ningún medio de comunicación es completamente seguro, por lo que te recomendamos no enviar contraseñas ni datos bancarios por chat.',
        ],
    },
    {
        heading: 'Cambios a este aviso',
        paragraphs: [
            'Podemos actualizar este aviso por cambios legales o de nuestros servicios. Siempre publicaremos la versión vigente en esta página, con su fecha de actualización.',
        ],
    },
];

export default function Privacy() {
    return (
        <LegalPage
            title="Aviso de privacidad"
            description="Aviso de privacidad de Mycleth: qué datos personales recabamos, para qué los usamos y cómo ejercer tus derechos ARCO."
            intro="Tu información es tuya. Aquí te explicamos, en pocas palabras, qué datos recibimos cuando nos escribes, para qué los usamos y cómo puedes controlarlos."
            updatedAt="11 de diciembre de 2026"
            sections={sections}
        />
    );
}
