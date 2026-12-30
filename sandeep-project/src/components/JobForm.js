"use client";

import { useState } from "react";
import { services, whatsappLink } from "@/data/business";
import { ChatIcon } from "./Icons";

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="choices">
        {options.map((option) => (
          <label key={option}>
            <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function JobForm() {
  const [service, setService] = useState(services[0].title);
  const [place, setPlace] = useState("Home");
  const [material, setMaterial] = useState("Not sure yet");
  const [note, setNote] = useState("");

  const message = [
    "Hi Sandeep, I need an electrician.",
    `Work: ${service}`,
    `Place: ${place}`,
    `Material: ${material}`,
    note.trim() && `Details: ${note.trim()}`,
  ].filter(Boolean).join("\n");

  return (
    <div className="job">
      <div className="job-fields">
        <label className="field" htmlFor="job-service">
          What needs doing?
          <select id="job-service" value={service} onChange={(e) => setService(e.target.value)}>
            {services.map((s) => <option key={s.id}>{s.title}</option>)}
          </select>
        </label>
        <Choice legend="Where is it?" name="place" options={["Home", "Shop", "Office", "Factory"]} value={place} onChange={setPlace} />
        <Choice legend="Who gets the material?" name="material" options={["I have it", "Please bring it", "Not sure yet"]} value={material} onChange={setMaterial} />
        <label className="field" htmlFor="job-note">
          Anything else? (optional)
          <textarea id="job-note" rows={3} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Example: kitchen fan stopped yesterday" />
        </label>
      </div>
      <div className="job-preview">
        <p className="bubble">{message}</p>
        <a className="btn btn-main" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
          <ChatIcon /> Open in WhatsApp
        </a>
        <p className="small">You can edit the message before you send it.</p>
      </div>
    </div>
  );
}
