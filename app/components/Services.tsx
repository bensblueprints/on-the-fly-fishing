"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Crosshair, Fish, Calendar, DollarSign, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const bookingUrl = "https://book.peek.com/s/e093d719-2613-4a7c-b958-7b9039203c36/1zpJd";

const trips = [
  {
    id: "shark",
    label: "Primary Experience",
    title: "Mako Shark Fly Fishing",
    description:
      "The ultimate apex predator pursuit. Target mako, blue, and thresher sharks on fly rods from 6wt to 16wt using custom Trimble flies. Catch and release. Includes captain, tackle, flies, bait, chum, and a cooler with ice.",
    image: "/images/mako-shark.jpg",
    icon: Crosshair,
    season: "Mako: May-Nov | Blue: Year-Round | Thresher: Apr-Jun",
    boats: [
      {
        name: "Ragged Edge",
        detail: "24' Triton, 1-3 anglers",
        prices: ["Half Day: $700", "3/4 Day: $900", "Full Day: $1,100"],
      },
      {
        name: "Pompano",
        detail: "27' Pro Line, up to 5 anglers",
        prices: ["Half Day: $900", "3/4 Day: $1,200", "Full Day: $1,500"],
      },
    ],
  },
  {
    id: "offshore",
    label: "Offshore Adventures",
    title: "Offshore Fishing",
    description:
      "Chase yellowfin, bluefin, skipjack, bigeye, and albacore tuna along with yellowtail, dorado, and striped marlin aboard the Rapscallion. Weekday trips July through October for 1-2 anglers.",
    image: "/images/offshore1.jpg",
    icon: Fish,
    season: "July - October | Weekdays Only",
    boats: [
      {
        name: "Rapscallion",
        detail: "1-2 anglers",
        prices: ["Full Day: $1,100"],
      },
    ],
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".services-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".services-header",
            start: "top 85%",
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".trip-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: i * 0.15,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="services-header text-center mb-20">
          <p className="section-label mb-4">What We Offer</p>
          <h2 className="section-heading mb-6">
            Two Ways to <em>Fish</em>
          </h2>
          <p className="section-desc mx-auto">
            From mako sharks on the fly to offshore pelagic species, choose the
            adventure that calls to you.
          </p>
        </div>

        {/* Trip Cards */}
        <div className="space-y-20">
          {trips.map((trip, index) => {
            const Icon = trip.icon;
            const reversed = index % 2 === 1;
            return (
              <div
                key={trip.id}
                className={`trip-card grid lg:grid-cols-2 gap-10 items-center ${
                  reversed ? "lg:direction-rtl" : ""
                }`}
              >
                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className={`relative aspect-[4/3] rounded-sm overflow-hidden img-overlay ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={trip.image}
                    alt={trip.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-ocean-deep/80 backdrop-blur-sm px-3 py-1.5 rounded-sm">
                    <Calendar className="w-3.5 h-3.5 text-sunset-gold" />
                    <span className="text-xs tracking-wider text-cool-white/80">
                      {trip.season}
                    </span>
                  </div>
                </motion.div>

                {/* Content */}
                <div className={`${reversed ? "lg:order-1 lg:text-right" : ""}`}>
                  <div className={`flex items-center gap-3 mb-4 ${reversed ? "lg:justify-end" : ""}`}>
                    <Icon className="w-5 h-5 text-blood-red" />
                    <span className="section-label">{trip.label}</span>
                  </div>
                  <h3 className="font-heading text-3xl md:text-4xl font-bold text-cool-white mb-4">
                    {trip.title}
                  </h3>
                  <p className="text-barnacle leading-relaxed mb-8">
                    {trip.description}
                  </p>

                  {/* Pricing */}
                  <div className={`space-y-4 ${reversed ? "lg:ml-auto" : ""}`}>
                    {trip.boats.map((boat) => (
                      <div
                        key={boat.name}
                        className="bg-deep-hull/50 border border-steel-blue/10 rounded-sm p-5"
                      >
                        <div className={`flex items-center gap-2 mb-3 ${reversed ? "lg:justify-end" : ""}`}>
                          <span className="font-heading text-lg font-semibold text-cool-white">
                            {boat.name}
                          </span>
                          <span className="text-xs text-barnacle">
                            — {boat.detail}
                          </span>
                        </div>
                        <div className={`flex flex-wrap gap-3 ${reversed ? "lg:justify-end" : ""}`}>
                          {boat.prices.map((price) => (
                            <span
                              key={price}
                              className="flex items-center gap-1.5 text-sm text-sunset-gold"
                            >
                              <DollarSign className="w-3.5 h-3.5" />
                              {price}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href={bookingUrl}
                    className={`inline-flex items-center gap-2 mt-8 btn-primary cursor-pointer ${reversed ? "lg:ml-auto" : ""}`}
                  >
                    Book This Trip
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
