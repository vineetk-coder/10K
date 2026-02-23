"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface SectionOverlayProps {
    children: React.ReactNode;
    scrollRange: [number, number]; // [start, end] where 0-1 represents the scroll progress
    align?: "left" | "right" | "center";
}

const SectionOverlay: React.FC<SectionOverlayProps> = ({
    children,
    scrollRange,
    align = "center"
}) => {
    const { scrollYProgress } = useScroll();

    // Opacity: fade in at start, fade out at end
    // We'll use a small buffer for the transitions
    const start = scrollRange[0];
    const end = scrollRange[1];
    const buffer = 0.05;

    const opacity = useTransform(
        scrollYProgress,
        [start, start + buffer, end - buffer, end],
        [0, 1, 1, 0]
    );

    const scale = useTransform(
        scrollYProgress,
        [start, start + buffer, end - buffer, end],
        [0.9, 1, 1, 0.9]
    );

    const blur = useTransform(
        scrollYProgress,
        [start, start + buffer, end - buffer, end],
        ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]
    );

    const y = useTransform(
        scrollYProgress,
        [start, start + buffer, end - buffer, end],
        [50, 0, 0, -50]
    );

    const alignmentClasses = {
        left: "items-start text-left pl-10 md:pl-24",
        right: "items-end text-right pr-10 md:pr-24",
        center: "items-center text-center",
    };

    return (
        <motion.div
            style={{ opacity, y, scale, filter: blur }}
            className={`fixed inset-0 flex flex-col justify-center pointer-events-none z-10 ${alignmentClasses[align]}`}
        >
            <div className="max-w-xl pointer-events-auto">
                {children}
            </div>
        </motion.div>
    );
};

export default SectionOverlay;
