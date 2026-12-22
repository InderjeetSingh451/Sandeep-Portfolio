import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlidersHorizontal, Zap } from "lucide-react";
import mcbBefore from "../assets/images/mcb_before.png";
import mcbAfter from "../assets/images/mcb_after.png";
import ThreePhaseImg from "../assets/images/3phase.png";
import Ceiling from "../assets/images/ceiling.png";
import Concealed from "../assets/images/concealed.png";
import TrackLighting from "../assets/images/tracklighting.png"
const CATEGORIES = [
  "All",
  "Residential",
  "Panel Upgrade",
  "Smart Home",
  "Commercial",
];

const PROJECTS = [
  {
    id: 1,
    title: "3-Phase Main Distribution Panel",
    category: "Panel Upgrade",
    location: "Sector 12",
    description:
      "Replaced tangled legacy fuse box with a labeled 12-way MCB + RCCB enclosure.",
    imageUrl: ThreePhaseImg,
  },
  {
    id: 2,
    title: "Architectural Profile LED Ceiling",
    category: "Smart Home",
    location: "Model Town",
    description: "Warm dimmable recessed strips with modular touch switches.",
    imageUrl: Ceiling,
  },
  {
    id: 3,
    title: "Full 3BHK Concealed Rewiring",
    category: "Residential",
    location: "Green Park",
    description:
      "Flame-retardant copper wiring with dedicated AC & geyser power lines.",
    imageUrl: Concealed,
  },
  {
    id: 4,
    title: "Retail Showroom Track Lighting",
    category: "Commercial",
    location: "Main Market",
    description:
      "Balanced commercial load with spotlight rails and inverter backup.",
    imageUrl: TrackLighting,
  },
];

const WorkGallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sliderPos, setSliderPos] = useState(50);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="py-24 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-amber-600 text-xs font-extrabold uppercase tracking-widest">
              Work Showcase
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Recent Installations
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                  activeCategory === cat
                    ? "bg-slate-900 text-amber-400 shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Before / After Slider */}
        <div className="mb-14 p-5 sm:p-6 rounded-2xl bg-slate-900 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm font-bold">
              <SlidersHorizontal className="w-4 h-4 text-amber-400" />
              Before & After: MCB Distribution Board Rewire
            </div>
            <span className="text-xs text-slate-400">
              Drag slider to compare
            </span>
          </div>

          <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden select-none border border-slate-700 bg-slate-950">
            {/* AFTER image (bottom layer - always full width) */}
            <img
              src={mcbAfter}
              alt="After electrical upgrade"
              draggable="false"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute top-3 right-3 z-10 px-3 py-1 rounded-md bg-emerald-500 text-slate-950 text-xs font-extrabold shadow">
              AFTER
            </span>

            {/* BEFORE image (top layer - clipped by sliderPos) */}
            <div
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              className="absolute inset-0"
            >
              <img
                src={mcbBefore}
                alt="Before electrical upgrade"
                draggable="false"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-md bg-red-500 text-white text-xs font-extrabold shadow">
                BEFORE
              </span>
            </div>

            {/* Divider line + round drag handle */}
            <div
              style={{ left: `${sliderPos}%` }}
              className="pointer-events-none absolute top-0 bottom-0 -translate-x-1/2 flex items-center justify-center"
            >
              <div className="w-1 h-full bg-amber-400 shadow-[0_0_12px_#f59e0b]" />
              <div className="absolute w-9 h-9 rounded-full bg-amber-400 text-slate-950 shadow-lg flex items-center justify-center font-extrabold text-xs">
                ⇄
              </div>
            </div>

            {/* Invisible range input that controls the drag */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Before and after slider"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
          </div>
        </div>

        {/* Project Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden hover:shadow-lg hover:border-amber-400 transition"
              >
                <div className="h-52 bg-blueprint-grid relative flex items-center justify-center overflow-hidden">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-slate-400">
                      <Zap className="w-8 h-8 text-amber-400 mb-2" />
                      <span className="text-xs">Add work photo in public/</span>
                    </div>
                  )}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-md bg-amber-500 text-slate-950 text-xs font-extrabold">
                    {project.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900">
                      {project.title}
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      {project.location}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkGallery;
