import { SITE, EVENTS, waLink } from "@/lib/data";
import Art from "@/components/Art";

export const metadata = { title: "Events & Training — Aphro Lodge & Events Center, Sowutuom Accra" };

export default function Events() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Events centre</span>
          <h1>Events &amp; Training</h1>
          <p>
            Comfort • Elegance • Memorable Moments. Host your wedding, party or mini conference
            at Sowutuom Hills — and put your guests up in our rooms upstairs.
          </p>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <div className="grid grid-3">
            {EVENTS.map((e) => (
              <article className="card" key={e.slug}>
                <Art tone={e.tone} label={e.name} note="Sample image" tall />
                <div className="card-body">
                  <h3>{e.name}</h3>
                  <p>{e.text}</p>
                  <div className="spacer" />
                  <p className="price-line">Price on enquiry</p>
                  <div className="card-actions">
                    <a className="btn btn-wa" href={waLink(`Hello Aphro Lodge, I would like to enquire about ${e.name.toLowerCase()} at your events centre. Please share details and pricing.`)} target="_blank" rel="noreferrer">
                      Enquire on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
            <article className="card" style={{ background: "var(--navy)", color: "#fff" }}>
              <div className="card-body" style={{ justifyContent: "center", padding: 30 }}>
                <span className="eyebrow">Planning something?</span>
                <h3 style={{ color: "#fff", fontSize: "1.6rem" }}>Tell us your date</h3>
                <p style={{ color: "#D7E4F2" }}>
                  Share your event type, date and guest count on WhatsApp and we will come back
                  with availability and a price. Rooms for guests can be arranged together.
                </p>
                <div className="card-actions">
                  <a className="btn btn-gold" href={waLink("Hello Aphro Lodge, I am planning an event and would like to check your events centre availability.")} target="_blank" rel="noreferrer">
                    💬 {SITE.phoneDisplay}
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
