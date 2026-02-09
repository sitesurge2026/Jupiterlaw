(function () {
  var header = document.querySelector('.header');
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav');

  /* Hero video: play only from 15s to 30s */
  var heroVideo = document.querySelector('.hero__video');
  if (heroVideo) {
    var startSec = parseFloat(heroVideo.getAttribute('data-start'), 10) || 15;
    var endSec = parseFloat(heroVideo.getAttribute('data-end'), 10) || 30;
    function startAt() {
      heroVideo.currentTime = startSec;
      heroVideo.play();
    }
    if (heroVideo.readyState >= 2) {
      startAt();
    } else {
      heroVideo.addEventListener('loadeddata', startAt, { once: true });
    }
    heroVideo.addEventListener('timeupdate', function () {
      if (heroVideo.currentTime >= endSec) {
        heroVideo.currentTime = startSec;
      }
    });
  }

  if (header && header.classList.contains('header--transparent')) {
    function onScroll() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      menuBtn.classList.toggle('open');
      nav.classList.toggle('open');
      document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuBtn.classList.remove('open');
        nav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* Scroll-triggered animations */
  var sections = document.querySelectorAll('.section');
  if (sections.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { rootMargin: '0px 0px -80px 0px', threshold: 0.1 }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
