import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ParallaxSectionProps {
    children?: React.ReactNode;
    className?: string;
    speed?: number; // 0.5 = half speed, 2 = double speed
    offset?: number;
}

export const ParallaxSection = ({
    children,
    className,
    speed = 0.5,
    offset = 0
}: ParallaxSectionProps) => {
    const [scrollY, setScrollY] = useState(0);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!ref.current) return;

            const rect = ref.current.getBoundingClientRect();
            const scrollPosition = window.pageYOffset;
            const windowHeight = window.innerHeight;

            // Calculate how much the element is in view/scrolled
            // For simple parallax, we just want to know global scroll or relative to viewport
            // Let's use relative to viewport center for a balanced effect
            const distanceFromCenter = rect.top - windowHeight / 2;

            setScrollY(distanceFromCenter * speed);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll(); // Initial calculation

        return () => window.removeEventListener("scroll", handleScroll);
    }, [speed]);

    return (
        <div
            ref={ref}
            className={cn("relative will-change-transform", className)}
            style={{ transform: `translateY(${scrollY + offset}px)` }}
        >
            {children}
        </div>
    );
};
