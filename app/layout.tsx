import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/registry/default/tokens/tokens.css";
import { openingScript } from "./spellwork/home/opening-script";
import { site, siteOrigin } from "./site";
import "./globals.css";

const still = "/social/og-image.png";
const gif = "/social/og-animated.gif";
const poster = "/social/og-animated-poster.png";
const alt =
  "Wizardcn: UI components, under a spell. A letter sealed in burgundy wax on a desk at night, under the shadow of an owl.";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: site.title,
  description: site.description,
  icons: {
    icon: { url: "/spellwork/art/wizardcn-mark.svg", type: "image/svg+xml" },
    apple: { url: "/spellwork/art/wizardcn-touch.png", sizes: "180x180" },
  },
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    siteName: site.name,
    images: [
      { url: still, width: 1200, height: 630, type: "image/png", alt },
      { url: gif, width: 1200, height: 630, type: "image/gif", alt },
    ],
    videos: [
      {
        url: `${siteOrigin}/social/og-animated.mp4`,
        width: 1200,
        height: 630,
        type: "video/mp4",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [{ url: poster, alt }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: openingScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
