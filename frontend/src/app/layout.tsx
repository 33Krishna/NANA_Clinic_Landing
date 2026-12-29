import type { Metadata } from "next";
import Script from "next/script";
import Providers from "./providers";
import "../index.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nanahearing.com"),
  title: "German Digital hearing aid | Invisible & Best service facility",
  description:
    "Best hearing aid machine | tiny & affordable - price starts 11000/- | Home visit facility. Call 7205454269",
  authors: [{ name: "NANA Hearing Clinic" }],
  icons: {
    icon: [
      { url: "/images/ear-listing-logo.jpg", type: "image/png" },
    ],
  },
  openGraph: {
    title:
      "Best Invisible Hearing Aid Clinic, Professional Consultation with Premium Service.",
    description:
      "German technology Rechargeable hearing aid options with easy EMI options, Exchange offer, Bluetooth technology for hearing problems.",
    images: ["https://www.nanahearing.com/images/og-favicon-image.jpg"],
    url: "https://www.nanahearing.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-22YCPSZZ7D"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-22YCPSZZ7D');
          `}
        </Script>
      </head>
      <body>
        <Providers>{children}</Providers>
        {/* Hidden preview image preserved from original index.html */}
        <img
          src="https://www.nanahearing.com/images/Google-preview.jpg"
          alt="NANA Hearing Clinic - German Digital Hearing Aids"
          style={{ display: "none" }}
        />
      </body>
    </html>
  );
}
