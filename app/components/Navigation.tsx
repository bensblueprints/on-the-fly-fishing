"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Anchor } from "lucide-react";

const navLinks = [
  { label: "Trips", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Crew", href: "#crew" },
  { label: "Fleet", href: "#fleet" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const bookingUrl = "https://book.peek.com/s/e093d719-2613-4a7c-b958-7b9039203c36/1zpJd";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ocean-deep/95 backdrop-blur-md shadow-lg shadow-black/20 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 cursor-pointer">
            <Image
              src="/images/logo.gif"
              alt="On The Fly Fishing Charters"
              width={48}
              height={48}
              className="rounded-full"
            />
            <div className="hidden sm:block">
              <p className="font-heading text-lg font-bold text-cool-white leading-tight">
                On The Fly
              </p>
              <p className="text-[0.65rem] tracking-[0.2em] uppercase text-steel-blue">
                Fishing Charters
              </p>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="cursor-pointer text-sm font-medium tracking-wider uppercase text-cool-white/70 hover:text-sunset-gold transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:9283804504"
              className="hidden md:flex items-center gap-2 cursor-pointer text-sm font-semibold tracking-wider text-sunset-gold hover:text-warm-cream transition-colors"
            >
              <Phone className="w-4 h-4" />
              (928) 380-4504
            </a>
            <a
              href={bookingUrl}
              className="hidden lg:inline-flex btn-primary cursor-pointer"
            >
              <Anchor className="w-4 h-4" />
              Book Now
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-cool-white cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ocean-deep/98 backdrop-blur-lg flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="cursor-pointer font-heading text-3xl font-bold text-cool-white hover:text-sunset-gold transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            <a
              href={bookingUrl}
              onClick={() => setMobileOpen(false)}
              className="cursor-pointer mt-4 btn-primary"
            >
              <Anchor className="w-4 h-4" />
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
