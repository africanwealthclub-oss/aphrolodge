"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SITE, SEED, GALLERY } from "@/lib/data";
import { LOGO, LOGO_GOLD } from "@/lib/images";

const DEMO_EMAIL = "admin@aphrolodge.com";
const DEMO_PASS = "aphro2026";
const LS_KEY = "aphro-admin-v1";
const LS_AUTH = "aphro-admin-auth";

const SECTIONS = [
  { id: "overview", label: "Overview", icon: "▦" },
  { id: "rooms", label: "Rooms", icon: "🛏️" },
  { id: "bookings", label: "Bookings & Enquiries", icon: "📋" },
  { id: "events", label: "Events", icon: "🎉" },
  { id: "gallery", label: "Gallery", icon: "🖼️" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];
const STATUSES = ["new", "confirmed", "checked-in", "completed"];
const EVENT_STATUSES = ["new", "confirmed", "completed"];

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [pass, setPass] = useState(DEMO_PASS);
  const [loginError, setLoginError] = useState("");
  const [section, setSection] = useState("overview");
  const [moreOpen, setMoreOpen] = useState(false);
  const [data, setData] = useState(SEED);
  const [savedNote, setSavedNote] = useState("");

  useEffect(() => {
    try {
      if (localStorage.getItem(LS_AUTH) === "1") setAuthed(true);
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setData({ ...SEED, ...JSON.parse(raw) });
    } catch {}
  }, []);

  const persist = (next) => {
    setData(next);
    try { localStorage.setItem(LS_KEY, JSON.stringify(next)); } catch {}
    setSavedNote("Saved ✓");
    setTimeout(() => setSavedNote(""), 1800);
  };

  const login = (e) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === DEMO_EMAIL && pass === DEMO_PASS) {
      setAuthed(true);
      try { localStorage.setItem(LS_AUTH, "1"); } catch {}
    } else {
      setLoginError("Those details don't match the demo login. They are pre-filled for you — just tap Sign in.");
    }
  };

  const signOut = () => {
    setAuthed(false);
    setMoreOpen(false);
    try { localStorage.removeItem(LS_AUTH); } catch {}
  };

  const stats = useMemo(() => ({
    newBookings: data.bookings.filter((b) => b.status === "new").length,
    checkedIn: data.bookings.filter((b) => b.status === "checked-in").length,
    eventEnquiries: data.eventEnquiries.filter((e) => e.status === "new").length,
    roomsAvailable: data.rooms.filter((r) => r.available).length,
  }), [data]);

  if (!authed) {
    return (
      <div className="login-wrap">
        <form className="login-card" onSubmit={login}>
          <span className="logo-badge"><img src={LOGO} alt="Aphro Lodge logo" /></span>
          <h1>Aphro Lodge Admin</h1>
          <p>Demo dashboard — sign-in details are pre-filled.</p>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="pass">Password</label>
            <input id="pass" type="password" value={pass} onChange={(e) => setPass(e.target.value)} />
          </div>
          {loginError && <p style={{ color: "#B3261E", marginBottom: 14 }}>{loginError}</p>}
          <button className="btn btn-navy" type="submit" style={{ width: "100%", justifyContent: "center" }}>
            Sign in
          </button>
          <p style={{ marginTop: 16, marginBottom: 0 }}>
            <Link href="/" style={{ color: "var(--gold2)", fontWeight: 600 }}>← Back to website</Link>
          </p>
        </form>
      </div>
    );
  }

  const go = (id) => { setSection(id); setMoreOpen(false); };
  const current = SECTIONS.find((s) => s.id === section);

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <div className="brand">
          <span className="logo-badge" style={{ background: "transparent" }}><img src={LOGO_GOLD} alt="Aphro Lodge logo" style={{ objectFit: "contain" }} /></span>
          <span><b>Aphro Lodge</b><span>Admin dashboard</span></span>
        </div>
        {SECTIONS.map((s) => (
          <button key={s.id} className={`side-link${section === s.id ? " active" : ""}`} onClick={() => go(s.id)}>
            <span aria-hidden="true">{s.icon}</span> {s.label}
          </button>
        ))}
        <div className="side-foot">
          <Link className="side-link" href="/">🌐 View live site</Link>
          <button className="side-link" onClick={signOut}>↩ Sign out</button>
        </div>
      </aside>

      <div className="admin-main">
        <div className="admin-top">
          <h1>{current.label}</h1>
          <span className="sample-tag">Demo — sample data</span>
          {savedNote && <span style={{ color: "var(--wa)", fontWeight: 600 }}>{savedNote}</span>}
        </div>

        {section === "overview" && (
          <>
            <div className="stat-grid">
              <div className="stat"><div className="num">{stats.newBookings}</div><div className="lbl">New booking enquiries</div></div>
              <div className="stat"><div className="num">{stats.checkedIn}</div><div className="lbl">Guests checked in</div></div>
              <div className="stat"><div className="num">{stats.eventEnquiries}</div><div className="lbl">New event enquiries</div></div>
              <div className="stat"><div className="num">{stats.roomsAvailable}/{data.rooms.length}</div><div className="lbl">Room types available</div></div>
            </div>
            <div className="panel">
              <h2>Latest booking enquiries</h2>
              <BookingsTable data={data} persist={persist} limit={3} />
            </div>
            <div className="panel">
              <h2>Room availability</h2>
              {data.rooms.map((r) => (
                <div className="room-row" key={r.slug}>
                  <div className="grow"><b>{r.name}</b><div style={{ color: "var(--muted)", fontSize: ".92rem" }}>{r.rate} · {r.rateNote}</div></div>
                  <span className={`pill ${r.available ? "pill-confirmed" : "pill-completed"}`}>{r.available ? "Available" : "Unavailable"}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {section === "rooms" && (
          <div className="panel">
            <h2>Rooms, rates &amp; availability</h2>
            <p style={{ color: "var(--muted)", marginBottom: 8 }}>
              Published nightly range is {SITE.rateRange}. Set the exact rate per room type here —
              changes save on this device for the demo.
            </p>
            {data.rooms.map((r, i) => (
              <div className="room-row" key={r.slug}>
                <div className="grow">
                  <b>{r.name}</b>
                  <div style={{ color: "var(--muted)", fontSize: ".92rem" }}>{r.rateNote}</div>
                </div>
                <input
                  className="rate"
                  aria-label={`Rate for ${r.name}`}
                  value={r.rate}
                  onChange={(e) => {
                    const rooms = data.rooms.map((x, j) => (j === i ? { ...x, rate: e.target.value } : x));
                    persist({ ...data, rooms });
                  }}
                />
                <label className="toggle" aria-label={`Availability for ${r.name}`}>
                  <input
                    type="checkbox"
                    checked={r.available}
                    onChange={(e) => {
                      const rooms = data.rooms.map((x, j) => (j === i ? { ...x, available: e.target.checked } : x));
                      persist({ ...data, rooms });
                    }}
                  />
                  <span className="track" />
                </label>
                <span style={{ minWidth: 92 }}>{r.available ? "Available" : "Unavailable"}</span>
              </div>
            ))}
          </div>
        )}

        {section === "bookings" && (
          <div className="panel">
            <h2>Bookings &amp; enquiries</h2>
            <BookingsTable data={data} persist={persist} />
          </div>
        )}

        {section === "events" && (
          <div className="panel">
            <h2>Event enquiries</h2>
            <div style={{ overflowX: "auto" }}>
              <table className="tbl">
                <thead><tr><th>Ref</th><th>Client</th><th>Event</th><th>Date</th><th>Guests</th><th>Status</th></tr></thead>
                <tbody>
                  {data.eventEnquiries.map((ev, i) => (
                    <tr key={ev.id}>
                      <td>{ev.id}</td><td><b>{ev.name}</b></td><td>{ev.type}</td><td>{ev.date}</td><td>{ev.guests}</td>
                      <td>
                        <select
                          className="status-select"
                          value={ev.status}
                          onChange={(e) => {
                            const eventEnquiries = data.eventEnquiries.map((x, j) => (j === i ? { ...x, status: e.target.value } : x));
                            persist({ ...data, eventEnquiries });
                          }}
                        >
                          {EVENT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section === "gallery" && (
          <div className="panel">
            <h2>Gallery photos</h2>
            <p style={{ color: "var(--muted)", marginBottom: 16 }}>
              These show on the public gallery page. Sample panels are placeholders — swap in your
              real room and event photos at handover.
            </p>
            <div className="grid grid-3">
              {GALLERY.map((g) => (
                <figure className="gal-item" key={g.title}>
                  {g.kind === "real" ? (
                    <img src={g.src} alt={g.title} style={{ height: 170 }} />
                  ) : (
                    <div className={`art art-${g.tone}`} style={{ minHeight: 170 }}>
                      <span className="art-mark">AL</span>
                      <span><span className="art-label">{g.title}</span><span className="art-note">Sample image</span></span>
                    </div>
                  )}
                  <figcaption className="gal-cap"><b>{g.title}</b><span>{g.note}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {section === "settings" && (
          <div className="panel" style={{ maxWidth: 640 }}>
            <h2>Site settings</h2>
            {[
              ["phone", "Phone (display)"],
              ["whatsapp", "WhatsApp number (international, no +)"],
              ["location", "Location"],
              ["rateFrom", "Rooms from (e.g. GH₵200)"],
              ["rateRange", "Published rate range"],
              ["tagline", "Tagline"],
            ].map(([key, label]) => (
              <div className="field" key={key}>
                <label htmlFor={`set-${key}`}>{label}</label>
                <input
                  id={`set-${key}`}
                  value={data.settings[key]}
                  onChange={(e) => persist({ ...data, settings: { ...data.settings, [key]: e.target.value } })}
                />
              </div>
            ))}
            <button
              className="btn btn-ghost"
              onClick={() => persist(SEED)}
            >
              Reset demo data
            </button>
          </div>
        )}
      </div>

      <nav className="bottom-tabs" aria-label="Admin">
        {SECTIONS.slice(0, 4).map((s) => (
          <button key={s.id} className={section === s.id ? "active" : ""} onClick={() => go(s.id)}>
            <span className="tic" aria-hidden="true">{s.icon}</span>{s.label.split(" ")[0]}
          </button>
        ))}
        <button className={["gallery", "settings"].includes(section) ? "active" : ""} onClick={() => setMoreOpen(true)}>
          <span className="tic" aria-hidden="true">•••</span>More
        </button>
      </nav>

      {moreOpen && (
        <div className="more-sheet" onClick={() => setMoreOpen(false)}>
          <div className="more-card" onClick={(e) => e.stopPropagation()}>
            <h3>More</h3>
            <button className="more-link" onClick={() => go("gallery")}>🖼️ Gallery</button>
            <button className="more-link" onClick={() => go("settings")}>⚙️ Settings</button>
            <Link className="more-link" href="/">🌐 View live site</Link>
            <button className="more-link" onClick={signOut}>↩ Sign out</button>
            <button className="more-link" onClick={() => setMoreOpen(false)}>✕ Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

function BookingsTable({ data, persist, limit }) {
  const rows = limit ? data.bookings.slice(0, limit) : data.bookings;
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="tbl">
        <thead>
          <tr><th>Ref</th><th>Guest</th><th>Room</th><th>Check-in</th><th>Nights</th><th>Guests</th><th>Channel</th><th>Status</th></tr>
        </thead>
        <tbody>
          {rows.map((b) => {
            const i = data.bookings.findIndex((x) => x.id === b.id);
            return (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td><b>{b.guest}</b></td>
                <td>{b.room}</td>
                <td>{b.checkIn}</td>
                <td>{b.nights}</td>
                <td>{b.guests}</td>
                <td>{b.channel}</td>
                <td>
                  <select
                    className="status-select"
                    value={b.status}
                    onChange={(e) => {
                      const bookings = data.bookings.map((x, j) => (j === i ? { ...x, status: e.target.value } : x));
                      persist({ ...data, bookings });
                    }}
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
