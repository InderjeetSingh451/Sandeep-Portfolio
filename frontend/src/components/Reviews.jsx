import React from "react";
import { motion } from "motion/react";
import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Rajesh Sharma",
    area: "Residential Rewiring",
    text: "Sandeep rewired our entire 2-floor home on time. Every switchboard and MCB is neatly labeled—zero tripping issues since.",
  },
  {
    name: "Priya Verma",
    area: "Smart Lighting Setup",
    text: "Super clean work with ceiling profile LEDs and inverter backup. Explained every cost clearly before starting.",
  },
  {
    name: "Amit Gupta",
    area: "Emergency Fault Fix",
    text: "Arrived within 30 minutes when our main breaker kept tripping at night and fixed the hidden short circuit safely.",
  },
];

const Reviews = () => {
  return (
    <section
      id="reviews"
      className="py-24 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="text-amber-600 text-xs font-extrabold uppercase tracking-widest">
            Customer Reviews
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Trusted by Local Homeowners
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm"
            >
              <div className="flex gap-1 text-amber-500 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-amber-500" />
                ))}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="font-bold text-slate-900 text-sm">{r.name}</div>
                <div className="text-xs text-slate-500">{r.area}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
