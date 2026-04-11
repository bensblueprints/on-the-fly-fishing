"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Everet Evans",
    quote:
      "I hooked a 12-foot, 1,000-pound mako on a 16wt fly rod. It was life altering. There is nothing like the power of a mako shark on the end of a fly line.",
    detail: "1,000lb Mako on 16wt Fly Rod",
  },
  {
    name: "Birthday Angler",
    quote:
      "Fan'freakin'tastic! My birthday wish came true — multiple makos to the boat. The crew made it an experience I'll never forget.",
    detail: "Multiple Mako Birthday Trip",
  },
  {
    name: "Hunt Hellums",
    quote:
      "We landed a 115-pound marlin and a 40-pound mako on the fly in the same day. Captain Dave put us on fish from the moment we left the dock.",
    detail: "115lb Marlin + 40lb Mako on Fly",
  },
  {
    name: "Michael Hodgson",
    quote:
      "I've been fishing with Dave since 2006 and I keep coming back. We regularly hook 6-8 sharks per person. Nobody else delivers like this crew.",
    detail: "Loyal Client Since 2006",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".test-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: ".test-header", start: "top 85%" },
        }
      );

      gsap.utils.toArray<HTMLElement>(".test-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.12,
            scrollTrigger: { trigger: card, start: "top 90%" },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="test-header text-center mb-16">
          <p className="section-label mb-4">Testimonials</p>
          <h2 className="section-heading mb-6">
            What Anglers <em>Say</em>
          </h2>
          <p className="section-desc mx-auto">
            Don&apos;t take our word for it. These are real stories from real anglers
            who&apos;ve experienced the thrill firsthand.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="test-card bg-deep-hull/40 border border-steel-blue/10 rounded-sm p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-steel-blue/10" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-sunset-gold text-sunset-gold"
                  />
                ))}
              </div>
              <p className="text-cool-white/90 leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="border-t border-steel-blue/10 pt-4">
                <p className="font-heading font-semibold text-cool-white">
                  {t.name}
                </p>
                <p className="text-xs tracking-wider text-sunset-gold mt-1">
                  {t.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
