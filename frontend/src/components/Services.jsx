import React from "react";
import { motion } from "motion/react";
import { Zap, Cpu, Lightbulb, Wrench, Building2, Clock } from "lucide-react";

const services = [
  {
    title: "Complete House Rewiring",
    desc: "Fire-resistant concealed copper wiring, proper earthing, and balanced circuits for new and renovated homes.",
    icon: Zap,
  },
  {
    title: "MCB & Panel Upgrades",
    desc: "Clean, labeled distribution boards with RCCB/ELCB shock and surge protection.",
    icon: Cpu,
  },
  {
    title: "Smart Lighting & Inverter",
    desc: "Profile LEDs, false-ceiling lighting, modular switches, and seamless inverter/UPS wiring.",
    icon: Lightbulb,
  },
  {
    title: "Commercial Installations",
    desc: "Three-phase load setup, showroom lighting, and heavy-duty shop/office wiring.",
    icon: Building2,
  },
  {
    title: "Fault Tracing & Repair",
    desc: "Fast short-circuit diagnostics, tripping breaker fixes, and AC/geyser power lines.",
    icon: Wrench,
  },
  {
    title: "24/7 Emergency Support",
    desc: "Quick on-site dispatch for sudden power outages, overheating sockets, or burnt breakers.",
    icon: Clock,
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="py-24 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-14"
        >
          <span className="text-amber-600 text-xs font-extrabold uppercase tracking-widest">
            Electrical Services
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Safe, Tested & Built to Code
          </h2>
          <p className="mt-3 text-slate-600">
            Every circuit is load-tested and neatly finished so your home or
            business stays protected.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="group p-6 rounded-2xl bg-white border border-slate-200 border-t-4 border-t-slate-900 hover:border-t-amber-500 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 group-hover:bg-amber-500 group-hover:text-slate-950 transition mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
