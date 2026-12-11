"use client";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { waLink } from "@/lib/data";

export default function Chrome({ children }) {
  const pathname = usePathname() || "";
  if (pathname.startsWith("/admin")) return <main>{children}</main>;
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <a
        className="wa-float"
        href={waLink("Hello Aphro Lodge, I would like to book a room.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        💬 WhatsApp us
      </a>
    </>
  );
}
