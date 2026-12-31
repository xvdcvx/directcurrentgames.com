/* Gravity Bloom (from the BudRun soundtrack) on the homepage, with a button to mute it.
   Browsers block sound until the visitor clicks, taps or presses a key, so it tries at once and otherwise starts with the first of those.
   The choice is remembered, the song goes on where it was, and it steps aside while a video plays with sound. */
(function () {
  var LOUD = 0.35, song = new Audio(), b = document.createElement('button'), off = false, wait = false, fade = 0;
  function get(s, k) { try { return s.getItem(k); } catch (e) { return null; } }
  function set(s, k, v) { try { s.setItem(k, v); } catch (e) {} }
  song.preload = 'none'; song.loop = true; song.src = 'gravity_bloom.mp3'; song.volume = LOUD;
  try { off = get(localStorage, 'dcg-music') === 'off'; } catch (e) {}
  b.type = 'button'; b.className = 'music'; document.body.appendChild(b);
  function label() {
    var on = !off && !song.paused;
    b.textContent = off ? '\u266A Play music' : on ? '\u266A Mute music' : '\u266A Play music';
    b.classList.toggle('on', on); b.setAttribute('aria-label', on ? 'Mute music' : 'Play music: Gravity Bloom');
  }
  /* a YouTube trailer that was opened counts too: we can't hear when it stops, so the song waits for its button */
  function talking() { return !!document.querySelector('.vid iframe') || [].some.call(document.querySelectorAll('video'), function (v) { return !v.paused && !v.ended && !v.muted; }); }
  function start(asked) {
    if (off || (!asked && talking()) || document.hidden || !song.paused) return Promise.resolve();
    var p = song.play() || Promise.resolve();
    return p.then(function () {
      wait = false; clearInterval(fade); song.volume = 0;
      fade = setInterval(function () { song.volume = Math.min(LOUD, song.volume + 0.02); if (song.volume >= LOUD) clearInterval(fade); }, 60);
    }).catch(function () { wait = true; label(); });
  }
  song.addEventListener('loadedmetadata', function () {
    var at = 0; try { at = parseFloat(get(sessionStorage, 'dcg-music-at')) || 0; } catch (e) {}
    if (at > 0 && at < song.duration - 5) song.currentTime = at;
  }, { once: true });
  song.addEventListener('timeupdate', function () { try { set(sessionStorage, 'dcg-music-at', song.currentTime); } catch (e) {} });
  ['play', 'playing', 'pause'].forEach(function (e) { song.addEventListener(e, label); });
  song.addEventListener('error', function () { b.hidden = true; });
  b.addEventListener('click', function () {
    if (!song.paused) { off = true; song.pause(); } else { off = false; start(true); }
    try { set(localStorage, 'dcg-music', off ? 'off' : 'on'); } catch (e) {}
    label();
  });
  /* the first click, tap or key anywhere: now the browser allows sound */
  function first(e) { if (wait && !b.contains(e.target)) setTimeout(function () { start(); }, 0); }
  ['click', 'keydown', 'touchend'].forEach(function (e) { document.addEventListener(e, first, true); });
  /* a video with sound has the floor, and the song comes back after it */
  function videos() { if (talking()) { if (!song.paused) song.pause(); } else if (!off && !wait) start(); }
  ['play', 'playing', 'pause', 'ended', 'volumechange'].forEach(function (e) { document.addEventListener(e, function (x) { if (x.target && x.target.tagName === 'VIDEO') videos(); }, true); });
  document.addEventListener('ytplay', videos);
  document.addEventListener('visibilitychange', function () { if (document.hidden) song.pause(); else if (!off && !wait) start(); });
  label(); wait = !off; start();
})();
