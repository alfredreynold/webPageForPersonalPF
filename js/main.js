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

  function handleNavScroll() {
    var scrollY = window.scrollY;
    if (nav) {
      if (scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // --- Mobile Nav Toggle with Backdrop ---
  var navToggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');
  var navBackdrop = document.getElementById('nav-backdrop');

  function openMobileNav() {
    navToggle.classList.add('active');
    navLinks.classList.add('open');
    if (navBackdrop) navBackdrop.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
    if (navBackdrop) navBackdrop.classList.remove('visible');
    document.body.style.overflow = '';
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function() {
      if (navLinks.classList.contains('open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', closeMobileNav);
    }

    // Close on link click
    var links = navLinks.querySelectorAll('.nav-link');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', closeMobileNav);
    }

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMobileNav();
      }
    });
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
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    reveals.forEach(function(el) {
      el.classList.add('visible');
    });
  } else if ('IntersectionObserver' in window) {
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
    reveals.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  // --- Stat Counter Animation ---
  var statNumbers = document.querySelectorAll('.stat-number[data-target]');

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    var duration = 2000;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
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
  } else {
    statNumbers.forEach(function(el) {
      el.textContent = el.getAttribute('data-target');
    });
  }

  // --- Testimonial Slider with Touch/Swipe Support ---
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
      resetAutoSlide();
    });

    nextBtn.addEventListener('click', function() {
      goToSlide(currentSlide + 1);
      resetAutoSlide();
    });

    for (var i = 0; i < dots.length; i++) {
      dots[i].addEventListener('click', function() {
        goToSlide(parseInt(this.getAttribute('data-index'), 10));
        resetAutoSlide();
      });
    }

    // Auto-advance
    var autoSlideTimer = null;

    function startAutoSlide() {
      autoSlideTimer = setInterval(function() {
        goToSlide(currentSlide + 1);
      }, 6000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideTimer);
      startAutoSlide();
    }

    startAutoSlide();

    // Pause on hover (desktop)
    track.addEventListener('mouseenter', function() {
      clearInterval(autoSlideTimer);
    });

    track.addEventListener('mouseleave', function() {
      startAutoSlide();
    });

    // Touch/Swipe support
    var touchStartX = 0;
    var touchStartY = 0;
    var touchEndX = 0;
    var isSwiping = false;

    track.addEventListener('touchstart', function(e) {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
      isSwiping = false;
      clearInterval(autoSlideTimer);
    }, { passive: true });

    track.addEventListener('touchmove', function(e) {
      var deltaX = Math.abs(e.changedTouches[0].screenX - touchStartX);
      var deltaY = Math.abs(e.changedTouches[0].screenY - touchStartY);
      // Only consider horizontal swipes
      if (deltaX > deltaY && deltaX > 10) {
        isSwiping = true;
      }
    }, { passive: true });

    track.addEventListener('touchend', function(e) {
      touchEndX = e.changedTouches[0].screenX;
      var swipeDistance = touchStartX - touchEndX;
      var threshold = 50;

      if (isSwiping && Math.abs(swipeDistance) > threshold) {
        if (swipeDistance > 0) {
          goToSlide(currentSlide + 1);
        } else {
          goToSlide(currentSlide - 1);
        }
      }
      startAutoSlide();
    }, { passive: true });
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

  // --- Multi-Layer Parallax Effect on Hero ---
  var parallaxLayers = document.querySelectorAll('.parallax-layer');
  var heroContent = document.querySelector('.hero-content');
  var heroSection = document.querySelector('.hero');

  if (heroSection && !prefersReducedMotion) {
    var ticking = false;

    function updateParallax() {
      var scrollY = window.scrollY;
      var heroHeight = heroSection.offsetHeight;

      if (scrollY < heroHeight) {
        var progress = scrollY / heroHeight;

        // Move floating shape layers at different speeds
        for (var i = 0; i < parallaxLayers.length; i++) {
          var speed = parseFloat(parallaxLayers[i].getAttribute('data-speed')) || 0.2;
          parallaxLayers[i].style.transform = 'translateY(' + (scrollY * speed) + 'px)';
        }

        // Hero content moves up slower + fades out
        if (heroContent) {
          var contentSpeed = parseFloat(heroContent.getAttribute('data-speed')) || 0.08;
          heroContent.style.transform = 'translateY(' + (scrollY * contentSpeed) + 'px)';
          heroContent.style.opacity = 1 - (progress * 1.2);
        }
      }

      ticking = false;
    }

    window.addEventListener('scroll', function() {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  // --- Window Resize: close mobile nav if resized to desktop ---
  var resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      if (window.innerWidth > 768 && navLinks && navLinks.classList.contains('open')) {
        closeMobileNav();
      }
    }, 150);
  });

})();
