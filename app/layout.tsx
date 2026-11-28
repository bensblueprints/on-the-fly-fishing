import type { Metadata } from "next";
import { Playfair_Display, Raleway } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  title: "On The Fly Fishing Charters — Mako Shark Fly Fishing | San Diego, CA",
  description:
    "Premier mako shark fly fishing charters out of San Diego's Mission Bay. Captain Dave Trimble and crew offer world-class shark and offshore fishing experiences aboard custom vessels.",
  keywords: [
    "mako shark fly fishing",
    "San Diego fishing charter",
    "shark fishing San Diego",
    "offshore fishing San Diego",
    "fly fishing charter",
    "Captain Dave Trimble",
    "Mission Bay fishing",
    "Dana Landing",
  ],
  openGraph: {
    title: "On The Fly Fishing Charters — Mako Shark Fly Fishing",
    description:
      "Premier mako shark fly fishing charters out of San Diego's Mission Bay.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${raleway.variable} h-full antialiased`}
    >
      <head>
        <script
          id="peek-booking-config"
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(config) {
  window._peekConfig = config || {};
  var idPrefix = 'peek-book-button';
  var id = idPrefix+'-js'; if (document.getElementById(id)) return;
  var head = document.getElementsByTagName('head')[0];
  var el = document.createElement('script'); el.id = id;
  var date = new Date; var stamp = date.getMonth()+"-"+date.getDate();
  var basePath = "https://js.peek.com";
  el.src = basePath + "/widget_button.js?ts="+stamp;
  head.appendChild(el); id = idPrefix+'-css'; el = document.createElement('link'); el.id = id;
  el.href = basePath + "/widget_button.css?ts="+stamp;
  el.rel="stylesheet"; el.type="text/css"; head.appendChild(el);
})({key: 'e093d719-2613-4a7c-b958-7b9039203c36'});`,
          }}
        />
      </head>
      <body className="grain min-h-full flex flex-col">{children}</body>
    </html>
  );
}
