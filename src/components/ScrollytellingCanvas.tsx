"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

interface ScrollytellingCanvasProps {
    frameCount: number;
}

const ScrollytellingCanvas: React.FC<ScrollytellingCanvasProps> = ({ frameCount }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // We'll use the scroll progress of the entire page or a specific container
    // For the explode/reassemble effect, we need a long scroll area
    const { scrollYProgress } = useScroll();

    // Transform scroll progress (0-1) to frame index (0-239)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    // Preload images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            const frameNumber = i.toString().padStart(3, '0');
            img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setImagesLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [frameCount]);

    // Draw the current frame on the canvas
    useEffect(() => {
        const render = () => {
            const idx = Math.floor(frameIndex.get());
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext("2d");

            if (ctx && canvas && images[idx]) {
                const img = images[idx];

                // Clear canvas
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Calculate scaling to cover the canvas while maintaining aspect ratio
                const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                const x = (canvas.width / 2) - (img.width / 2) * scale;
                const y = (canvas.height / 2) - (img.height / 2) * scale;

                ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            }
        };

        // Listen to changes in frameIndex
        const unsubscribe = frameIndex.on("change", render);

        // Initial render
        if (imagesLoaded) render();

        return () => unsubscribe();
    }, [frameIndex, images, imagesLoaded]);

    // Handle resizing
    useEffect(() => {
        const handleResize = () => {
            const canvas = canvasRef.current;
            if (canvas) {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Initial call

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Expansion Effect: Subtle zoom during reveal
    const scale = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [1, 1.1, 1]);

    return (
        <motion.div
            style={{ scale }}
            className="fixed inset-0 w-full h-full -z-5"
        >
            {!imagesLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#050505] z-20">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-12 h-12 border-2 border-white/10 border-t-accent-blue rounded-full animate-spin mb-4" />
                        <p className="text-white/40 text-sm font-medium tracking-widest uppercase">Initializing Reveal</p>
                    </motion.div>
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="block w-full h-full object-cover"
            />
        </motion.div>
    );
};

export default ScrollytellingCanvas;
