/* =========================================================
   Premier Schools Exhibition — Landing Page
   Vanilla JS. No frameworks.
   ========================================================= */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------------- Header skin on scroll ---------------- */
  var header = document.getElementById("siteHeader");

  function updateHeaderSkin() {
    if (!header) return;
    if (window.scrollY > 60) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", updateHeaderSkin, { passive: true });
  updateHeaderSkin();

  /* ---------------- Participating school logos ---------------- */
  var SCHOOLS = [
    { name: "Harrow International School", logo: "harrow_logo.jpg" },
    { name: "Shrewsbury International School", logo: "shrewberry_logo.jpg" },
    { name: "King's College India", logo: "kings_logo.jpg" },
    { name: "Woodstock School", logo: "livestock_logo.png" },
    { name: "The Aga Khan Academy, Mombasa", logo: "agakhan_logo.png" },
    { name: "TISB", logo: "tisb_logo.png" }
  ];

  function buildLogoCard(school) {
    var card = document.createElement("span");
    card.className = "logos__card";

    var img = document.createElement("img");
    img.className = "logos__card-img";
    img.src = "assets/logo/" + school.logo;
    img.alt = school.name;
    img.loading = "lazy";

    card.appendChild(img);
    return card;
  }

  function fillLogoTrack(trackId) {
    var track = document.getElementById(trackId);
    if (!track) return;
    // rendered twice back to back so the CSS animation loops seamlessly
    for (var pass = 0; pass < 2; pass++) {
      SCHOOLS.forEach(function (school) {
        track.appendChild(buildLogoCard(school));
      });
    }
  }

  fillLogoTrack("logosTrackA");
  fillLogoTrack("logosTrackB");

  /* ---------------- Hero image collage (vertical axis) ---------------- */
  var COLLAGE_COLUMNS = {
    a: [
      {
        src: "assets/landing_page/carousel_img1.png",
        height: "170px"
      },
      {
        src: "assets/landing_page/carousel_img2.png",
        height: "260px"
      },
      {
        src: "assets/landing_page/carousel_img3.png",
        height: "210px"
      }
    ],

    b: [
      {
        src: "assets/landing_page/carousel_img4.png",
        height: "250px"
      },
      {
        src: "assets/landing_page/carousel_img5.jpg",
        height: "190px"
      },
      {
        src: "assets/landing_page/carousel_img6.jpg",
        height: "250px"
      },
      {
        src: "assets/landing_page/carousel_img7.jpg",
        height: "200px"
      }
    ],

    c: [
      {
        src: "assets/landing_page/carousel_img8.png",
        height: "170px"
      },
      {
        src: "assets/landing_page/carousel_img9.jpg",
        height: "260px"
      },
      {
        src: "assets/landing_page/carousel_img10.jpg",
        height: "200px"
      }
    ]
  };

  function fillCollageColumn(selector, images) {
    var col = document.querySelector(selector);
    if (!col) return;

    // rendered twice back to back so the upward scroll loops seamlessly
    for (var pass = 0; pass < 2; pass++) {
      images.forEach(function (item) {
        var img = document.createElement("img");
        img.className = "hero__collage-panel";
        img.src = item.src;
        img.alt = "";
        img.loading = "lazy";
        img.style.height = item.height;
        col.appendChild(img);
      });
    }
  }

  fillCollageColumn(".hero__collage-col--a", COLLAGE_COLUMNS.a);
  fillCollageColumn(".hero__collage-col--b", COLLAGE_COLUMNS.b);
  fillCollageColumn(".hero__collage-col--c", COLLAGE_COLUMNS.c);

  /* ---------------- Single-slide carousel (hero) ---------------- */
  function Carousel(config) {
    this.track = document.getElementById(config.trackId);
    this.dotsWrap = config.dotsId ? document.getElementById(config.dotsId) : null;
    this.statusEl = config.statusId ? document.getElementById(config.statusId) : null;
    this.root = document.getElementById(config.rootId);
    this.slideLabel = config.slideLabel || "Slide";
    this.autoplayMs = config.autoplayMs || 0;
    this.index = 0;
    this.timer = null;

    if (!this.track) return;

    this.slides = Array.prototype.slice.call(this.track.children);
    this._buildDots();
    this._bindSwipe();
    this._bindKeyboard();
    this.goTo(0, true);

    if (this.autoplayMs && !prefersReducedMotion) {
      this._bindAutoplayPause();
      this.play();
    }
  }

  Carousel.prototype._buildDots = function () {
    if (!this.dotsWrap) return;
    var self = this;
    this.slides.forEach(function (slide, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", self.slideLabel + " " + (i + 1));
      dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
      dot.addEventListener("click", function () {
        self.goTo(i);
      });
      self.dotsWrap.appendChild(dot);
    });
  };

  Carousel.prototype._bindKeyboard = function () {
    var self = this;
    if (!this.root) return;
    this.root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") self.prev();
      else if (e.key === "ArrowRight") self.next();
    });
  };

  Carousel.prototype._bindSwipe = function () {
    var self = this;
    var startX = 0;
    var deltaX = 0;
    var threshold = 40;

    this.track.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX;
      deltaX = 0;
    }, { passive: true });

    this.track.addEventListener("touchmove", function (e) {
      deltaX = e.touches[0].clientX - startX;
    }, { passive: true });

    this.track.addEventListener("touchend", function () {
      if (deltaX > threshold) self.prev();
      else if (deltaX < -threshold) self.next();
    });
  };

  Carousel.prototype._bindAutoplayPause = function () {
    var self = this;
    if (!this.root) return;
    this.root.addEventListener("mouseenter", function () { self.pause(); });
    this.root.addEventListener("mouseleave", function () { self.play(); });
    this.root.addEventListener("focusin", function () { self.pause(); });
    this.root.addEventListener("focusout", function () { self.play(); });
  };

  Carousel.prototype.play = function () {
    var self = this;
    this.pause();
    this.timer = window.setInterval(function () { self.next(); }, this.autoplayMs);
  };

  Carousel.prototype.pause = function () {
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  };

  Carousel.prototype.goTo = function (i, silent) {
    var max = this.slides.length - 1;
    if (i < 0) i = max;
    if (i > max) i = 0;
    this.index = i;

    this.track.style.transform = "translateX(-" + i * 100 + "%)";

    if (this.dotsWrap) {
      Array.prototype.forEach.call(this.dotsWrap.children, function (dot, idx) {
        dot.setAttribute("aria-selected", idx === i ? "true" : "false");
      });
    }

    if (this.statusEl && !silent) {
      this.statusEl.textContent = this.slideLabel + " " + (i + 1) + " of " + this.slides.length;
    }
  };

  Carousel.prototype.next = function () { this.goTo(this.index + 1); };
  Carousel.prototype.prev = function () { this.goTo(this.index - 1); };

  new Carousel({
    rootId: "heroCarousel",
    trackId: "heroTrack",
    dotsId: "heroDots",
    statusId: "heroStatus",
    slideLabel: "City",
    autoplayMs: 6000
  });

  /* ---------------- Multi-card carousel (must-visit section) ---------------- */
  function MultiCarousel(config) {
    this.viewport = document.getElementById(config.viewportId);
    this.track = document.getElementById(config.trackId);
    this.prevBtn = document.getElementById(config.prevId);
    this.nextBtn = document.getElementById(config.nextId);
    this.statusEl = config.statusId ? document.getElementById(config.statusId) : null;
    this.autoplayMs = config.autoplayMs || 0;
    this.index = 0;
    this.timer = null;

    if (!this.track || !this.viewport) return;

    this.cards = Array.prototype.slice.call(this.track.children);
    this._bindControls();
    this._bindSwipe();
    this._bindKeyboard();

    var self = this;
    window.addEventListener("resize", function () { self.goTo(self.index, true); });

    this.goTo(0, true);

    if (this.autoplayMs && !prefersReducedMotion) {
      this._bindAutoplayPause();
      this.play();
    }
  }

  MultiCarousel.prototype._bindControls = function () {
    var self = this;
    if (this.prevBtn) this.prevBtn.addEventListener("click", function () { self.prev(); });
    if (this.nextBtn) this.nextBtn.addEventListener("click", function () { self.next(); });
  };

  MultiCarousel.prototype._bindKeyboard = function () {
    var self = this;
    this.viewport.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") self.prev();
      else if (e.key === "ArrowRight") self.next();
    });
  };

  MultiCarousel.prototype._bindSwipe = function () {
    var self = this;
    var startX = 0;
    var deltaX = 0;
    var threshold = 40;

    this.track.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX;
      deltaX = 0;
    }, { passive: true });

    this.track.addEventListener("touchmove", function (e) {
      deltaX = e.touches[0].clientX - startX;
    }, { passive: true });

    this.track.addEventListener("touchend", function () {
      if (deltaX > threshold) self.prev();
      else if (deltaX < -threshold) self.next();
    });
  };

  MultiCarousel.prototype._bindAutoplayPause = function () {
    var self = this;
    this.viewport.addEventListener("mouseenter", function () { self.pause(); });
    this.viewport.addEventListener("mouseleave", function () {
      if (!self._autoplayDone) self.play();
    });
    this.viewport.addEventListener("focusin", function () { self.pause(); });
    this.viewport.addEventListener("focusout", function () {
      if (!self._autoplayDone) self.play();
    });
  };

  MultiCarousel.prototype.play = function () {
    if (this._autoplayDone) return;
    var self = this;
    this.pause();
    this.timer = window.setInterval(function () {
      var cardWidth = self.cards[0].offsetWidth;
      var gap = parseFloat(window.getComputedStyle(self.track).gap) || 20;
      var step = cardWidth + gap;
      var totalWidth = self.cards.length * cardWidth + (self.cards.length - 1) * gap;
      var maxScroll = Math.max(0, totalWidth - self.viewport.clientWidth);
      var maxIdx = maxScroll > 0 ? Math.ceil(maxScroll / step) : 0;
      if (self.index >= maxIdx) {
        self._autoplayDone = true;
        self.pause();
      } else {
        self.next();
      }
    }, self.autoplayMs);
  };

  MultiCarousel.prototype.pause = function () {
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  };

  MultiCarousel.prototype.goTo = function (i, silent) {
    var cardWidth = this.cards[0].offsetWidth;
    var gap = parseFloat(window.getComputedStyle(this.track).gap) || 20;
    var step = cardWidth + gap;
    var totalWidth = this.cards.length * cardWidth + (this.cards.length - 1) * gap;
    var maxScroll = Math.max(0, totalWidth - this.viewport.clientWidth);

    // Only allow indices that produce a unique scroll position.
    // Multiple card indices can clamp to the same maxScroll pixel, causing
    // the carousel to appear stuck and left-arrow clicks to have no effect.
    var maxIdx = maxScroll > 0 ? Math.ceil(maxScroll / step) : 0;

    if (i < 0) i = maxIdx;
    if (i > maxIdx) i = 0;
    this.index = i;

    var target = Math.min(i * step, maxScroll);
    this.track.style.transform = "translateX(-" + target + "px)";

    if (this.statusEl && !silent) {
      this.statusEl.textContent = "Card " + (i + 1) + " of " + (maxIdx + 1);
    }
  };

  MultiCarousel.prototype.next = function () { this.goTo(this.index + 1); };
  MultiCarousel.prototype.prev = function () { this.goTo(this.index - 1); };

  new MultiCarousel({
    viewportId: "mustVisitCarousel",
    trackId: "mustVisitTrack",
    prevId: "mustVisitPrev",
    nextId: "mustVisitNext",
    statusId: "mustVisitStatus",
    autoplayMs: 5000
  });

  /* ---------------- Scroll-reveal (fade + slide-up) ---------------- */
  (function scrollReveal() {
    if (prefersReducedMotion) return;
    var elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    Array.prototype.forEach.call(elements, function (el) { observer.observe(el); });
  })();

  /* ---------------- Choose-the-school: mobile slider dots ---------------- */
  (function chooseSliderDots() {
    var list = document.getElementById("chooseList");
    var dotsWrap = document.getElementById("chooseDots");
    if (!list || !dotsWrap) return;

    var cards = Array.prototype.slice.call(list.children);

    cards.forEach(function (card, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", "Card " + (i + 1));
      dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
      dot.addEventListener("click", function () {
        card.scrollIntoView({ behavior: "smooth", inline: "start" });
      });
      dotsWrap.appendChild(dot);
    });

    var dots = Array.prototype.slice.call(dotsWrap.children);

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var idx = cards.indexOf(entry.target);
          dots.forEach(function (dot, i) {
            dot.setAttribute("aria-selected", i === idx ? "true" : "false");
          });
        }
      });
    }, { root: list, threshold: 0.6 });

    cards.forEach(function (card) { observer.observe(card); });
  })();
})();
