"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

interface ExpansionCardProps {
    title: string;
    description: string;
}

const ExpansionCard: React.FC<ExpansionCardProps> = ({ title, description }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="relative mb-4 group">
            <motion.div
                layout
                onClick={() => setExpanded(!expanded)}
                className={`cursor-pointer overflow-hidden rounded-2xl border border-white/10 transition-colors ${expanded ? "bg-white/10" : "bg-white/5 hover:bg-white/10"
                    }`}
            >
                <div className="p-4 flex items-center justify-between">
                    <h3 className="text-lg font-medium text-white/90">{title}</h3>
                    <motion.div
                        animate={{ rotate: expanded ? 45 : 0 }}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-accent-blue/20 text-accent-cyan"
                    >
                        <Plus size={18} />
                    </motion.div>
                </div>

                <AnimatePresence>
                    {expanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="px-4 pb-4"
                        >
                            <p className="text-sm text-white/60 leading-relaxed">
                                {description}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default ExpansionCard;
