import Link from "next/link";
import { SITE, ROOMS, waLink } from "@/lib/data";
import Art from "@/components/Art";

export const metadata = { title: "Rooms — Aphro Lodge & Events Center, Sowutuom Accra" };

export default function Rooms() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Stay with us</span>
          <h1>Our Rooms</h1>
          <p>
            Four room types at Sowutuom Hills, with published nightly rates from {SITE.rateFrom}
            {" "}(range {SITE.rateRange}). Exact rate depends on room and dates — enquire on
            WhatsApp and we will confirm right away.
          </p>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <div className="grid grid-2">
            {ROOMS.map((r) => (
              <article className="card" key={r.slug}>
                <Art tone={r.tone} label={r.name} note="Sample image — room photos coming soon" tall />
                <div className="card-body">
                  <span className="tag">{r.tagline}</span>
                  <h3>{r.name}</h3>
                  <p>{r.blurb}</p>
                  <div className="chips">
                    {r.features.slice(0, 5).map((f) => <span className="chip" key={f}>{f}</span>)}
                  </div>
                  <div className="spacer" />
                  <p className="price-line">From <span>{SITE.rateFrom}</span>/night · {r.price}</p>
                  <div className="card-actions">
                    <Link className="btn btn-ghost" href={`/rooms/${r.slug}`}>View room</Link>
                    <a className="btn btn-wa" href={waLink(`Hello Aphro Lodge, I am interested in the ${r.name}. Please share the rate and availability.`)} target="_blank" rel="noreferrer">
                      Enquire on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p style={{ color: "var(--muted)", marginTop: 26, maxWidth: 720 }}>
            All rooms include a private washroom, air conditioning, TV and free Wi-Fi, with
            courtyard parking and 24/7 access. Bed &amp; breakfast is available — ask when you book.
          </p>
        </div>
      </section>
    </>
  );
}
