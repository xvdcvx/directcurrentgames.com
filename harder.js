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
  var GAME = 'https://pub-99978ed9168b4de0a8cdab9d60bed127.r2.dev/harder-they-fall/HarderTheyFall_Windows.zip';
  var SIZE = '916 MB, updated December 23, 2026.';
  document.querySelectorAll('[data-harder]').forEach(function (b) {
    if (GAME) { b.href = GAME; return; }
    b.removeAttribute('href'); b.setAttribute('aria-disabled', 'true'); b.textContent = 'DOWNLOAD: COMING SOON';
  });
  document.querySelectorAll('[data-harder-note]').forEach(function (n) { n.textContent = GAME ? SIZE : ''; });
  if (WEB) document.querySelectorAll('[data-harder-web]').forEach(function (b) {
    b.href = WEB; b.removeAttribute('aria-disabled'); b.textContent = 'PLAY FREE IN BROWSER';
  });
  // can this visitor reach the browser version yet? If not, say so instead of sending them to an error page
  if (WEB && window.fetch) fetch(WEB.replace('index.html', 'wasm-tiers.json'), { mode: 'no-cors', cache: 'no-store' }).catch(function () {
    document.querySelectorAll('[data-harder-web]').forEach(function (b) {
      b.removeAttribute('href'); b.setAttribute('aria-disabled', 'true'); b.textContent = 'IN BROWSER: TRY AGAIN SOON';
    });
  });
})();
