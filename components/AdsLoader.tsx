import Script from "next/script";
import { ADSENSE_CLIENT, ADS_EXCLUDED_UA } from "@/lib/ads";
import { GA_HOSTS, GA_INTERNAL_KEY } from "@/lib/analytics";

/**
 * AdSense loader (adsbygoogle.js), loaded on idle after the page is fully loaded (lazyOnload) so it never
 * competes with page content. It also delivers Google's Privacy & messaging consent message for EEA/UK/Swiss
 * visitors. With Auto ads off in the console it shows no ads on its own; ads only appear in <AdSlot>s that
 * have a slot ID. Same gating as GA: production host only, never in internal-flagged browsers or for our
 * audit bots.
 */
export default function AdsLoader() {
  const loader = `(function(){try{
var hosts=${JSON.stringify(GA_HOSTS)},key=${JSON.stringify(GA_INTERNAL_KEY)};
if(hosts.indexOf(location.hostname)<0||localStorage.getItem(key)==='1')return;
if(${ADS_EXCLUDED_UA.toString()}.test(navigator.userAgent))return;
window.__rrAds=true;
var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+${JSON.stringify(ADSENSE_CLIENT)};
document.head.appendChild(s);
}catch(e){}})();`;
  return (
    <Script id="adsense-loader" strategy="lazyOnload">
      {loader}
    </Script>
  );
}
