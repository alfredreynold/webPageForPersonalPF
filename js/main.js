/* ===================================
   Alfred Reynold — Portfolio
   Main JavaScript
   =================================== */

(function() {
  'use strict';

  // --- Page Loader ---
  window.addEventListener('load', function() {
    var loader = document.getElementById('loader');
    if (loader) {
      setTimeout(function() {
        loader.classList.add('hidden');
      }, 800);
    }
  });

  // --- Navigation Scroll Effect ---
  var nav = document.getElementById('nav');
  var lastScrollY = 0;

  function handleNavScroll() {
    var scrollY = window.scrollY;
    if (nav) {
      if (scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // --- Mobile Nav Toggle ---
  var navToggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function() {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close on link click
    var links = navLinks.querySelectorAll('.nav-link');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function() {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    }
  }

  // --- Active Nav Highlighting ---
  var sections = document.querySelectorAll('section[id]');

  function highlightNav() {
    var scrollY = window.scrollY + 150;
    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        var allLinks = document.querySelectorAll('.nav-link');
        for (var j = 0; j < allLinks.length; j++) {
          allLinks[j].classList.remove('active');
          if (allLinks[j].getAttribute('href') === '#' + id) {
            allLinks[j].classList.add('active');
          }
        }
      }
    }
  }

  window.addEventListener('scroll', highlightNav, { passive: true });

  // --- Smooth Scroll for Anchor Links ---
  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  for (var i = 0; i < anchorLinks.length; i++) {
    anchorLinks[i].addEventListener('click', function(e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var navHeight = nav ? nav.offsetHeight : 0;
        var targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  }

  // --- Reveal on Scroll (Intersection Observer) ---
  var reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(function(el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback for older browsers
    reveals.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  // --- Stat Counter Animation ---
  var statNumbers = document.querySelectorAll('.stat-number[data-target]');

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    var duration = 2000;
    var start = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var statObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(function(el) {
      statObserver.observe(el);
    });
  }

  // --- Testimonial Slider ---
  var track = document.getElementById('testimonial-track');
  var prevBtn = document.getElementById('testimonial-prev');
  var nextBtn = document.getElementById('testimonial-next');
  var dotsContainer = document.getElementById('testimonial-dots');

  if (track && prevBtn && nextBtn && dotsContainer) {
    var cards = track.querySelectorAll('.testimonial-card');
    var currentSlide = 0;
    var totalSlides = cards.length;

    // Create dots
    for (var i = 0; i < totalSlides; i++) {
      var dot = document.createElement('button');
      dot.classList.add('testimonial-dot');
      dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('data-index', i);
      dotsContainer.appendChild(dot);
    }

    var dots = dotsContainer.querySelectorAll('.testimonial-dot');

    function goToSlide(index) {
      if (index < 0) index = totalSlides - 1;
      if (index >= totalSlides) index = 0;
      currentSlide = index;
      track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

      for (var j = 0; j < dots.length; j++) {
        dots[j].classList.remove('active');
      }
      dots[currentSlide].classList.add('active');
    }

    prevBtn.addEventListener('click', function() {
      goToSlide(currentSlide - 1);
    });

    nextBtn.addEventListener('click', function() {
      goToSlide(currentSlide + 1);
    });

    for (var i = 0; i < dots.length; i++) {
      dots[i].addEventListener('click', function() {
        goToSlide(parseInt(this.getAttribute('data-index'), 10));
      });
    }

    // Auto-advance every 6 seconds
    var autoSlide = setInterval(function() {
      goToSlide(currentSlide + 1);
    }, 6000);

    // Pause auto-slide on hover
    track.addEventListener('mouseenter', function() {
      clearInterval(autoSlide);
    });

    track.addEventListener('mouseleave', function() {
      autoSlide = setInterval(function() {
        goToSlide(currentSlide + 1);
      }, 6000);
    });
  }

  // --- Contact Form ---
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      var submitBtn = contactForm.querySelector('.form-submit');
      var originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = '<span>Message Sent!</span>';
      submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      submitBtn.disabled = true;

      setTimeout(function() {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
        contactForm.reset();
      }, 3000);
    });
  }

  // --- Parallax Effect on Hero ---
  var heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    window.addEventListener('scroll', function() {
      var scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroContent.style.transform = 'translateY(' + (scrollY * 0.3) + 'px)';
        heroContent.style.opacity = 1 - (scrollY / window.innerHeight);
      }
    }, { passive: true });
  }

})();
