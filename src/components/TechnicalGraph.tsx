"use client";

import React from "react";
import { motion } from "framer-motion";

interface TechnicalGraphProps {
    type: "noise-cancelling" | "frequency-response";
}

const TechnicalGraph: React.FC<TechnicalGraphProps> = ({ type }) => {
    const isNC = type === "noise-cancelling";

    // Path data for the curves
    const baselinePath = "M 0 50 Q 50 10, 100 50 T 200 50 T 300 50 T 400 50";
    const enhancedPath = isNC
        ? "M 0 50 Q 50 45, 100 50 T 200 50 T 300 50 T 400 50" // Flatter curve for NC
        : "M 0 80 Q 50 20, 100 60 T 200 30 T 300 70 T 400 40"; // Dynamic response curve

    return (
        <div className="relative w-full aspect-video bg-white/5 rounded-3xl border border-white/10 overflow-hidden p-8 flex flex-col justify-between group">
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="relative z-10">
                <h4 className="text-sm font-semibold text-accent-cyan uppercase tracking-widest mb-2">
                    {isNC ? "Ambient Analysis" : "Acoustic Fidelity"}
                </h4>
                <h3 className="text-2xl font-bold text-white/90">
                    {isNC ? "Noise Suppression Level" : "Frequency Response Range"}
                </h3>
            </div>

            <div className="relative flex-grow flex items-center justify-center mt-4">
                <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible">
                    {/* Baseline Curve */}
                    <motion.path
                        d={baselinePath}
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                    />

                    {/* Active Curve */}
                    <motion.path
                        d={enhancedPath}
                        fill="none"
                        stroke={isNC ? "#00D6FF" : "#0050FF"}
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
                    />

                    {/* Glow Effect */}
                    <motion.path
                        d={enhancedPath}
                        fill="none"
                        stroke={isNC ? "#00D6FF" : "#0050FF"}
                        strokeWidth="8"
                        strokeLinecap="round"
                        className="blur-xl opacity-20"
                        animate={{ opacity: [0.1, 0.3, 0.1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    />
                </svg>

                {/* Labels */}
                <div className="absolute top-0 right-0 flex space-x-4 text-[10px] font-medium tracking-tighter uppercase text-white/40">
                    <div className="flex items-center">
                        <span className="w-2 h-2 rounded-full bg-white/20 mr-2" /> Original
                    </div>
                    <div className="flex items-center">
                        <span className={`w-2 h-2 rounded-full ${isNC ? 'bg-accent-cyan' : 'bg-accent-blue'} mr-2`} />
                        {isNC ? "Optimized" : "Hi-Res"}
                    </div>
                </div>
            </div>

            <div className="relative z-10 flex justify-between items-end border-t border-white/5 pt-4">
                <p className="text-xs text-white/40 max-w-[200px]">
                    {isNC
                        ? "Real-time compensation analyzing 700,000 samples per second."
                        : "Precision matched drivers delivering 4Hz to 40kHz coverage."}
                </p>
                <div className="text-right">
                    <span className="text-2xl font-bold text-white/90">
                        {isNC ? "-42dB" : "99.9%"}
                    </span>
                    <span className="block text-[10px] uppercase text-white/40 tracking-widest">
                        {isNC ? "Cancellation Power" : "Accuracy Rating"}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default TechnicalGraph;
