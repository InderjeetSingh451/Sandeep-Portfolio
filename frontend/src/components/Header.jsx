import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Zap,
  ArrowRight,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
  User,
} from "lucide-react";
import sandeepImg from "../assets/images/img2.png";
const stats = [
  { label: "Homes & Shops Wired", value: "350+" },
  { label: "Years Experience", value: "5+" },
  { label: "Safety Compliance", value: "100%" },
  { label: "Emergency Dispatch", value: "24/7" },
];

const Header = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <header
      id="home"
      className="relative pt-28 pb-20 overflow-hidden bg-blueprint-grid text-white"
    >
      {/* Warm copper-amber glow */}
      <div className="pointer-events-none absolute top-10 right-0 w-[460px] h-[460px] rounded-full bg-amber-500/15 blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-semibold mb-6"
            >
              <ShieldCheck className="w-4 h-4" />
              Certified Residential & Commercial Electrician
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]"
            >
              Hi, I&apos;m <span className="text-amber-400">Sandeep</span> —{" "}
              Safe Wiring & Reliable Electrical Work.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed"
            >
              Complete house wiring, MCB/RCCB distribution panels, inverter &
              earthing setups, and fast fault repairs—done neatly with
              ISI-certified materials and honest pricing.
            </motion.p>

            {/* Quick Trust Points */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300"
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                ISI Copper Wiring
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Same-Day Service
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Upfront Estimates
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="tel:+918683861402"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white font-semibold hover:border-amber-400 transition"
              >
                <PhoneCall className="w-4 h-4 text-amber-400" />
                +91 86838 61402
              </a>
            </motion.div>
          </div>

          {/* Right Column: Sandeep's Photo Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              {/* Industrial offset frame */}
              <div className="absolute -inset-2 rounded-3xl border-2 border-amber-500/40 translate-x-3 translate-y-3 pointer-events-none" />

              <div className="relative rounded-3xl overflow-hidden bg-slate-800 border-2 border-slate-700 shadow-2xl aspect-[4/5]">
                {!imgError ? (
                  <img
                    src={sandeepImg}
                    alt="Sandeep - Certified Electrician"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-slate-800 to-slate-900">
                    <div className="w-20 h-20 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400 mb-4">
                      <User className="w-10 h-10" />
                    </div>
                    <p className="font-bold text-white text-lg">
                      Sandeep&apos;s Photo
                    </p>
                    <p className="mt-2 text-xs text-slate-400 max-w-xs">
                      Place Sandeep&apos;s portrait photo at{" "}
                      <code className="text-amber-400">
                        frontend/public/sandeep.jpg
                      </code>{" "}
                      and it will appear here automatically.
                    </p>
                  </div>
                )}

                {/* Bottom Nameplate Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent">
                  <div className="font-bold text-white text-lg">Sandeep</div>
                  <div className="text-xs text-amber-400 font-medium">
                    Lead Electrician • Residential & Commercial
                  </div>
                </div>
              </div>

              {/* Floating Live Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -left-4 px-4 py-2.5 rounded-xl bg-white text-slate-900 shadow-xl border border-slate-200 flex items-center gap-2.5"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <div className="leading-tight">
                  <div className="text-xs font-extrabold">Available Today</div>
                  <div className="text-[10px] text-slate-500">
                    24/7 Emergency Support
                  </div>
                </div>
              </motion.div>

              {/* Floating Experience Badge */}
              <div className="absolute -bottom-4 -right-3 px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 shadow-xl flex items-center gap-2 font-extrabold text-xs">
                <Zap className="w-4 h-4" />
                5+ Years Experience
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((item) => (
            <div
              key={item.label}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700/80"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                {item.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-300">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
