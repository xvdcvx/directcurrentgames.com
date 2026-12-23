/* Harder They Fall: the two play buttons.
   BROWSER: put the address of the browser version in WEB. Empty = the button says COMING SOON.
   DOWNLOAD: the zip is in Chris's Cloudflare storage (R2, bucket dcg-games). GAME is its address; empty = COMING SOON.
   This r2.dev address is for testing and can be slowed down by Cloudflare. For release, change it to
   https://play.directcurrentgames.com/harder-they-fall/HarderTheyFall_Windows.zip once the domain is on Cloudflare.
   To update the game: run UploadWindowsZip.bat in A:\HarderTheyFall (same address), then change SIZE here. */
(function () {
  var WEB = '';
  var GAME = 'https://pub-99978ed9168b4de0a8cdab9d60bed127.r2.dev/harder-they-fall/HarderTheyFall_Windows.zip';
  var SIZE = '915 MB, updated December 23, 2026.';
  document.querySelectorAll('[data-harder]').forEach(function (b) {
    if (GAME) { b.href = GAME; return; }
    b.removeAttribute('href'); b.setAttribute('aria-disabled', 'true'); b.textContent = 'DOWNLOAD: COMING SOON';
  });
  document.querySelectorAll('[data-harder-note]').forEach(function (n) { n.textContent = GAME ? SIZE : ''; });
  if (WEB) document.querySelectorAll('[data-harder-web]').forEach(function (b) {
    b.href = WEB; b.removeAttribute('aria-disabled'); b.textContent = 'PLAY FREE IN BROWSER';
  });
})();
