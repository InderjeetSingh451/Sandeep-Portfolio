import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Phone, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "My Work", href: "#work" },
  { name: "Reviews", href: "#reviews" },
  { name: "Book Now", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm"
    >
      {/* Thin industrial hazard accent line */}
      <div className="h-1 w-full bg-hazard-stripe" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <span className="p-2 rounded-lg bg-slate-900 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition">
            <Zap className="w-5 h-5" />
          </span>
          <div className="leading-tight">
            <span className="block font-extrabold text-base sm:text-lg tracking-tight text-slate-900">
              Sandeep <span className="text-amber-600">Electricals</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Licensed Electrician
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-amber-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center">
          <a
            href="tel:+919876543210"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-sm hover:bg-amber-400 transition shadow-md shadow-amber-500/20"
          >
            <Phone className="w-4 h-4" />
            Call 24/7
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-slate-700 hover:text-amber-600"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-white border-b border-slate-200"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-2 text-slate-800 hover:text-amber-600 font-semibold"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:+919876543210"
                className="mt-2 inline-flex justify-center items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-sm"
              >
                <Phone className="w-4 h-4" />
                Emergency Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
