import Link from "next/link";
import { SITE, ROOMS, AMENITIES, EVENTS, waLink } from "@/lib/data";
import Photo from "@/components/Photo";
import { BUILDING } from "@/lib/images";
import Icon from "@/components/Icons";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-in">
          <div>
          <span className="eyebrow">Sowutuom Hills · Accra</span>
          <h1>Your Comfort, <em>Our Priority</em></h1>
          <p className="lead">
            Affordable hospitality in the heart of Sowutuom — clean, spacious &amp; secure
            rooms, warm Ghanaian welcome, and an events centre for your biggest days.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-wa" href={waLink("Hello Aphro Lodge, I would like to book a room. Please share availability and rates.")} target="_blank" rel="noreferrer">
              💬 Book on WhatsApp
            </a>
            <Link className="btn btn-outline" href="/rooms">See our rooms</Link>
          </div>
          <div className="hero-facts">
            <span className="hero-fact">Rooms from <b>{SITE.rateFrom}/night</b></span>
            <span className="hero-fact"><b>24/7</b> access</span>
            <span className="hero-fact">Near <b>Heavenly Church</b>, Sowutuom</span>
            <span className="hero-fact">Free <b>Wi-Fi</b> &amp; parking</span>
          </div>
          </div>
          <figure className="hero-photo">
            <img src={BUILDING} alt="Aphro Lodge building at Sowutuom Hills, Accra" />
            <figcaption>Aphro Lodge &amp; Events Center — Sowutuom Hills, Accra</figcaption>
          </figure>
        </div>
      </section>

      <section className="block paper">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Welcome to Aphro Lodge</span>
            <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.5rem)", margin: ".45rem 0 .7rem" }}>
              Affordable luxury at Sowutuom Hills
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "1.05rem" }}>
              Whether you are visiting family, in Accra for business, or planning a celebration,
              Aphro Lodge &amp; Events Center gives you a comfortable room, a friendly reception
              and space to gather — without the city-centre price tag.
            </p>
            <ul className="tick-list">
              <li>Four room types, from Semi Standard to Executive</li>
              <li>Published nightly rates from {SITE.rateFrom} — enquire for your dates</li>
              <li>Events centre for weddings, parties and mini conferences</li>
              <li>Restaurant serving delicious meals, plus cake, sugarcraft and catering training on site</li>
            </ul>
            <div style={{ marginTop: 26, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="btn btn-navy" href="/about">About the lodge</Link>
              <Link className="btn btn-ghost" href="/events">Plan an event</Link>
            </div>
          </div>
          <Photo src={ROOMS[1].img} alt="Comfortable guest room with sofa" tall />
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Stay with us</span>
            <h2>Rooms for every traveller</h2>
            <p>
              Nightly rates from {SITE.rateFrom} (published range {SITE.rateRange}).
              Message us on WhatsApp for the exact rate for your room and dates.
            </p>
          </div>
          <div className="grid grid-4">
            {ROOMS.map((r) => (
              <article className="card" key={r.slug}>
                <Photo src={r.img} alt={r.name} />
                <div className="card-body">
                  <span className="tag">{r.tagline}</span>
                  <h3>{r.name}</h3>
                  <p>{r.blurb}</p>
                  <div className="chips">
                    <span className="chip">{r.bed}</span>
                    <span className="chip">AC</span>
                    <span className="chip">Free Wi-Fi</span>
                  </div>
                  <div className="spacer" />
                  <p className="price-line">From <span>{SITE.rateFrom}</span>/night · {r.price}</p>
                  <div className="card-actions">
                    <Link className="btn btn-ghost" href={`/rooms/${r.slug}`}>View room</Link>
                    <a className="btn btn-wa" href={waLink(`Hello Aphro Lodge, I am interested in the ${r.name}. Please share the rate and availability.`)} target="_blank" rel="noreferrer">
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block tint">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">At the lodge</span>
            <h2>Everything you need, taken care of</h2>
            <p>Comfort • Elegance • Memorable Moments — the little things, done properly.</p>
          </div>
          <div className="grid grid-4">
            {AMENITIES.map((a) => (
              <div className="amen" key={a.title}>
                <div className="ic"><Icon name={a.icon} /></div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block paper">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Events centre</span>
            <h2>Celebrate, meet and learn with us</h2>
            <p>Weddings, parties and mini conferences — plus hands-on cake, sugarcraft and catering training.</p>
          </div>
          <div className="grid grid-3">
            {EVENTS.slice(0, 3).map((e) => (
              <article className="card" key={e.slug}>
                <Photo src={e.img} alt={e.name} />
                <div className="card-body">
                  <h3>{e.name}</h3>
                  <p>{e.text}</p>
                  <div className="spacer" />
                  <p className="price-line">Price on enquiry</p>
                  <div className="card-actions">
                    <a className="btn btn-wa" href={waLink(`Hello Aphro Lodge, I would like to enquire about ${e.name.toLowerCase()} at your events centre.`)} target="_blank" rel="noreferrer">
                      Enquire on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 26 }}>
            <Link className="btn btn-navy" href="/events">All events &amp; training →</Link>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="cta-band">
            <div className="grow">
              <span className="eyebrow">Book direct &amp; save</span>
              <h2>Rooms from {SITE.rateFrom} a night</h2>
              <p>
                Skip the booking sites. Message us on WhatsApp for availability and the best
                rate — {SITE.phoneDisplay}. We reply as fast as we can, day or night.
              </p>
            </div>
            <a className="btn btn-wa" href={waLink("Hello Aphro Lodge, I would like to book a room. Please share availability and rates.")} target="_blank" rel="noreferrer">
              💬 Chat on WhatsApp
            </a>
            <a className="btn btn-outline" href={`tel:+${SITE.whatsapp}`}>Call {SITE.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
