/* Email picker for mailto: links.
   On a computer, a plain mailto: link does nothing useful unless a mail app is set up
   (picking Chrome just opens an empty tab). This shows a small picker instead: Gmail,
   Outlook, Yahoo, the visitor's own mail app, or copy the message.
   Phones and tablets keep the normal mailto: link, which opens their mail app.
   Without JavaScript the links still work as plain mailto: links. */
(function () {
  if (typeof HTMLDialogElement === 'undefined' || matchMedia('(hover: none), (pointer: coarse)').matches) return;

  var css = document.createElement('style');
  css.textContent =
    '#mailpick{margin:auto;width:min(420px,calc(100vw - 32px));background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:14px;padding:26px;box-shadow:0 30px 80px -20px rgba(0,0,0,.9)}' +
    '#mailpick::backdrop{background:rgba(4,5,9,.72)}' +
    '#mailpick h3{font-size:20px;margin-bottom:6px}' +
    '#mailpick p{color:var(--mist);font-size:14px;margin-bottom:14px}' +
    '#mailpick a,#mailpick button{display:block;width:100%;margin:0 0 10px;padding:12px 16px;border-radius:10px;border:1px solid var(--line);background:#161b28;color:var(--text);font-family:inherit;font-size:15px;font-weight:700;line-height:1.3;text-align:left;text-decoration:none;cursor:pointer}' +
    '#mailpick a:hover,#mailpick button:hover{border-color:var(--volt)}' +
    '#mailpick a:focus-visible,#mailpick button:focus-visible{outline:2px solid var(--volt);outline-offset:2px}' +
    '#mailpick .addr{color:var(--volt2);user-select:all}' +
    '#mailpick button.x{margin:4px 0 0;background:none;border-color:transparent;color:var(--mist);text-align:center}';
  document.head.appendChild(css);

  var d = document.createElement('dialog');
  d.id = 'mailpick';
  d.setAttribute('aria-labelledby', 'mailpick-t');
  d.innerHTML =
    '<h3 id="mailpick-t">Send with</h3>' +
    '<p>This opens a new email to <span class="addr"></span>.</p>' +
    '<a data-m="gmail" target="_blank" rel="noopener">Gmail</a>' +
    '<a data-m="outlook" target="_blank" rel="noopener">Outlook.com</a>' +
    '<a data-m="yahoo" target="_blank" rel="noopener">Yahoo Mail</a>' +
    '<a data-m="app">My computer\'s mail app</a>' +
    '<button type="button" data-m="copy">Copy the address and message</button>' +
    '<button type="button" class="x">Cancel</button>';
  document.body.appendChild(d);

  var q = function (s) { return d.querySelector(s); }, copy = q('[data-m=copy]'), text = '', label = copy.textContent;

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a || d.contains(a) || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var u = new URL(a.href), to = decodeURIComponent(u.pathname),
        su = u.searchParams.get('subject') || '', body = u.searchParams.get('body') || '',
        E = encodeURIComponent, crlf = body.replace(/\r?\n/g, '\r\n');
    q('.addr').textContent = to;
    q('[data-m=gmail]').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + E(to) + '&su=' + E(su) + '&body=' + E(crlf);
    q('[data-m=outlook]').href = 'https://outlook.live.com/mail/0/deeplink/compose?to=' + E(to) + '&subject=' + E(su) + '&body=' + E(crlf);
    q('[data-m=yahoo]').href = 'https://compose.mail.yahoo.com/?to=' + E(to) + '&subject=' + E(su) + '&body=' + E(crlf);
    q('[data-m=app]').href = a.href;
    text = body || su ? 'To: ' + to + '\nSubject: ' + su + '\n\n' + body : to;
    copy.textContent = label;
    d.showModal();
  });

  d.addEventListener('click', function (e) {
    if (e.target === copy) {
      navigator.clipboard.writeText(text).then(
        function () { copy.textContent = 'Copied. Paste it into any email.'; },
        function () { copy.textContent = 'Could not copy. Please use the address above.'; });
      return;
    }
    if (e.target === d || e.target.closest('a,.x')) d.close();
  });
})();
