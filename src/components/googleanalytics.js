import { useEffect } from "react";

export default function GoogleAnalytics({ trackingId }) {
  useEffect(() => {
    if (!["hcitech.org", "www.hcitech.org"].includes(window.location.hostname)) return;
    if (!trackingId || document.getElementById("ga-script")) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    // GA4 Enhanced Measurement tracks history changes. Read document.title
    // on each view instead of pinning the first page's title to the session.
    window.gtag("config", trackingId);

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
    script.id = "ga-script";
    document.head.appendChild(script);
  }, [trackingId]);

  return null;
}
