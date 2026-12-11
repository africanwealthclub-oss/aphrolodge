import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE, ROOMS, waLink } from "@/lib/data";
import Art from "@/components/Art";

export function generateStaticParams() {
  return ROOMS.map((r) => ({ slug: r.slug }));
}

export default async function RoomDetail({ params }) {
  const { slug } = await params;
  const room = ROOMS.find((r) => r.slug === slug);
  if (!room) notFound();
  const others = ROOMS.filter((r) => r.slug !== slug);
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">{room.tagline}</span>
          <h1>{room.name}</h1>
          <p>{room.blurb}</p>
        </div>
      </section>
      <section className="block">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <Art tone={room.tone} label={room.name} note="Sample image — your room photos go here" tall />
            <div className="grid grid-2" style={{ marginTop: 18 }}>
              <Art tone="blue" label="Washroom" note="Sample image" />
              <Art tone="gold" label="Lounge corner" note="Sample image" />
            </div>
          </div>
          <div className="form-card">
            <span className="eyebrow">Nightly rate</span>
            <h2 style={{ fontSize: "2rem", margin: ".4rem 0" }}>
              From {SITE.rateFrom}<span style={{ fontSize: "1rem", color: "var(--muted)" }}>/night</span>
            </h2>
            <p style={{ color: "var(--muted)" }}>
              Published rates run {SITE.rateRange} depending on room type. This room is{" "}
              <b>{room.price.toLowerCase()}</b> — message us for the exact rate for your dates.
            </p>
            <h3 style={{ margin: "22px 0 10px" }}>In this room</h3>
            <ul className="tick-list" style={{ marginTop: 0 }}>
              {room.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <div style={{ display: "grid", gap: 12, marginTop: 26 }}>
              <a className="btn btn-wa" style={{ justifyContent: "center" }} href={waLink(`Hello Aphro Lodge, I would like to book the ${room.name}. Please share the rate and availability for my dates.`)} target="_blank" rel="noreferrer">
                💬 Book this room on WhatsApp
              </a>
              <a className="btn btn-ghost" style={{ justifyContent: "center" }} href={`tel:+${SITE.whatsapp}`}>
                Call {SITE.phoneDisplay}
              </a>
            </div>
            <p style={{ color: "var(--muted)", fontSize: ".92rem", marginTop: 16 }}>
              {SITE.location} · {SITE.locationNote} · 24/7 access · Courtyard parking
            </p>
          </div>
        </div>
      </section>
      <section className="block tint">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">More rooms</span>
            <h2>You may also like</h2>
          </div>
          <div className="grid grid-3">
            {others.map((r) => (
              <article className="card" key={r.slug}>
                <Art tone={r.tone} label={r.name} note="Sample image" />
                <div className="card-body">
                  <h3>{r.name}</h3>
                  <p>{r.tagline} · {r.bed}</p>
                  <div className="spacer" />
                  <div className="card-actions">
                    <Link className="btn btn-ghost" href={`/rooms/${r.slug}`}>View room</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
