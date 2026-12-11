import "./globals.css";
import Chrome from "@/components/Chrome";
import { FAVICON, APPLE_ICON } from "@/lib/images";

export const metadata = {
  title: "Aphro Lodge & Events Center — Sowutuom, Accra",
  description:
    "Affordable hospitality at Sowutuom Hills, Accra. Clean, spacious & secure rooms from GH₵200/night, plus weddings, parties, conferences and training. Your Comfort, Our Priority.",
  icons: { icon: FAVICON, apple: APPLE_ICON },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
