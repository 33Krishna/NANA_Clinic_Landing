"use client";

import React, { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

const FB_PIXEL_ID = "2371832499868359";

const FacebookPixel = () => {
  const pathname = usePathname();
  const initializedRef = useRef(false);
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (!initializedRef.current) {
      // Wait for next/script inline snippet to initialize the pixel once.
      initializedRef.current = true;
      lastTrackedPathRef.current = pathname;
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.fbq &&
      pathname &&
      lastTrackedPathRef.current !== pathname
    ) {
      lastTrackedPathRef.current = pathname;
      window.fbq("track", "PageView");
    }
  }, [pathname]);

  return (
    <>
      <Script id="facebook-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${FB_PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=813977738046298&ev=PageView&noscript=1"
          alt="Facebook Pixel"
        />
      </noscript>
    </>
  );
};

export default FacebookPixel;
