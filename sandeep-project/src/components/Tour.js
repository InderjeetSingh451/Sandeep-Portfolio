"use client";

import { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { business, services, whatsappLink } from "@/data/business";
import { STOPS, stage } from "./house/state";
import { ChatIcon, PhoneIcon } from "./Icons";
import { playClick } from "./click";

gsap.registerPlugin(useGSAP, ScrollTrigger);
const Scene = dynamic(() => import("./house/Scene"), { ssr: false });
const LAST = STOPS.length - 1;
const byId = Object.fromEntries(services.map((s) => [s.id, s]));

// If 3D cannot run, the still picture of the house stays in place.
class Safe extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  const gl = document.createElement("canvas").getContext("webgl2");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return Boolean(gl);
}

export default function Tour() {
  const root = useRef(null);
  const rail = useRef(null);
  const touched = useRef(false);
  const [on, setOn] = useState(false);
  const [index, setIndex] = useState(0);
  const [run3D, setRun3D] = useState(false);
  const [still, setStill] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  function power(next) {
    stage.power = next;
    stage.powerAt = performance.now();
    setOn(next);
  }

  useEffect(() => {
    stage.calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = requestAnimationFrame(() => (hasWebGL() ? setRun3D(true) : setStill(true)));
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      stage.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      stage.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    watcher.observe(root.current);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("pointermove", move);
      watcher.disconnect();
    };
  }, []);

  // on phones the menu is a sideways strip: keep the current service in sight
  useEffect(() => {
    const strip = rail.current;
    const chip = strip.children[index - 1];
    if (chip) strip.scrollTo({ left: chip.offsetLeft - (strip.clientWidth - chip.clientWidth) / 2, behavior: "smooth" });
  }, [index]);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        stage.progress = self.progress * LAST;
        setIndex(Math.round(stage.progress));
        // scrolling past the switch turns the power on too
        if (!touched.current && stage.progress > 0.25) {
          touched.current = true;
          power(true);
        }
      },
    });
  });

  function flip() {
    touched.current = true;
    playClick(!on);
    power(!on);
  }

  function goTo(id) {
    const i = STOPS.findIndex((s) => s.id === id);
    const box = root.current.getBoundingClientRect();
    const top = box.top + window.scrollY + (i / LAST) * (box.height - window.innerHeight);
    window.dispatchEvent(new CustomEvent("tour:go", { detail: top }));
  }

  return (
    <section className="tour" ref={root} id="services" style={{ "--stops": LAST }} data-on={on}>
      <span id="first-service" className="first-service" />
      <div className="tour-view">
        <div className="tour-canvas" data-ready={ready} data-still={still}>
          {run3D && (
            <Safe onFail={() => setStill(true)}>
              <Scene active={visible} onPick={goTo} onReady={() => setReady(true)} />
            </Safe>
          )}
        </div>
        {!ready && !still && <p className="loading"><i />Loading the 3D house</p>}
        <div className="tour-shade" aria-hidden="true" />

        <div className="intro" data-show={index === 0}>
          <h1>
            {business.name}
            <span>Electrician in {business.city}, {business.state}</span>
          </h1>
          <p>Wiring, repairs and complete fitting for homes, shops, offices and factories.</p>
          <div className="actions">
            <a className="btn btn-sun" href={business.phoneLink}><PhoneIcon /> Call {business.phonePretty}</a>
            <a className="btn btn-line" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><ChatIcon /> WhatsApp</a>
          </div>
          <div className="switch-row">
            <button type="button" role="switch" aria-checked={on} aria-label="House power" className="plate" onClick={flip}>
              <span className="rocker"><i /></span>
            </button>
            <p>{on ? "Power is on. Scroll to go inside." : "Press the switch to power the house."}</p>
          </div>
        </div>

        {STOPS.slice(1).map((stop, i) => {
          const s = byId[stop.id];
          return (
            <article key={stop.id} className="stop" data-show={index === i + 1} style={{ "--tone": s.tone }}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
              <ul>{s.jobs.map((job) => <li key={job}>{job}</li>)}</ul>
              <a className="btn btn-tone" href={whatsappLink(`Hi Sandeep, I need help with: ${s.title}.`)} target="_blank" rel="noopener noreferrer"><ChatIcon /> Ask about this</a>
            </article>
          );
        })}

        <a className="skip" href="#about">Skip the tour <span aria-hidden="true">↓</span></a>

        <nav ref={rail} className="rail" aria-label="Services in the house" data-show={index > 0}>
          {STOPS.slice(1).map((stop, i) => (
            <button key={stop.id} type="button" aria-current={index === i + 1 ? "true" : undefined} onClick={() => goTo(stop.id)} style={{ "--tone": byId[stop.id].tone }}>
              {byId[stop.id].label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
