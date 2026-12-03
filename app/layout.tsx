import type { Metadata, Viewport } from "next";
import "./globals.css";
import { me } from "@/content/me";
import { THEME_COLOR, themeScript } from "@/lib/theme-script";

export const metadata: Metadata = {
  title: `${me.name} — ${me.role}`,
  description: me.metaDescription,
  openGraph: {
    title: `${me.name} — ${me.role}`,
    description: me.metaDescription,
    type: "website",
    locale: "en_US",
  },
};

// The theme colour tints the browser chrome on a phone; the inline theme
// script swaps it when the dark board is saved. No scale limit is set,
// so the page stays pinch-zoomable.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: THEME_COLOR.light,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The theme script sets data-theme before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* SF Pro comes from the system font stack in globals.css; no web
          font is downloaded. */}
      <body className="font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
