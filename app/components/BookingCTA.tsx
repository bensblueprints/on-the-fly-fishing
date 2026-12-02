"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, Mail, MapPin, Clock, Anchor } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const bookingUrl = "https://book.peek.com/s/e093d719-2613-4a7c-b958-7b9039203c36/1zpJd";

export default function BookingCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".booking-content",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          scrollTrigger: { trigger: ".booking-content", start: "top 80%" },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 md:py-32 px-6 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/shark-grill.jpg"
          alt="Shark fishing background"
          fill
          className="object-cover opacity-15"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep via-ocean-deep/90 to-ocean-deep" />
      </div>

      <div className="booking-content relative z-10 max-w-4xl mx-auto text-center">
        <p className="section-label mb-4">Ready to Fish?</p>
        <h2 className="section-heading mb-6">
          Book Your <em>Adventure</em>
        </h2>
        <p className="section-desc mx-auto mb-12">
          Call Captain Dave directly to reserve your spot. Whether it&apos;s your
          first mako or your fiftieth, we&apos;ll put you on the fish.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-12 max-w-2xl mx-auto">
          <a
            href="tel:9283804504"
            className="cursor-pointer flex items-center gap-4 bg-deep-hull/60 border border-steel-blue/15 rounded-sm p-6 hover:border-blood-red/30 transition-colors group"
          >
            <div className="w-12 h-12 rounded-full bg-blood-red/10 flex items-center justify-center shrink-0 group-hover:bg-blood-red/20 transition-colors">
              <Phone className="w-5 h-5 text-blood-red" />
            </div>
            <div className="text-left">
              <p className="text-xs tracking-wider uppercase text-barnacle mb-1">
                Call Now
              </p>
              <p className="font-heading text-lg font-semibold text-cool-white">
                (928) 380-4504
              </p>
            </div>
          </a>

          <a
            href="mailto:info@ontheflyfishingcharter.com"
            className="cursor-pointer flex items-center gap-4 bg-deep-hull/60 border border-steel-blue/15 rounded-sm p-6 hover:border-steel-blue/30 transition-colors group"
          >
            <div className="w-12 h-12 rounded-full bg-steel-blue/10 flex items-center justify-center shrink-0 group-hover:bg-steel-blue/20 transition-colors">
              <Mail className="w-5 h-5 text-steel-blue" />
            </div>
            <div className="text-left">
              <p className="text-xs tracking-wider uppercase text-barnacle mb-1">
                Email Us
              </p>
              <p className="font-heading text-sm font-semibold text-cool-white">
                info@ontheflyfishingcharter.com
              </p>
            </div>
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-barnacle mb-12">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-steel-blue" />
            <span>Dana Landing, Mission Bay — San Diego, CA</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-steel-blue" />
            <span>Year-Round Availability</span>
          </div>
        </div>

        <a href={bookingUrl} className="btn-primary text-base cursor-pointer">
          <Anchor className="w-5 h-5" />
          Book Your Trip
        </a>
      </div>
    </section>
  );
}
