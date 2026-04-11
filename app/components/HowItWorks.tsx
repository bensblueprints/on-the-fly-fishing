"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, CalendarCheck, Anchor, Fish } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: Phone,
    number: "01",
    title: "Call or Email",
    desc: "Reach out to Captain Dave at (928) 380-4504 or email info@ontheflyfishingcharter.com to discuss your ideal trip.",
  },
  {
    icon: CalendarCheck,
    number: "02",
    title: "Pick Your Date",
    desc: "Choose your preferred date and trip type — mako shark fly fishing or offshore pelagic adventure.",
  },
  {
    icon: Anchor,
    number: "03",
    title: "Show Up at Dana Landing",
    desc: "Meet your captain at Dana Landing in Mission Bay. We provide the boat, tackle, flies, bait, chum, and a cooler with ice.",
  },
  {
    icon: Fish,
    number: "04",
    title: "Fish of a Lifetime",
    desc: "Whether it's a 12-foot mako on a 16wt or a bluefin tuna on the troll, the Pacific delivers unforgettable moments.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".hiw-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: ".hiw-header", start: "top 85%" },
        }
      );

      gsap.utils.toArray<HTMLElement>(".hiw-step").forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            delay: i * 0.15,
            scrollTrigger: { trigger: step, start: "top 88%" },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="warm-section py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="hiw-header text-center mb-16">
          <p className="section-label mb-4">How It Works</p>
          <h2 className="section-heading mb-6">
            Four Steps to <em>Adventure</em>
          </h2>
          <p className="section-desc mx-auto">
            From first call to tight lines, we make it simple. Just show up — we
            handle the rest.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="hiw-step flex items-start gap-6 md:gap-8"
              >
                {/* Number + Line */}
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-blood-red/10 border border-blood-red/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-blood-red" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px h-12 bg-gradient-to-b from-blood-red/30 to-transparent mt-2" />
                  )}
                </div>
                {/* Content */}
                <div className="pt-2">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold tracking-wider text-blood-red">
                      {step.number}
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-cool-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-barnacle leading-relaxed max-w-lg">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
