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
});
