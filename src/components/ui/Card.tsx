import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { motion, type MotionProps } from 'framer-motion';

type CardProps = HTMLAttributes<HTMLDivElement> & MotionProps & {
    animate?: boolean;
};

export function Card({ className, children, animate = false, ...props }: CardProps) {
    const Component = animate ? motion.div : 'div';

    return (
        <Component
            className={cn(
                "bg-white/60 backdrop-blur-xl border border-white/40 rounded-2xl shadow-sm transition-all hover:shadow-md",
                className
            )}
            {...props as any}
        >
            {children}
        </Component>
    );
}
