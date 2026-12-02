"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ChevronDown, Anchor } from "lucide-react";

const bookingUrl = "https://book.peek.com/s/e093d719-2613-4a7c-b958-7b9039203c36/1zpJd";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-label", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.3 })
        .fromTo(".hero-title", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 }, "-=0.4")
        .fromTo(".hero-subtitle", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
        .fromTo(".hero-cta", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.3")
        .fromTo(".hero-scroll", { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.2");
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/mako-shark0.jpg"
        alt="Mako shark on the fly"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Gradient Overlay */}
      <div className="hero-gradient absolute inset-0 z-10" />

      {/* Dark Vignette */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-ocean-deep/50 via-transparent to-ocean-deep/50" />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <p className="hero-label opacity-0 section-label mb-6">
          San Diego&apos;s Premier Fly Fishing Charter
        </p>

        <h1 className="hero-title opacity-0 font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-cool-white leading-[1.05] mb-6">
          Hunt <em className="text-sunset-gold italic">Makos</em>
          <br />
          On The Fly
        </h1>

        <p className="hero-subtitle opacity-0 text-lg md:text-xl text-cool-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          World-class mako shark fly fishing out of Mission Bay.
          Captain Dave Trimble and crew have been chasing apex predators on the fly since 2002.
        </p>

        <div className="hero-cta opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={bookingUrl} className="btn-primary cursor-pointer">
            <Anchor className="w-4 h-4" />
            Book Your Trip
          </a>
          <a href="#services" className="btn-outline cursor-pointer">
            View Trip Options
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll opacity-0 absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-[0.65rem] tracking-[0.2em] uppercase text-cool-white/40">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5 text-cool-white/40 animate-bounce" />
      </div>
    </section>
  );
}
