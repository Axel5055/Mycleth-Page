import type { JSX } from 'react';

type SplitTextProps = {
    text: string;
    className?: string;
    delay?: number;
    duration?: number;
    ease?: string | ((progress: number) => number);
    splitType?: 'chars' | 'words' | 'lines' | 'words, chars';
    from?: Record<string, unknown>;
    to?: Record<string, unknown>;
    threshold?: number;
    rootMargin?: string;
    textAlign?: 'left' | 'center' | 'right' | 'justify';
    tag?: keyof JSX.IntrinsicElements;
    staggerFrom?: 'start' | 'center' | 'end' | 'edges' | 'random' | number;
    mask?: boolean;
    effect?: 'rise' | 'fade' | 'blur' | 'flip' | 'pop' | 'skew' | 'wave';
    trigger?: 'view' | 'load' | 'hover' | 'click';
    loop?: boolean;
    loopDelay?: number;
    hoverEffect?: string;
    color?: string;
    accentColor?: string;
    onLetterAnimationComplete?: () => void;
};

declare function SplitText(props: SplitTextProps): JSX.Element;

export default SplitText;
