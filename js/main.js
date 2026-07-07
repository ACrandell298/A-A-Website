document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav__toggle');
  var links = document.querySelector('.nav__links');
  var overlay = document.querySelector('.nav__overlay');
  var body = document.body;

  function closeNav() {
    links.classList.remove('is-open');
    overlay.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    body.classList.remove('nav-open-lock');
  }

  function openNav() {
    links.classList.add('is-open');
    overlay.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    body.classList.add('nav-open-lock');
  }

  if (toggle && links && overlay) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.contains('is-open');
      isOpen ? closeNav() : openNav();
    });
    overlay.addEventListener('click', closeNav);
  }

  document.querySelectorAll('.nav__links li.has-dropdown > a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        link.parentElement.classList.toggle('is-open');
      }
    });
  });

  document.querySelectorAll('.nav__links a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 860 && !link.parentElement.classList.contains('has-dropdown')) {
        closeNav();
      }
    });
  });
});
