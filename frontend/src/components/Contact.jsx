import React from "react";
import { motion } from "motion/react";
import { Phone, MessageCircle, MapPin, Clock, Zap } from "lucide-react";

const Contact = () => {
  const whatsappUrl =
    "https://wa.me/919876543210?text=" +
    encodeURIComponent(
      "Hi Sandeep, I need an electrician for electrical work.",
    );

  return (
    <section id="contact" className="py-24 bg-blueprint-grid text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-extrabold uppercase tracking-widest">
            <Zap className="w-4 h-4" />
            Direct Contact
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold">
            Need an Electrician? Reach Sandeep Directly
          </h2>
          <p className="mt-4 text-slate-300 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            No waiting for form replies—call or message on WhatsApp for quick
            estimates, home inspections, or 24/7 emergency repairs.
          </p>

          {/* Primary Call & WhatsApp Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-sm sm:text-base hover:bg-amber-400 transition shadow-xl shadow-amber-500/20"
            >
              <Phone className="w-5 h-5" />
              Call +91 86838 61402
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm sm:text-base hover:bg-emerald-400 transition shadow-xl shadow-emerald-500/20"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Info Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5 text-left">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-700/80">
            <div className="w-10 h-10 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center mb-4">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Phone & WhatsApp</h3>
            <p className="mt-1 text-slate-300 text-sm">+91 86838 61402</p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-700/80">
            <div className="w-10 h-10 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Service Area</h3>
            <p className="mt-1 text-slate-300 text-sm">
              Residential & commercial visits across the city
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-700/80">
            <div className="w-10 h-10 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Working Hours</h3>
            <p className="mt-1 text-slate-300 text-sm">
              Mon–Sun: 8 AM – 9 PM (24/7 Emergencies)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
