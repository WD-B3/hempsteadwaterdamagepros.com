(function () {
  var t = document.querySelector('.navtoggle');
  var m = document.getElementById('mobmenu');
  if (t && m) {
    t.addEventListener('click', function () {
      var open = m.classList.toggle('open');
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
      t.textContent = open ? 'Close' : 'Menu';
    });
  }
  var f = document.querySelector('.floatcall');
  var foot = document.querySelector('.sitefoot');
  if (f && foot && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      f.classList.toggle('hide', e[0].isIntersecting);
    }).observe(foot);
  }
})();
