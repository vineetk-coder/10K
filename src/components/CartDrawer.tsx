"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, ArrowRight } from "lucide-react";

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    itemCount: number;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, itemCount }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md glass z-[101] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <ShoppingBag className="text-accent-cyan" size={24} />
                                <h2 className="text-xl font-bold tracking-tight">Your Cart</h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/40 hover:text-white"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-grow overflow-y-auto p-6">
                            {itemCount > 0 ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-6"
                                >
                                    <div className="flex items-center space-x-6 p-4 rounded-2xl bg-white/5 border border-white/10 group">
                                        <div className="w-20 h-20 bg-[#050505] rounded-xl overflow-hidden flex items-center justify-center border border-white/5">
                                            <img
                                                src="/frames/ezgif-frame-001.jpg"
                                                alt="Sony WH-1000XM6"
                                                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="flex-grow">
                                            <h3 className="font-semibold text-white/90">Sony WH-1000XM6</h3>
                                            <p className="text-sm text-white/40">Matte Black | Qty: {itemCount}</p>
                                            <p className="text-accent-cyan font-bold mt-1">$399.99</p>
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-white/5">
                                        <div className="flex justify-between text-white/60 mb-2">
                                            <span>Subtotal</span>
                                            <span>${(itemCount * 399.99).toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-white/60 mb-4">
                                            <span>Shipping</span>
                                            <span className="text-accent-cyan uppercase text-[10px] tracking-widest font-bold pt-1">Complimentary</span>
                                        </div>
                                        <div className="flex justify-between text-lg font-bold text-white pt-4 border-t border-white/5">
                                            <span>Total</span>
                                            <span>${(itemCount * 399.99).toFixed(2)}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <ShoppingBag size={48} className="text-white/10" />
                                    <div>
                                        <p className="text-white/90 font-medium">Your cart is empty</p>
                                        <p className="text-sm text-white/40 mt-1">Start your journey with WH-1000XM6</p>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="accent-border-gradient px-8 py-3 rounded-full text-sm font-medium"
                                    >
                                        Continue Browsing
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {itemCount > 0 && (
                            <div className="p-6 border-t border-white/5">
                                <button className="w-full btn-primary py-4 flex items-center justify-center space-x-3 group">
                                    <span className="font-bold">Checkout</span>
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <p className="text-[10px] text-center text-white/30 uppercase tracking-[0.2em] mt-4">
                                    Secure Encrypted Transaction
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
