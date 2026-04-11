"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Anchor } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const captains = [
  {
    name: "Captain Dave Trimble",
    role: "Owner & Head Captain",
    image: "/images/capt-dave.jpg",
    bio: "19 years as captain. Started mako fly fishing in 2002 alongside Conway Bowman. Dave built On The Fly from the ground up and remains the driving force behind every trip.",
    highlight: "Pioneer of San Diego mako fly fishing",
  },
  {
    name: "Captain Everet Evans",
    role: "Teaching Specialist",
    image: "/images/everets800.jpg",
    bio: "Everet's patience and teaching ability make him the go-to captain for beginners. He'll have you casting to sharks with confidence by mid-morning.",
    highlight: "Great with first-timers and families",
  },
  {
    name: '"Grander" Jack Vincent',
    role: "Mako & Thresher Specialist",
    image: "/images/capt-jack.jpg",
    bio: "40 years on the West Coast targeting the biggest and baddest. Jack's decades of shark knowledge make him a legend on these waters.",
    highlight: "40 years West Coast experience",
  },
  {
    name: 'Lou Fodor — "Old School Lou"',
    role: "Shark Specialist",
    image: "/images/capt-lou.jpg",
    bio: '"Sharks are my specialty. Makos are my passion." 30+ years of experience, and every trip with Lou is a masterclass in predator pursuit.',
    highlight: "30+ years dedicated to sharks",
  },
];

export default function Crew() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".crew-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: ".crew-header", start: "top 85%" },
        }
      );

      gsap.utils.toArray<HTMLElement>(".crew-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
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
    <section id="crew" ref={sectionRef} className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="crew-header text-center mb-16">
          <p className="section-label mb-4">Meet the Crew</p>
          <h2 className="section-heading mb-6">
            Your <em>Captains</em>
          </h2>
          <p className="section-desc mx-auto">
            Four captains. Over a century of combined saltwater experience. Each
            one a specialist in putting you on the fish of a lifetime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {captains.map((captain) => (
            <motion.div
              key={captain.name}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="crew-card group bg-deep-hull/40 border border-steel-blue/10 rounded-sm overflow-hidden"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={captain.image}
                  alt={captain.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-ocean-deep/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Anchor className="w-3.5 h-3.5 text-sunset-gold" />
                    <span className="text-xs tracking-wider uppercase text-sunset-gold font-semibold">
                      {captain.highlight}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold text-cool-white mb-1">
                  {captain.name}
                </h3>
                <p className="text-xs tracking-wider uppercase text-steel-blue mb-3">
                  {captain.role}
                </p>
                <p className="text-sm text-barnacle leading-relaxed">
                  {captain.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
