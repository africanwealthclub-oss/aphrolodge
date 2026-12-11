import Link from "next/link";
import { SITE, waLink } from "@/lib/data";
import { LOGO_GOLD } from "@/lib/images";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <span className="logo-badge" style={{ background: "transparent" }}><img src={LOGO_GOLD} alt="Aphro Lodge logo" style={{ objectFit: "contain" }} /></span>
              <span>
                <span className="brand-name" style={{ color: "#fff" }}>Aphro Lodge</span>
                <span className="brand-sub" style={{ display: "block" }}>&amp; Events Center</span>
              </span>
            </div>
            <p>{SITE.tagline}. {SITE.subTagline} at Sowutuom Hills, Accra — clean, spacious &amp; secure rooms, plus an events centre for weddings, parties and conferences.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/rooms">Rooms &amp; rates</Link>
            <Link href="/events">Events &amp; training</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact &amp; book</Link>
          </div>
          <div>
            <h4>Find us</h4>
            <p>{SITE.location}<br />{SITE.locationNote}</p>
            <a href={`tel:+${SITE.whatsapp}`}>Call: {SITE.phoneDisplay}</a>
            <a href={waLink("Hello Aphro Lodge, I would like to make an enquiry.")} target="_blank" rel="noreferrer">WhatsApp us</a>
            <a href="https://www.instagram.com/aphrolodge/" target="_blank" rel="noreferrer">Instagram @aphrolodge</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Aphro Lodge &amp; Events Center, Sowutuom, Accra.</span>
          <span>Rooms from {SITE.rateFrom}/night · 24/7 access</span>
        </div>
      </div>
    </footer>
  );
}
