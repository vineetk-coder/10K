"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface NarrativeSectionProps {
    children: ReactNode;
    range: [number, number]; // [start, end] as 0-1 values
    align?: "left" | "right" | "center";
    className?: string;
}

export function NarrativeSection({ children, range, align = "center", className }: NarrativeSectionProps) {
    const { scrollYProgress } = useScroll();

    // Opacity: fades in, stays, fades out
    const opacity = useTransform(
        scrollYProgress,
        [range[0], range[0] + 0.05, range[1] - 0.05, range[1]],
        [0, 1, 1, 0]
    );

    // Y offset for subtle slide
    const y = useTransform(
        scrollYProgress,
        [range[0], range[0] + 0.05, range[1] - 0.05, range[1]],
        [20, 0, 0, -20]
    );

    return (
        <motion.div
            style={{ opacity, y }}
            className={cn(
                "flex min-h-screen items-center px-6 md:px-24",
                align === "left" ? "justify-start text-left" :
                    align === "right" ? "justify-end text-right" :
                        "justify-center text-center",
                className
            )}
        >
            <div className="max-w-xl">
                {children}
            </div>
        </motion.div>
    );
}
