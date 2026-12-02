"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Gauge, Users, Ruler, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const bookingUrl = "https://book.peek.com/s/e093d719-2613-4a7c-b958-7b9039203c36/1zpJd";

const boats = [
  {
    name: "Ragged Edge",
    image: "/images/Bowmans-boat.jpg",
    specs: [
      { icon: Ruler, label: "24' Triton" },
      { icon: Gauge, label: "225hp Mercury" },
      { icon: Users, label: "1-3 Anglers" },
    ],
    description:
      "Our nimble shark machine. The 24-foot Triton is built for close-quarters mako encounters — fast, agile, and ready to chase down the apex predator of the Pacific.",
    pricing: [
      { duration: "Half Day", price: "$700" },
      { duration: "3/4 Day", price: "$900" },
      { duration: "Full Day", price: "$1,100" },
    ],
  },
  {
    name: "Pompano",
    image: "/images/pompano.jpeg",
    specs: [
      { icon: Ruler, label: "27' Pro Line" },
      { icon: Gauge, label: "Twin Engine" },
      { icon: Users, label: "Up to 5 Anglers" },
    ],
    description:
      "Room for the whole crew. The 27-foot Pro Line handles big groups with ease, offering stability and space for multi-angler shark sessions without compromising the fight.",
    pricing: [
      { duration: "Half Day", price: "$900" },
      { duration: "3/4 Day", price: "$1,200" },
      { duration: "Full Day", price: "$1,500" },
    ],
  },
  {
    name: "Rapscallion",
    image: "/images/Rapscallion.jpg",
    specs: [
      { icon: Ruler, label: "Offshore Vessel" },
      { icon: Gauge, label: "Full Rigged" },
      { icon: Users, label: "1-2 Anglers" },
    ],
    description:
      "Purpose-built for offshore pelagic runs. The Rapscallion takes you beyond the kelp line to chase tuna, dorado, marlin, and yellowtail from July through October.",
    pricing: [{ duration: "Full Day", price: "$1,100" }],
  },
];

export default function Fleet() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".fleet-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: ".fleet-header", start: "top 85%" },
        }
      );

      gsap.utils.toArray<HTMLElement>(".fleet-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            delay: i * 0.15,
            scrollTrigger: { trigger: card, start: "top 85%" },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="fleet" ref={sectionRef} className="section-dark py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="fleet-header text-center mb-16">
          <p className="section-label mb-4">Our Vessels</p>
          <h2 className="section-heading mb-6">
            The <em>Fleet</em>
          </h2>
          <p className="section-desc mx-auto">
            Three purpose-built vessels, each rigged for a specific mission.
            From shark machines to offshore cruisers.
          </p>
        </div>

        <div className="space-y-12">
          {boats.map((boat, i) => (
            <motion.div
              key={boat.name}
              whileHover={{ scale: 1.005 }}
              transition={{ duration: 0.3 }}
              className={`fleet-card grid lg:grid-cols-2 gap-8 items-center bg-ocean-deep/50 border border-steel-blue/10 rounded-sm overflow-hidden ${
                i % 2 === 1 ? "" : ""
              }`}
            >
              <div className={`relative aspect-[16/10] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image
                  src={boat.image}
                  alt={boat.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className={`p-8 lg:p-10 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <h3 className="font-heading text-3xl font-bold text-cool-white mb-2">
                  {boat.name}
                </h3>
                <div className="flex flex-wrap gap-4 mb-5">
                  {boat.specs.map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <div key={spec.label} className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-steel-blue" />
                        <span className="text-sm text-barnacle">{spec.label}</span>
                      </div>
                    );
                  })}
                </div>
                <p className="text-barnacle leading-relaxed mb-6">
                  {boat.description}
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  {boat.pricing.map((p) => (
                    <div
                      key={p.duration}
                      className="bg-deep-hull/60 border border-steel-blue/10 rounded-sm px-4 py-2.5 text-center"
                    >
                      <p className="text-xs text-barnacle mb-0.5">{p.duration}</p>
                      <p className="text-lg font-bold text-sunset-gold">{p.price}</p>
                    </div>
                  ))}
                </div>
                <a href={bookingUrl} className="inline-flex items-center gap-2 btn-primary cursor-pointer">
                  Book This Vessel
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
