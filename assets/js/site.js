// menu の開閉（押すと works / about / contact が大きく出る）
(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (!btn || !menu) return;
  var label = btn.querySelector('.label');

  function setOpen(open) {
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (label) label.textContent = open ? 'close' : 'menu';
    if (open) {
      var first = menu.querySelector('a');
      if (first) first.focus();
    }
  }

  btn.addEventListener('click', function () { setOpen(menu.hidden); });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) { setOpen(false); btn.focus(); }
  });
  var home = document.querySelector('.home');
  if (home) home.addEventListener('click', function () { setOpen(false); });
})();

// 少しスクロールしたらヘッダーに白い帯を敷く
(function () {
  function update() { document.body.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
