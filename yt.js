/* YouTube videos. The page shows only our own picture; YouTube loads when somebody presses play.
   Without this script the picture is still a link to the video. */
(function () {
  function play(a) {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-yt') + '?autoplay=1&rel=0&playsinline=1';
    f.title = a.getAttribute('aria-label').replace(/^Play /, ''); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
    a.parentNode.replaceChild(f, a); f.focus();
    document.dispatchEvent(new Event('ytplay'));
  }
  document.addEventListener('click', function (e) {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a.yt, a[data-play]'); if (!a) return;
    if (a.hasAttribute('data-play')) { var v = document.getElementById(a.getAttribute('data-play')); if (v) setTimeout(function () { play(v); }, 0); return; }
    e.preventDefault(); play(a);
  });
})();
