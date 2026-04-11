"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "What experience do I need for shark fly fishing?",
    a: "None! Our captains, especially Captain Everet, specialize in teaching beginners. We'll have you casting to sharks with confidence. If you can cast a fly rod, we'll handle the rest.",
  },
  {
    q: "What's included in the trip?",
    a: "Everything you need: the boat, your captain, all tackle, custom Trimble flies, bait, chum, and a cooler with ice. Just bring yourself, sunscreen, and a camera.",
  },
  {
    q: "When is the best time for mako sharks?",
    a: "Mako season runs May through November, with peak action June through September. Blue sharks are available year-round, and threshers run April through June.",
  },
  {
    q: "Where do you launch from?",
    a: "All trips depart from Dana Landing in Mission Bay, San Diego. It's easy to find with ample parking. We'll send detailed directions when you book.",
  },
  {
    q: "Is it catch and release?",
    a: "Yes. We practice strict catch and release for all shark species. These apex predators are critical to ocean health, and we're committed to sustainable fishing.",
  },
  {
    q: "What fly rods do you use for makos?",
    a: "We fish with fly rods ranging from 6wt to 16wt depending on species and conditions. All rods and custom Trimble flies are provided.",
  },
  {
    q: "How far offshore do you go?",
    a: "Shark trips typically fish 5-20 miles offshore depending on conditions and where the sharks are. Offshore tuna/marlin trips range further out following the fish.",
  },
  {
    q: "Can I book for a group?",
    a: "Absolutely. The Ragged Edge handles 1-3 anglers, and the Pompano accommodates up to 5. For larger groups, we can coordinate multiple boats.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useGSAP(
    () => {
      gsap.fromTo(
        ".faq-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: ".faq-header", start: "top 85%" },
        }
      );

      gsap.fromTo(
        ".faq-list",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: ".faq-list", start: "top 85%" },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="faq" ref={sectionRef} className="section-dark py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="faq-header text-center mb-16">
          <p className="section-label mb-4">Common Questions</p>
          <h2 className="section-heading mb-6">
            Frequently <em>Asked</em>
          </h2>
          <p className="section-desc mx-auto">
            Everything you need to know before stepping aboard.
          </p>
        </div>

        <div className="faq-list space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                className="border border-steel-blue/10 rounded-sm overflow-hidden bg-ocean-deep/40"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="cursor-pointer w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-steel-blue shrink-0" />
                    <span className="font-heading text-base font-medium text-cool-white">
                      {faq.q}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-barnacle shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className="faq-answer"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div className="px-6 pb-5 pt-0 ml-7">
                    <p className="text-barnacle leading-relaxed text-sm">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
