"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { CssGoldParticles } from "@/components/ui/CssGoldParticles";

interface WaxSealEnvelopeProps {
  onComplete: () => void;
}

export function WaxSealEnvelope({ onComplete }: WaxSealEnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const sealLeftRef = useRef<HTMLDivElement>(null);
  const sealRightRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleOpenSequence = () => {
    if (isOpen) return;
    setIsOpen(true);

    // Global GSAP optimizations for mobile GPU hardware acceleration
    gsap.config({ force3D: true });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          scale: 1.1,
          duration: 0.8,
          ease: "power2.inOut",
          force3D: true,
          onComplete: onComplete,
        });
      },
    });

    // 1. Break open the seal
    tl.to(
      [sealLeftRef.current, sealRightRef.current],
      {
        x: (i) => (i === 0 ? -40 : 40),
        rotation: (i) => (i === 0 ? -12 : 12),
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        force3D: true,
      },
      0
    );

    // 2. Open top flap
    tl.to(
      flapRef.current,
      {
        rotateX: 180,
        duration: 0.8,
        ease: "power2.inOut",
        force3D: true,
      },
      0.3
    );

    tl.set(flapRef.current, { zIndex: 0 }, 0.8);

    // 3. Bring card to front layer as it slides out
    tl.set(cardRef.current, { zIndex: 40 }, 0.8);

    // 4. Slide card out smoothly (power3.out runs at high FPS on mobile)
    tl.to(
      cardRef.current,
      {
        y: -210,
        scale: 1.02,
        duration: 0.9,
        ease: "power3.out",
        force3D: true,
      },
      0.8
    );

    // 5. Envelope zooms out while Card zooms into view synchronously
    tl.to(
      envelopeRef.current,
      {
        scale: 2.1,
        y: 140,
        duration: 1.2,
        ease: "power3.inOut",
        force3D: true,
      },
      1.5
    );

    tl.to(
      cardRef.current,
      {
        scale: 1.75,
        y: -70,
        duration: 1.2,
        ease: "power3.inOut",
        force3D: true,
      },
      1.5
    );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full flex items-center justify-center bg-[#070707] z-50 overflow-hidden transform-gpu"
      style={{ willChange: "transform, opacity" }}
    >
      <CssGoldParticles count={20} />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,transparent_80%)] pointer-events-none" />

      <div
        ref={envelopeRef}
        className="relative w-[340px] h-[240px] md:w-[440px] md:h-[300px] select-none pointer-events-none transform-gpu"
        style={{
          perspective: "1000px",
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        {/* Envelope Base */}
        <div className="absolute inset-0 bg-[#12141d] border border-gold-primary/30 rounded-lg shadow-2xl" />

        {/* Inner Card */}
        <div
          ref={cardRef}
          className="absolute inset-x-4 top-4 bottom-4 bg-[#171512] border border-[#D4AF37]/50 rounded-md px-6 py-8 flex flex-col items-center justify-center text-center z-10 transform-gpu"
          style={{
            willChange: "transform",
            backfaceVisibility: "hidden",
          }}
        >
          <div className="border border-gold-primary/25 w-full h-full p-4 flex flex-col items-center justify-center relative bg-[#0e0d0b]/90 rounded">
            <span className="font-display text-gold-highlight text-xl md:text-2xl tracking-[0.2em] gold-text-glow font-medium">
              Adan • Furqan
            </span>
            <div className="w-12 h-[1px] bg-gold-accent/40 my-3" />
            <p className="font-sans text-[8px] md:text-[9px] uppercase tracking-[0.25em] text-text-muted">
              You Are Cordially Invited To The
            </p>
            <h2 className="font-display text-gold-highlight text-lg md:text-xl tracking-[0.15em] mt-1 font-bold">
              SHALIMA CEREMONY
            </h2>
            <div className="absolute bottom-2 font-display text-[9px] text-gold-accent/70 tracking-[0.1em]">
              JANUARY 7, 2027
            </div>
          </div>
        </div>

        {/* Top Flap */}
        <div
          ref={flapRef}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#1a1c29] border-t border-gold-primary/25 rounded-t-lg z-20 transform-gpu"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            transformOrigin: "top",
            backfaceVisibility: "hidden",
            willChange: "transform",
          }}
        />

        {/* Side Pockets */}
        <div
          className="absolute inset-y-0 left-0 w-1/2 bg-[#161824] z-20 pointer-events-none"
          style={{ clipPath: "polygon(0 0, 0 100%, 100% 50%)" }}
        />
        <div
          className="absolute inset-y-0 right-0 w-1/2 bg-[#161824] z-20 pointer-events-none"
          style={{ clipPath: "polygon(100% 0, 100% 100%, 0 50%)" }}
        />

        {/* Bottom Pocket */}
        <div
          className="absolute inset-x-0 bottom-0 h-[60%] bg-[#181a27] rounded-b-lg border-b border-gold-primary/20 z-25 pointer-events-none"
          style={{ clipPath: "polygon(0 100%, 100% 100%, 50% 0)" }}
        />

        {/* Wax Seal Button */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Open invitation"
          onClick={handleOpenSequence}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleOpenSequence();
            }
          }}
          className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-16 h-16 md:w-20 md:h-20 flex z-30 pointer-events-auto cursor-pointer transform-gpu"
        >
          <div
            ref={sealLeftRef}
            className="w-1/2 h-full bg-gradient-to-r from-[#b58b2a] to-[#D4AF37] rounded-l-full relative flex items-center justify-end overflow-hidden border-y border-l border-gold-highlight/30 shadow-md"
          >
            <div className="absolute right-0 translate-x-[50%] w-10 h-10 md:w-12 md:h-12 rounded-full border border-gold-highlight/40 flex items-center justify-center font-display text-gold-highlight font-bold text-xs md:text-sm tracking-widest pl-1.5 md:pl-2">
              A
            </div>
          </div>
          <div
            ref={sealRightRef}
            className="w-1/2 h-full bg-gradient-to-l from-[#b58b2a] to-[#D4AF37] rounded-r-full relative flex items-center justify-start overflow-hidden border-y border-r border-gold-highlight/30 shadow-md"
          >
            <div className="absolute left-0 -translate-x-[50%] w-10 h-10 md:w-12 md:h-12 rounded-full border border-gold-highlight/40 flex items-center justify-center font-display text-gold-highlight font-bold text-xs md:text-sm tracking-widest pr-1.5 md:pr-2">
              F
            </div>
          </div>
        </div>
      </div>

      {!isOpen && (
        <div className="absolute bottom-12 font-sans text-xs uppercase tracking-[0.3em] text-gold-accent animate-pulse pointer-events-none">
          Click the seal to open
        </div>
      )}
    </div>
  );
}

export default WaxSealEnvelope;