// Advertising (Google AdSense). OFF until CLIENT is filled in.
// 1) Put your publisher id below, e.g. 'ca-pub-1234567890123456'
// 2) Create two display ad units in AdSense and paste their slot ids
// 3) Replace the comment in /ads.txt with: google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
// 4) In AdSense > Privacy & messaging, publish a GDPR consent message (certified CMP) before going live
// 5) Update section 6 of /legal/privacy/ to say ads are live
(() => {
  const CLIENT = '';
  const SLOTS = { home: '', game: '' };
  const A = window.AG_ADS = { on: !!CLIENT, scan() {} };
  if (!CLIENT) return;
  const s = document.createElement('script');
  s.async = true; s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(CLIENT);
  document.head.append(s);
  A.scan = () => document.querySelectorAll('[data-ad]:not([data-ad-done])').forEach(el => {
    const slot = SLOTS[el.dataset.ad]; if (!slot) return;
    el.dataset.adDone = '1'; el.hidden = false;
    el.innerHTML = `<small>Advertisement</small><ins class="adsbygoogle" style="display:block" data-ad-client="${CLIENT}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}) } catch (e) {}
  });
  if (document.readyState == 'loading') document.addEventListener('DOMContentLoaded', A.scan); else A.scan();
})();
