(function () {
  // Mobile menu
  var t = document.querySelector('.nav-toggle'), n = document.getElementById('primary-nav');
  if (t && n) t.addEventListener('click', function () {
    var open = n.classList.toggle('is-open');
    t.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Review filters
  var btns = document.querySelectorAll('[data-filter]');
  if (btns.length) {
    var items = document.querySelectorAll('.reviews-list .review'), count = document.getElementById('filter-count');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter'), shown = 0;
        btns.forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
        items.forEach(function (r) {
          var show = f === 'all' || (' ' + r.getAttribute('data-cats') + ' ').indexOf(' ' + f + ' ') > -1;
          r.hidden = !show; if (show) shown++;
        });
        if (count) count.textContent = 'Showing ' + shown + ' reviews';
      });
    });
  }

  // Cookie consent (Google Consent Mode v2). Default is "denied" (set in the page head).
  var KEY = 'stepco_cookie_consent', banner = document.getElementById('cookieBanner');
  function gtag() { (window.dataLayer = window.dataLayer || []).push(arguments); }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function grant(v) { var s = v ? 'granted' : 'denied'; gtag('consent', 'update', { analytics_storage: s, ad_storage: s, ad_user_data: s, ad_personalization: s }); }
  if (banner) {
    if (!get()) banner.hidden = false;
    document.getElementById('cookieAccept').addEventListener('click', function () { set('accepted'); grant(true); banner.hidden = true; });
    document.getElementById('cookieDecline').addEventListener('click', function () { set('declined'); grant(false); banner.hidden = true; });
    document.querySelectorAll('[data-cookie-settings]').forEach(function (b) { b.addEventListener('click', function () { banner.hidden = false; }); });
  }
})();
