/* Harder They Fall: the two play buttons.
   BROWSER: put the address of the browser version in WEB. Empty = the button says COMING SOON.
   DOWNLOAD: the zip is in Chris's Cloudflare storage (R2, bucket dcg-games). GAME is its address; empty = COMING SOON.
   Both versions are served from play.directcurrentgames.com, which Cloudflare connects to that bucket.
   To update the game: run UploadGame.bat in A:\HarderTheyFall (same addresses), then change SIZE here. */
(function () {
  var WEB = 'https://play.directcurrentgames.com/harder-they-fall/play/index.html';
  var GAME = 'https://play.directcurrentgames.com/harder-they-fall/HarderTheyFall_Windows.zip';
  var SIZE = '916 MB, updated December 23, 2026.';
  document.querySelectorAll('[data-harder]').forEach(function (b) {
    if (GAME) { b.href = GAME; return; }
    b.removeAttribute('href'); b.setAttribute('aria-disabled', 'true'); b.textContent = 'DOWNLOAD: COMING SOON';
  });
  document.querySelectorAll('[data-harder-note]').forEach(function (n) { n.textContent = GAME ? SIZE : ''; });
  if (WEB) document.querySelectorAll('[data-harder-web]').forEach(function (b) {
    b.href = WEB; b.removeAttribute('aria-disabled'); b.textContent = 'PLAY FREE IN BROWSER';
  });
})();
