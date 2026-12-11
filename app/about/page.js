import Link from "next/link";
import { SITE, waLink } from "@/lib/data";
import { BUILDING } from "@/lib/images";

export const metadata = { title: "About — Aphro Lodge & Events Center, Sowutuom Accra" };

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">About us</span>
          <h1>Affordable Hospitality</h1>
          <p>{SITE.tagline} — that is the promise behind everything at Aphro Lodge &amp; Events Center.</p>
        </div>
      </section>
      <section className="block paper">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Sowutuom Hills, Accra</span>
            <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.4rem)", margin: ".45rem 0 .7rem" }}>
              Where luxury meets comfort
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "1.05rem" }}>
              Aphro Lodge &amp; Events Center sits at Sowutuom Hills in Accra, near Heavenly
              Church — a calm corner of the city where guests can rest well without paying
              city-centre prices. Clean, spacious &amp; secure rooms, a friendly reception,
              and 24/7 access come as standard.
            </p>
            <p style={{ color: "var(--muted)", fontSize: "1.05rem", marginTop: 14 }}>
              Beyond the rooms, our restaurant serves delicious meals, our events centre hosts weddings, parties and mini conferences,
              and we run hands-on cake, sugarcraft and catering training for people building
              skills and businesses of their own.
            </p>
            <ul className="tick-list">
              <li>Rooms from {SITE.rateFrom}/night — Semi Standard to Executive</li>
              <li>Bed &amp; breakfast, free Wi-Fi, courtyard parking</li>
              <li>Events hall set for dining and celebrations</li>
              <li>Book direct on WhatsApp: {SITE.phoneDisplay}</li>
            </ul>
            <div style={{ marginTop: 26, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-wa" href={waLink("Hello Aphro Lodge, I would like to book a room.")} target="_blank" rel="noreferrer">💬 Book on WhatsApp</a>
              <Link className="btn btn-ghost" href="/rooms">See our rooms</Link>
            </div>
          </div>
          <img className="building-img" src={BUILDING} alt="Aphro Lodge building at Sowutuom Hills" />
        </div>
      </section>
    </>
  );
}
