"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Shield, Award, Target, Waves, Compass, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    icon: Target,
    title: "Pioneers Since 2002",
    desc: "Captain Dave started mako fly fishing with Conway Bowman over two decades ago. This isn't a side gig — it's a legacy.",
  },
  {
    icon: Award,
    title: "World-Class Crew",
    desc: "Four seasoned captains with a combined 100+ years on the water. From beginner-friendly to apex predator specialists.",
  },
  {
    icon: Waves,
    title: "Mission Bay Launch",
    desc: "Depart from Dana Landing in Mission Bay — sheltered harbor, easy access, and minutes to open ocean hunting grounds.",
  },
  {
    icon: Shield,
    title: "Catch & Release Ethics",
    desc: "We practice responsible shark fishing. Every mako and thresher goes back to the Pacific to fight another day.",
  },
  {
    icon: Compass,
    title: "Custom Tackle & Flies",
    desc: "Fly rods from 6wt to 16wt with custom Trimble flies designed specifically for mako presentation and hookup.",
  },
  {
    icon: Users,
    title: "All Skill Levels",
    desc: "Whether it's your first cast or your hundredth shark, our captains tailor every trip to your experience level.",
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".why-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: ".why-header", start: "top 85%" },
        }
      );

      gsap.utils.toArray<HTMLElement>(".why-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.1,
            scrollTrigger: { trigger: card, start: "top 90%" },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="warm-section py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="why-header text-center mb-16">
          <p className="section-label mb-4">Why Fish With Us</p>
          <h2 className="section-heading mb-6">
            Born to Chase <em>Sharks</em>
          </h2>
          <p className="section-desc mx-auto">
            Over 20 years of mako fly fishing experience. No one in San Diego
            knows these waters — or these predators — like we do.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="why-card bg-ocean-deep/60 border border-steel-blue/10 rounded-sm p-8 cursor-default"
              >
                <div className="w-12 h-12 rounded-sm bg-blood-red/10 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-blood-red" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-cool-white mb-3">
                  {reason.title}
                </h3>
                <p className="text-sm text-barnacle leading-relaxed">
                  {reason.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
