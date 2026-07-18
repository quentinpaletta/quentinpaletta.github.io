document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-bibtex]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var text = link.getAttribute('data-bibtex');
      navigator.clipboard.writeText(text).then(function () {
        var original = link.textContent;
        link.textContent = 'Copied!';
        setTimeout(function () {
          link.textContent = original;
        }, 1500);
      });
    });
  });

  // Legacy table-based report pages.
  document.querySelectorAll('tr.video-hover').forEach(function (row) {
    var wrapper = row.querySelector('.two');
    var video = wrapper && wrapper.querySelector('video');
    if (!video) return;
    row.addEventListener('mouseenter', function () {
      wrapper.style.opacity = '1';
      video.play();
    });
    row.addEventListener('mouseleave', function () {
      wrapper.style.opacity = '0';
      video.pause();
      video.currentTime = 0;
    });
  });

  // Modern site: publication thumbnail video preview on hover.
  document.querySelectorAll('.pub-thumb-wrap.video-hover').forEach(function (wrap) {
    var video = wrap.querySelector('video');
    if (!video) return;
    wrap.addEventListener('mouseenter', function () {
      video.style.opacity = '1';
      video.play();
    });
    wrap.addEventListener('mouseleave', function () {
      video.style.opacity = '0';
      video.pause();
      video.currentTime = 0;
    });
  });

  // Modern site: mobile nav toggle.
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Modern site: scroll-reveal sections.
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { observer.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }
});
