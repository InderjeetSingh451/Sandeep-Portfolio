import React from "react";
import { Zap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs">
      <div className="h-1 w-full bg-hazard-stripe" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-white font-bold">
          <Zap className="w-4 h-4 text-amber-400" />
          Sandeep Electricals
        </div>
        <p>
          © {new Date().getFullYear()} Sandeep Electricals. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
