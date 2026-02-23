"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import ScrollytellingCanvas from "@/components/ScrollytellingCanvas";
import SectionOverlay from "@/components/SectionOverlay";
import ExpansionCard from "@/components/ExpansionCard";
import TechnicalGraph from "@/components/TechnicalGraph";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = () => {
    setCartCount(prev => prev + 1);
    setIsCartOpen(true);
  };

  return (
    <main className="relative text-white overflow-x-hidden">
      <Navbar cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        itemCount={cartCount}
      />

      {/* The background radial glow for hero - placed behind canvas */}
      <div className="fixed inset-0 bg-radial-gradient opacity-40 -z-10" />

      {/* The Sticky Scrollytelling Background */}
      <ScrollytellingCanvas frameCount={240} />

      {/* Narrative Scroll Container */}
      <div className="relative z-10 w-full">
        {/* Total scroll height to drive the animation */}
        <div className="h-[800vh] w-full relative">

          {/* HERO / INTRO (0–15% scroll) */}
          <SectionOverlay scrollRange={[0, 0.15]} align="center">
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-4 text-gradient-premium drop-shadow-2xl">
              Sony WH-1000XM6
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 font-medium mb-4 tracking-tight">
              Silence, perfected.
            </p>
            <p className="text-lg text-white/60 max-w-lg mx-auto leading-relaxed">
              Flagship wireless noise cancelling, re‑engineered for a world that never stops.
            </p>
          </SectionOverlay>

          {/* ENGINEERING REVEAL (15–40% scroll) */}
          <SectionOverlay scrollRange={[0.15, 0.4]} align="left">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-white/90 leading-[1.1]">
              Precision-engineered <br /> for silence.
            </h2>
            <div className="space-y-4 max-w-md">
              <ExpansionCard
                title="Custom 40mm Drivers"
                description="Designed specifically for the WH-1000XM6, these drivers use a unique diaphragm geometry to minimize distortion and deliver deep, punchy bass with surgical precision."
              />
              <ExpansionCard
                title="Magnesium Dome Components"
                description="Ultra-lightweight magnesium alloy structures reduce resonance while maintaining structural integrity for long-term comfort and durability."
              />
              <ExpansionCard
                title="Sealed Acoustic Chambers"
                description="Dual-layered pressure chambers optimize airflow behind the driver, ensuring consistent soundstage regardless of external atmospheric pressure."
              />
            </div>
          </SectionOverlay>

          {/* NOISE CANCELLING & TECHNICAL VIZ (40–65% scroll) */}
          <SectionOverlay scrollRange={[0.4, 0.65]} align="right">
            <div className="flex flex-col md:flex-row items-center gap-12 text-right">
              <div className="w-full md:w-[400px]">
                <TechnicalGraph type="noise-cancelling" />
              </div>
              <div className="max-w-md ml-auto">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-white/90 leading-[1.1]">
                  Adaptive noise <br /> cancelling.
                </h2>
                <div className="space-y-6 text-xl text-white/60">
                  <p>Multi-microphone array listens in every direction.</p>
                  <p>Real-time noise analysis adjusts to your environment.</p>
                </div>
              </div>
            </div>
          </SectionOverlay>

          {/* SOUND & FREQUENCY RESPONSE (65–85% scroll) */}
          <SectionOverlay scrollRange={[0.65, 0.85]} align="left">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="max-w-md">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-white/90 leading-[1.1]">
                  Immersive, <br /> lifelike sound.
                </h2>
                <p className="text-xl text-white/60 leading-relaxed mb-8">
                  AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
                </p>
              </div>
              <div className="w-full md:w-[400px]">
                <TechnicalGraph type="frequency-response" />
              </div>
            </div>
          </SectionOverlay>

          {/* REASSEMBLY & CTA (85–100% scroll) */}
          <SectionOverlay scrollRange={[0.85, 1.0]} align="center">
            <h2 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 text-gradient-premium drop-shadow-xl leading-tight">
              Hear everything. <br /> Feel nothing else.
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto">
              WH-1000XM6. Designed for focus, crafted for comfort.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <button
                onClick={addToCart}
                className="accent-gradient px-12 py-5 rounded-full text-lg font-bold shadow-[0_0_40px_rgba(0,80,255,0.4)] hover:shadow-[0_0_60px_rgba(0,80,255,0.6)] transition-all active:scale-95 text-white"
              >
                Pre-order Now
              </button>
              <button className="text-lg font-semibold text-white/60 hover:text-white transition-colors">
                See full specs
              </button>
            </div>
          </SectionOverlay>
        </div>
      </div>
    </main>
  );
}
