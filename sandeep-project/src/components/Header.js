"use client";

import { useEffect, useRef, useState } from "react";
import { business, whatsappLink } from "@/data/business";
import { ChatIcon, PhoneIcon } from "./Icons";

const links = [
  ["#first-service", "Services"],
  ["#about", "About"],
  ["#how", "How it works"],
  ["#message", "Contact"],
  ["#questions", "Questions"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const bar = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current.focus();
    };
    const outside = (e) => {
      if (!bar.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="top" ref={bar} data-open={open}>
      <a className="brand" href="#services" onClick={close}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M14 1 4 14h6l-2 9L19 10h-7z" fill="currentColor" /></svg>
        {business.name}
      </a>
      <nav id="main-menu" aria-label="Main">
        {links.map(([href, name]) => <a key={href} href={href} onClick={close}>{name}</a>)}
        <div className="menu-contact">
          <a className="btn btn-sun" href={business.phoneLink}><PhoneIcon /> {business.phonePretty}</a>
          <a className="btn btn-line" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><ChatIcon /> WhatsApp</a>
        </div>
      </nav>
      <a className="top-call" href={business.phoneLink}><PhoneIcon /> {business.phonePretty}</a>
      <button ref={toggle} type="button" className="burger" aria-expanded={open} aria-controls="main-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <i /><i /><i />
      </button>
    </header>
  );
}
