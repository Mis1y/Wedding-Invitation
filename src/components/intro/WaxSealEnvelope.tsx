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

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          scale: 1.15,
          duration: 1.2,
          ease: "power2.inOut",
          onComplete: onComplete,
        });
      },
    });

    // 1. Break the seal
    tl.to(
      sealLeftRef.current,
      {
        x: -50,
        rotation: -15,
        opacity: 0,
        duration: 0.8,
        ease: "power3.inOut",
      },
      0
    );

    tl.to(
      sealRightRef.current,
      {
        x: 50,
        rotation: 15,
        opacity: 0,
        duration: 0.8,
        ease: "power3.inOut",
      },
      0
    );

    // 2. Open top flap
    tl.to(
      flapRef.current,
      {
        rotateX: 180,
        duration: 1.0,
        ease: "power2.inOut",
      },
      0.5
    );

    tl.set(flapRef.current, { zIndex: 0 }, 1.0);

    // 3. BRING CARD TO FRONT (zIndex 40) right as it slides out
    tl.set(cardRef.current, { zIndex: 40 }, 1.0);

    tl.to(
      cardRef.current,
      {
        y: -230,
        scale: 1.05,
        duration: 1.4,
        ease: "back.out(1.2)",
      },
      1.0
    );

    // 4. Zoom sequence
    tl.to(
      envelopeRef.current,
      {
        scale: 2.2,
        y: 150,
        duration: 1.6,
        ease: "power3.inOut",
      },
      1.8
    );

    tl.to(
      cardRef.current,
      {
        scale: 1.8,
        y: -80,
        duration: 1.6,
        ease: "power3.inOut",
      },
      1.8
    );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full flex items-center justify-center bg-[#070707] z-50 overflow-hidden"
    >
      <CssGoldParticles count={25} />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0%,transparent_80%)] pointer-events-none" />

      <div
        ref={envelopeRef}
        className="relative w-[340px] h-[240px] md:w-[440px] md:h-[300px] transition-all duration-300 select-none pointer-events-none"
        style={{ perspective: "1000px" }}
      >
        {/* Envelope Base */}
        <div className="absolute inset-0 bg-[#0c0c0e] border border-gold-primary/20 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.9)]" />

        {/* Inner Card (Updated colors + warm background for visibility) */}
        <div
          ref={cardRef}
          className="absolute inset-x-4 top-4 bottom-4 bg-[#181614] border border-[#D4AF37]/40 rounded-md px-6 py-8 flex flex-col items-center justify-center text-center z-10 shadow-2xl"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="border border-gold-primary/20 w-full h-full p-4 flex flex-col items-center justify-center relative bg-[#12110f]/60 rounded">
            <span className="font-display text-gold-primary text-xl md:text-2xl tracking-[0.3em] gold-text-glow">
              A • F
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
          className="absolute inset-x-0 top-0 h-1/2 bg-[#141417] border-t border-gold-primary/15 rounded-t-lg z-20"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            transformOrigin: "top",
            transformStyle: "preserve-3d",
          }}
        />

        {/* Side Pockets */}
        <div
          className="absolute inset-y-0 left-0 w-1/2 bg-[#111114] z-20"
          style={{ clipPath: "polygon(0 0, 0 100%, 100% 50%)" }}
        />
        <div
          className="absolute inset-y-0 right-0 w-1/2 bg-[#111114] z-20"
          style={{ clipPath: "polygon(100% 0, 100% 100%, 0 50%)" }}
        />

        {/* Bottom Pocket */}
        <div
          className="absolute inset-x-0 bottom-0 h-[60%] bg-[#131316] rounded-b-lg border-b border-gold-primary/15 z-25"
          style={{ clipPath: "polygon(0 100%, 100% 100%, 50% 0)" }}
        />

        {/* Wax Seal */}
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
          className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-16 h-16 md:w-20 md:h-20 flex z-30 pointer-events-auto cursor-pointer"
        >
          <div
            ref={sealLeftRef}
            className="w-1/2 h-full bg-gradient-to-r from-[#b58b2a] to-[#D4AF37] rounded-l-full relative flex items-center justify-end overflow-hidden border-y border-l border-gold-highlight/30 shadow-[-4px_4px_10px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute right-0 translate-x-[50%] w-10 h-10 md:w-12 md:h-12 rounded-full border border-gold-highlight/40 flex items-center justify-center font-display text-gold-highlight font-bold text-xs md:text-sm tracking-widest pl-1.5 md:pl-2">
              A
            </div>
          </div>
          <div
            ref={sealRightRef}
            className="w-1/2 h-full bg-gradient-to-l from-[#b58b2a] to-[#D4AF37] rounded-r-full relative flex items-center justify-start overflow-hidden border-y border-r border-gold-highlight/30 shadow-[4px_4px_10px_rgba(0,0,0,0.5)]"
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