"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { src: "/images/gallery-mako-shark0.jpg", alt: "Mako shark on fly rod" },
  { src: "/images/DSC_0328.jpg", alt: "Shark fishing action shot" },
  { src: "/images/gallery-shark0.png", alt: "Shark alongside the boat" },
  { src: "/images/DSC_0561.jpg", alt: "DSLR action shot" },
  { src: "/images/gallery-blue-shark0.jpg", alt: "Blue shark catch" },
  { src: "/images/shark-small0.jpg", alt: "Shark at the boat" },
  { src: "/images/gallery-offshore-fishing4.jpg", alt: "Offshore fishing" },
  { src: "/images/DSC_0873.jpg", alt: "On the water" },
  { src: "/images/gallery-mako-shark1.png", alt: "Mako shark fly fishing" },
  { src: "/images/yellowtail-full.jpg", alt: "Yellowtail catch" },
  { src: "/images/gallery-dorado0.png", alt: "Dorado catch" },
  { src: "/images/gallery-shark1.png", alt: "Shark fight" },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".gallery-header",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: ".gallery-header", start: "top 85%" },
        }
      );

      gsap.utils.toArray<HTMLElement>(".gallery-item").forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: i * 0.06,
            scrollTrigger: { trigger: item, start: "top 90%" },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <>
      <section id="gallery" ref={sectionRef} className="section-dark py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="gallery-header text-center mb-16">
            <p className="section-label mb-4">The Proof</p>
            <h2 className="section-heading mb-6">
              From the <em>Water</em>
            </h2>
            <p className="section-desc mx-auto">
              Real catches, real clients, real adrenaline. Every image tells the
              story of an unforgettable day on the Pacific.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightbox(i)}
                className={`gallery-item relative overflow-hidden rounded-sm cursor-pointer group ${
                  i === 0 || i === 5
                    ? "row-span-2 aspect-[3/4]"
                    : "aspect-square"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-ocean-deep/0 group-hover:bg-ocean-deep/40 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white cursor-pointer z-10"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl max-h-[85vh] w-full aspect-[4/3]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[lightbox].src}
                alt={galleryImages[lightbox].alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
