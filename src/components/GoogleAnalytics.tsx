'use client';

import Script from 'next/script';

/**
 * Google Analytics 4 (GA4) Configuration Slot
 * Set NEXT_PUBLIC_GA_ID (e.g., G-ABC123XYZ0) in your environment / GitHub Actions secrets
 * to enable live analytics tracking on GitHub Pages.
 */
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';
const IS_VALID_GA_ID =
  /^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID) && GA_MEASUREMENT_ID !== 'G-XXXXXXXXXX';

export function GoogleAnalytics() {
  if (!IS_VALID_GA_ID) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="zona-sumba-ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            page_path: window.location.pathname,
          });
        `}
      </Script>
    </>
  );
}
