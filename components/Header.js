"use client";
import { useState } from "react";
import Link from "next/link";
import { SITE, waLink } from "@/lib/data";
import { LOGO } from "@/lib/images";

const LINKS = [
  ["/", "Home"],
  ["/rooms", "Rooms"],
  ["/events", "Events"],
  ["/gallery", "Gallery"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-in">
        <Link href="/" style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span className="logo-badge"><img src={LOGO} alt="Aphro Lodge logo" /></span>
          <span>
            <span className="brand-name">Aphro Lodge</span>
            <span className="brand-sub" style={{ display: "block" }}>&amp; Events Center</span>
          </span>
        </Link>
        <nav className="main-nav">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
          <a className="btn btn-wa header-cta" href={waLink("Hello Aphro Lodge, I would like to book a room.")} target="_blank" rel="noreferrer">
            Book on WhatsApp
          </a>
        </nav>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      </div>
      <nav className={`mobile-nav${open ? " open" : ""}`}>
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        <a href={waLink("Hello Aphro Lodge, I would like to book a room.")} target="_blank" rel="noreferrer">
          Book on WhatsApp — {SITE.phoneDisplay}
        </a>
      </nav>
    </header>
  );
}
