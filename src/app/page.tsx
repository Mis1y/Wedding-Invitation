"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";

const BackgroundCanvas = dynamic(
  () => import("@/components/3d/BackgroundCanvas"),
  { ssr: false }
);
const WaxSealEnvelope = dynamic(
  () => import("@/components/intro/WaxSealEnvelope"),
  { ssr: false }
);

import { Hero } from "@/components/ui/Hero";
import { QuranVerse } from "@/components/ui/QuranVerse";
import { InvitationText } from "@/components/ui/InvitationText";
import { Countdown } from "@/components/ui/Countdown";
import { EventDetails } from "@/components/ui/EventDetails";
import { Hosts } from "@/components/ui/Hosts";
import { RSVP } from "@/components/ui/RSVP";
import { Footer } from "@/components/ui/Footer";

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.stop();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
    lenisRef.current?.start();
  }, []);

  return (
    <>
      {!introComplete && (
        <WaxSealEnvelope onComplete={handleIntroComplete} />
      )}

      {introComplete && <BackgroundCanvas />}

      {introComplete && (
        <main className="relative z-10">
          <Hero />

          <div className="relative py-4">
            <div className="mx-auto w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-accent/30 to-transparent" />
          </div>

          <QuranVerse />

          <div className="relative py-4">
            <div className="mx-auto w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-accent/20 to-transparent" />
          </div>

          <InvitationText />

          <div className="relative py-4">
            <div className="mx-auto w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-accent/20 to-transparent" />
          </div>

          <Countdown />

          <div className="relative py-4">
            <div className="mx-auto w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-accent/20 to-transparent" />
          </div>

          <EventDetails />

          <div className="relative py-4">
            <div className="mx-auto w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-accent/20 to-transparent" />
          </div>

          <Hosts />

          <div className="relative py-4">
            <div className="mx-auto w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-accent/20 to-transparent" />
          </div>

          <RSVP />

          <Footer />
        </main>
      )}
    </>
  );
}
