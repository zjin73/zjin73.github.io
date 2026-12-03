(function () {
  var nav = document.querySelector('.topnav');
  var toggle = document.querySelector('.nav-toggle');
  var more = document.querySelector('.nav-more');
  if (toggle) toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  if (more) {
    var button = more.querySelector('button');
    button.addEventListener('click', function (event) {
      event.stopPropagation();
      var open = more.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function () { more.classList.remove('open'); button.setAttribute('aria-expanded', 'false'); });
  }
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () { nav.classList.remove('open'); if (toggle) toggle.setAttribute('aria-expanded', 'false'); });
  });
  var anchorLinks = Array.from(document.querySelectorAll('.nav-links > a[href*="#"]'));
  var targets = anchorLinks.map(function (link) {
    var id = link.getAttribute('href').split('#')[1];
    return id ? document.getElementById(id) : null;
  });
  function updateActive() {
    var active = -1;
    targets.forEach(function (target, index) { if (target && target.getBoundingClientRect().top <= 130) active = index; });
    anchorLinks.forEach(function (link, index) { link.classList.toggle('active', index === active); });
  }
  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();
