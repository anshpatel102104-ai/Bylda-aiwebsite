(() => {
  const key = 'bylda.waitlist.attribution.v1';
  const params = new URLSearchParams(location.search);
  let referrer;
  try { referrer = new URL(document.referrer); } catch { /* Direct visit. */ }
  const siteHost = host => host.replace(/^www\./, '');
  const external = referrer && siteHost(referrer.hostname) !== siteHost(location.hostname);
  const arrival = {
    landingPath: location.pathname.slice(0, 300),
    referrer: external && /^https?:$/.test(referrer.protocol) ? referrer.origin + '/' : '',
    utmSource: (params.get('utm_source') || '').trim().slice(0, 160),
    utmMedium: (params.get('utm_medium') || '').trim().slice(0, 160),
    utmCampaign: (params.get('utm_campaign') || '').trim().slice(0, 200),
  };
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch { /* Storage may be unavailable. */ }
  const valid = saved && Object.keys(arrival).every(field => typeof saved[field] === 'string');
  // Keep internal navigation and reloads in the same visit. A new tagged
  // entrance or external referrer can start a new visit in a reused tab.
  const taggedEntrance = (arrival.utmSource || arrival.utmMedium || arrival.utmCampaign) && (!referrer || external);
  const attribution = !valid || external || taggedEntrance ? arrival : saved;
  try { sessionStorage.setItem(key, JSON.stringify(attribution)); } catch { /* Form still works. */ }
  window.byldaWaitlistAttribution = Object.freeze(attribution);
})();
