(function () {
  var nav = document.querySelector('.topnav');
  var toggle = document.querySelector('.nav-toggle');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  });

  var homeLinks = Array.from(document.querySelectorAll('.nav-links > a[data-nav-target]'));
  var pageLinks = Array.from(document.querySelectorAll('.nav-links > a[data-page]'));
  var targets = homeLinks.map(function (link) {
    return document.getElementById(link.dataset.navTarget);
  });

  function normalizedPath(path) {
    return path.replace(/index\.html$/, '').replace(/\/+$/, '') + '/';
  }

  function updateActive() {
    var active = -1;

    targets.forEach(function (target, index) {
      if (target && target.getBoundingClientRect().top <= 130) active = index;
    });

    homeLinks.forEach(function (link, index) {
      link.classList.toggle('active', index === active);
    });

    var currentPath = normalizedPath(window.location.pathname);
    pageLinks.forEach(function (link) {
      link.classList.toggle('active', currentPath === normalizedPath(link.dataset.page));
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();
