/* Harder They Fall: the two play buttons.
   BROWSER: put the address of the browser version in WEB. Empty = the button says COMING SOON.
   DOWNLOAD: the zip lives in a GitHub Release tagged "harder-they-fall" on this repo, always named HarderTheyFall_Windows.zip,
   so the address never changes. To update the game: edit that release, remove the old zip, drop in the new one.
   This asks GitHub whether the zip is there. Not there yet = the button says so instead of leading to an error page.
   If GitHub cannot be asked (offline, busy), the button stays a normal link. */
(function () {
  var WEB = '';
  var FILE = 'HarderTheyFall_Windows.zip';
  var btns = document.querySelectorAll('[data-harder]'), notes = document.querySelectorAll('[data-harder-note]');
  if (!btns.length) return;
  function note(t) { notes.forEach(function (n) { n.textContent = t; }); }
  function off() {
    btns.forEach(function (b) { b.removeAttribute('href'); b.setAttribute('aria-disabled', 'true'); b.textContent = 'DOWNLOAD: COMING SOON'; });
    note('');
  }
  if (WEB) document.querySelectorAll('[data-harder-web]').forEach(function (b) {
    b.href = WEB; b.removeAttribute('aria-disabled'); b.textContent = 'PLAY FREE IN BROWSER';
  });
  fetch('https://api.github.com/repos/xvdcvx/directcurrentgames.com/releases/tags/harder-they-fall').then(function (r) {
    if (r.status === 404) { off(); return; }
    if (!r.ok) return;
    return r.json().then(function (d) {
      var z = (d.assets || []).filter(function (a) { return a.name === FILE && a.state === 'uploaded'; })[0];
      if (!z) { off(); return; }
      note(Math.round(z.size / 1048576) + ' MB, updated ' +
        new Date(z.updated_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + '.');
    });
  }).catch(function () {});
})();
