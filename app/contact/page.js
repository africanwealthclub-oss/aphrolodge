"use client";
import { useState } from "react";
import { SITE, ROOMS, waLink } from "@/lib/data";
import { BUILDING } from "@/lib/images";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    type: "Room booking",
    room: ROOMS[1].name,
    checkIn: "",
    nights: 1,
    guests: 2,
    message: "",
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const lines = [
      `Hello Aphro Lodge, my name is ${form.name || "—"}.`,
      `Enquiry: ${form.type}${form.type === "Room booking" ? ` — ${form.room}` : ""}`,
      form.checkIn ? `Date: ${form.checkIn}` : null,
      form.type === "Room booking" ? `Nights: ${form.nights} · Guests: ${form.guests}` : `Guests: ${form.guests}`,
      form.message ? `Note: ${form.message}` : null,
      "Please share availability and the rate. Thank you.",
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank");
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${SITE.coords.lat},${SITE.coords.lng}`;

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Contact &amp; book</span>
          <h1>Book Direct, Rest Easy</h1>
          <p>
            The fastest way to reach us is WhatsApp — {SITE.phoneDisplay}. Send the form and it
            opens straight into a WhatsApp chat with your details filled in.
          </p>
        </div>
      </section>
      <section className="block">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <form className="form-card" onSubmit={submit}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: 18 }}>Send an enquiry</h2>
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" value={form.name} onChange={set("name")} placeholder="e.g. Ama Serwaa" required />
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="type">Enquiry type</label>
                <select id="type" value={form.type} onChange={set("type")}>
                  <option>Room booking</option>
                  <option>Wedding</option>
                  <option>Party / celebration</option>
                  <option>Mini conference</option>
                  <option>Cake &amp; sugarcraft training</option>
                  <option>Catering training</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="room">Room type</label>
                <select id="room" value={form.room} onChange={set("room")} disabled={form.type !== "Room booking"}>
                  {ROOMS.map((r) => <option key={r.slug}>{r.name}</option>)}
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="checkIn">Date</label>
                <input id="checkIn" type="date" value={form.checkIn} onChange={set("checkIn")} />
              </div>
              <div className="field">
                <label htmlFor="nights">Nights</label>
                <input id="nights" type="number" min="1" max="60" value={form.nights} onChange={set("nights")} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="guests">Guests</label>
              <input id="guests" type="number" min="1" max="500" value={form.guests} onChange={set("guests")} />
            </div>
            <div className="field">
              <label htmlFor="message">Anything else?</label>
              <textarea id="message" rows="3" value={form.message} onChange={set("message")} placeholder="Arrival time, breakfast, event details…" />
            </div>
            <button className="btn btn-wa" type="submit" style={{ width: "100%", justifyContent: "center" }}>
              💬 Send via WhatsApp
            </button>
            <p style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: 12 }}>
              Rooms from {SITE.rateFrom}/night · published range {SITE.rateRange} · exact rate confirmed on WhatsApp.
            </p>
          </form>

          <div className="contact-rows">
            <div className="contact-row">
              <span className="ic">💬</span>
              <div>
                <b>WhatsApp &amp; calls</b>
                <p>{SITE.phoneDisplay} — booking, events and training enquiries, 24/7 access.</p>
                <p style={{ marginTop: 8, display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <a className="btn btn-wa" style={{ padding: ".55rem 1.1rem" }} href={waLink("Hello Aphro Lodge, I would like to make an enquiry.")} target="_blank" rel="noreferrer">Chat now</a>
                  <a className="btn btn-ghost" style={{ padding: ".55rem 1.1rem" }} href={`tel:+${SITE.whatsapp}`}>Call us</a>
                </p>
              </div>
            </div>
            <div className="contact-row">
              <span className="ic">✉️</span>
              <div>
                <b>Email us</b>
                <p>Prefer email? Write to us and we will reply with availability and rates.</p>
                <p style={{ marginTop: 8 }}>
                  <a className="btn btn-ghost" style={{ padding: ".55rem 1.1rem" }} href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </p>
              </div>
            </div>
            <div className="contact-row">
              <span className="ic">📍</span>
              <div>
                <b>Find us</b>
                <p>{SITE.location}<br />{SITE.locationNote}, Ga Central, Greater Accra.</p>
                <p style={{ marginTop: 8 }}>
                  <a className="btn btn-navy" style={{ padding: ".55rem 1.1rem" }} href={mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps</a>
                </p>
              </div>
            </div>
            <div className="contact-row">
              <span className="ic">📷</span>
              <div>
                <b>Follow along</b>
                <p>Rooms, events and training updates on Instagram and Facebook.</p>
                <p style={{ marginTop: 8 }}>
                  <a className="btn btn-ghost" style={{ padding: ".55rem 1.1rem" }} href="https://www.instagram.com/aphrolodge/" target="_blank" rel="noreferrer">@aphrolodge on Instagram</a>
                </p>
              </div>
            </div>
            <img src={BUILDING} alt="Aphro Lodge building" style={{ borderRadius: "var(--radius)", boxShadow: "var(--shadow)" }} />
          </div>
        </div>
      </section>
    </>
  );
}
