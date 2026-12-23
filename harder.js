/* Harder They Fall: the PLAY FREE button.
   The zip lives in a GitHub Release tagged "harder-they-fall" on this repo, always named HarderTheyFall_Windows.zip,
   so the address never changes. To update the game: edit that release, remove the old zip, drop in the new one.
   This asks GitHub whether the zip is there. Not there yet = the button says so instead of leading to an error page.
   If GitHub cannot be asked (offline, busy), the button stays a normal link.
   WEB: put the address of the browser version here and a second button appears. */
(function () {
  var WEB = '';
  var FILE = 'HarderTheyFall_Windows.zip';
  var btns = document.querySelectorAll('[data-harder]'), notes = document.querySelectorAll('[data-harder-note]');
  if (!btns.length) return;
  function note(t) { notes.forEach(function (n) { n.textContent = t; }); }
  function off() {
    btns.forEach(function (b) { b.removeAttribute('href'); b.setAttribute('aria-disabled', 'true'); b.textContent = 'PLAY FREE: COMING SOON'; });
    note('The free Windows download is about to open. Check back soon.');
  }
  if (WEB) btns.forEach(function (b) {
    var a = document.createElement('a'); a.className = 'btn'; a.href = WEB; a.textContent = 'Play in your browser'; a.style.marginLeft = '12px'; b.after(a);
  });
  fetch('https://api.github.com/repos/xvdcvx/directcurrentgames.com/releases/tags/harder-they-fall').then(function (r) {
    if (r.status === 404) { off(); return; }
    if (!r.ok) return;
    return r.json().then(function (d) {
      var z = (d.assets || []).filter(function (a) { return a.name === FILE && a.state === 'uploaded'; })[0];
      if (!z) { off(); return; }
      note('Free download for Windows, ' + Math.round(z.size / 1048576) + ' MB. Updated ' +
        new Date(z.updated_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + '.');
    });
  }).catch(function () {});
})();
