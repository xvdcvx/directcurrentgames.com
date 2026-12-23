/* Harder They Fall: the two play buttons.
   BROWSER: put the address of the browser version in WEB. Empty = the button says COMING SOON.
   DOWNLOAD: the zip is in Chris's Cloudflare storage (R2, bucket dcg-games). GAME is its address; empty = COMING SOON.
   The domain moved to Cloudflare on Dec 23, 2026, and some internet providers take up to 2 days to learn the new
   play.directcurrentgames.com address. Until then the download uses the r2.dev address, which works everywhere, and
   the browser button checks whether the visitor can reach play. first. After Dec 26 the download can move to
   https://play.directcurrentgames.com/harder-they-fall/HarderTheyFall_Windows.zip.
   To update the game: run UploadGame.bat in A:\HarderTheyFall (same addresses), then change SIZE here. */
(function () {
  var WEB = 'https://play.directcurrentgames.com/harder-they-fall/play/index.html';
  // Phones and tablets get their own build: phone-format pictures, lighter, touch controls. (An iPad calls itself a Mac, so ask about touch too.)
  var HANDHELD = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (HANDHELD) WEB = 'https://play.directcurrentgames.com/harder-they-fall/phone/index.html';
  var GAME = 'https://pub-99978ed9168b4de0a8cdab9d60bed127.r2.dev/harder-they-fall/HarderTheyFall_Windows.zip';
  var SIZE = '916 MB, updated December 23, 2026 at 3 PM Eastern.';
  document.querySelectorAll('[data-harder]').forEach(function (b) {
    if (GAME) { b.href = GAME; return; }
    b.removeAttribute('href'); b.setAttribute('aria-disabled', 'true'); b.textContent = 'DOWNLOAD: COMING SOON';
  });
  document.querySelectorAll('[data-harder-note]').forEach(function (n) { n.textContent = GAME ? SIZE : ''; });
  // The browser button only turns on once this visitor can really reach play., and checks again on the click itself,
  // because a provider that is still catching up can find the address one moment and lose it the next.
  var webs = document.querySelectorAll('[data-harder-web]');
  function set(on, text) {
    webs.forEach(function (b) {
      if (on) { b.href = WEB; b.removeAttribute('aria-disabled'); } else { b.removeAttribute('href'); b.setAttribute('aria-disabled', 'true'); }
      b.textContent = text;
    });
  }
  function check(ok) {
    var t = setTimeout(function () { t = 0; set(false, 'IN BROWSER: TRY AGAIN SOON'); }, 12000);
    fetch(WEB.replace('index.html', 'wasm-tiers.json'), { mode: 'no-cors', cache: 'no-store' }).then(
      function () { if (t) { clearTimeout(t); ok(); } },
      function () { if (t) { clearTimeout(t); set(false, 'IN BROWSER: TRY AGAIN SOON'); } });
  }
  if (WEB && window.fetch) {
    set(false, 'IN BROWSER: CHECKING...');
    check(function () { set(true, 'PLAY FREE IN BROWSER'); });
    webs.forEach(function (b) {
      b.addEventListener('click', function (e) {
        if (!b.href || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault(); check(function () { location.href = WEB; });
      });
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) check(function () { set(true, 'PLAY FREE IN BROWSER'); }); });
  }
})();
