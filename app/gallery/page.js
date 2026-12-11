import { GALLERY, waLink } from "@/lib/data";
import Art from "@/components/Art";

export const metadata = { title: "Gallery — Aphro Lodge & Events Center, Sowutuom Accra" };

export default function Gallery() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Gallery</span>
          <h1>Inside Aphro Lodge</h1>
          <p>A look at the lodge at Sowutuom Hills. More photos from our rooms and events are on the way — follow @aphrolodge on Instagram for the latest.</p>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <div className="grid grid-3">
            {GALLERY.map((g) => (
              <figure className="gal-item" key={g.title}>
                {g.kind === "real" ? (
                  <img src={g.src} alt={g.title} />
                ) : (
                  <Art tone={g.tone} label={g.title} note="Sample image" />
                )}
                <figcaption className="gal-cap">
                  <b>{g.title}</b>
                  <span>{g.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="cta-band" style={{ marginTop: 40 }}>
            <div className="grow">
              <h2>Come and see it in person</h2>
              <p>Message us on WhatsApp to book a room or view the events centre.</p>
            </div>
            <a className="btn btn-wa" href={waLink("Hello Aphro Lodge, I would like to book a room / view the events centre.")} target="_blank" rel="noreferrer">
              💬 WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
