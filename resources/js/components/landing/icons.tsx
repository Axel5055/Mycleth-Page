import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            {...props}
        >
            {children}
        </svg>
    );
}

/** Solid WhatsApp glyph: stays crisp at any size, unlike the thin outline icons. */
export function ChatIcon(props: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            {...props}
        >
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.42.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
            <path
                fillRule="evenodd"
                d="M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88ZM20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.23-6.16-3.48-8.41Z"
            />
        </svg>
    );
}

export function ArrowRightIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </Icon>
    );
}

export function SmartphoneIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <rect x="6" y="2" width="12" height="20" rx="2.5" />
            <path d="M11 18h2" />
        </Icon>
    );
}

export function BrowserIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
            <path d="M2.5 9h19" />
            <path d="M6 6.5h.01M8.5 6.5h.01" />
            <path d="M7 13h6M7 16h9" />
        </Icon>
    );
}

export function ReceiptIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M5 2.5v19l2-1.2 2 1.2 2-1.2 2 1.2 2-1.2 2 1.2 2-1.2v-19l-2 1.2-2-1.2-2 1.2-2-1.2-2 1.2-2-1.2-2 1.2Z" />
            <path d="M9 8h6M9 12h6M9 16h3.5" />
        </Icon>
    );
}

export function BagIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M6 2.5 3.5 6v13.5A2 2 0 0 0 5.5 21.5h13a2 2 0 0 0 2-2V6L18 2.5Z" />
            <path d="M3.5 6h17" />
            <path d="M16 10a4 4 0 0 1-8 0" />
        </Icon>
    );
}

export function MegaphoneIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="m3 11 17-5.5v13L3 14Z" />
            <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
        </Icon>
    );
}

export function CameraIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M3 5.5h12.5l3 3.5-3 3.5H3Z" />
            <circle cx="12" cy="9" r="1.5" />
            <path d="M7 12.5V17H3.5" />
            <path d="M3.5 14.5v5" />
            <path d="m18.5 9 2.5-1v4l-2.5-1" />
        </Icon>
    );
}

export function ServerIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <rect x="3" y="3" width="18" height="7.5" rx="2" />
            <rect x="3" y="13.5" width="18" height="7.5" rx="2" />
            <path d="M7 6.75h.01M7 17.25h.01M11 6.75h6M11 17.25h6" />
        </Icon>
    );
}

export function NetworkIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <rect x="9" y="2.5" width="6" height="5.5" rx="1.2" />
            <rect x="2.5" y="16" width="6" height="5.5" rx="1.2" />
            <rect x="15.5" y="16" width="6" height="5.5" rx="1.2" />
            <path d="M12 8v4M5.5 16v-2.5a1.5 1.5 0 0 1 1.5-1.5h10a1.5 1.5 0 0 1 1.5 1.5V16" />
        </Icon>
    );
}

export function StoreIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M3.5 9 5 4h14l1.5 5" />
            <path d="M3.5 9h17a2.8 2.8 0 0 1-5.6 0 2.8 2.8 0 0 1-5.8 0 2.8 2.8 0 0 1-5.6 0Z" />
            <path d="M5 11.5V20h14v-8.5" />
            <path d="M10 20v-4.5h4V20" />
        </Icon>
    );
}

export function SparkleIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="M12 3.5 13.9 9a1.5 1.5 0 0 0 1 1l5.6 2-5.6 2a1.5 1.5 0 0 0-1 1L12 20.5 10.1 15a1.5 1.5 0 0 0-1-1L3.5 12l5.6-2a1.5 1.5 0 0 0 1-1Z" />
        </Icon>
    );
}

export function TrendUpIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="m3.5 16.5 6-6 4 4 7-7" />
            <path d="M15 7.5h5.5V13" />
        </Icon>
    );
}

export function ChevronDownIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="m6 9 6 6 6-6" />
        </Icon>
    );
}

export function CheckIcon(props: IconProps) {
    return (
        <Icon {...props}>
            <path d="m4.5 12.5 5 5 10-11" />
        </Icon>
    );
}
