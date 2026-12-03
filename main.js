// Mobile menu, current-section highlight, scroll progress, reveal on scroll,
// counting numbers, cursor spotlights, typed status panel and footer year.
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Current section in the nav
  var links = nav ? nav.querySelectorAll('a[href^="#"]') : [];
  if (hasIO && links.length) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && byId[entry.target.id]) {
          links.forEach(function (a) { a.classList.remove("is-active"); });
          byId[entry.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
  }

  // Scroll progress bar
  var bar = document.querySelector(".progress span");
  if (bar) {
    var ticking = false;
    var update = function () {
      var max = root.scrollHeight - window.innerHeight;
      bar.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max) : 0);
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  // Reveal cards as they scroll in (only ones that start below the fold)
  if (hasIO && !reduce) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("pending");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el, i) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("pending");
        el.style.transitionDelay = (i % 3) * 70 + "ms";
        revealObserver.observe(el);
      }
    });
  }

  // Count numbers up when they come into view
  var counters = document.querySelectorAll(".count");
  var runCount = function (el) {
    var to = parseInt(el.getAttribute("data-to"), 10);
    if (isNaN(to)) return;
    var from = to > 1000 ? to - 23 : 0;
    var start = null;
    var dur = 1200;
    var step = function (t) {
      if (!start) start = t;
      var k = Math.min(1, (t - start) / dur);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * eased);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (counters.length && hasIO && !reduce) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObserver.observe(el); });
  }

  // Cursor spotlight on cards, and a glow that follows the cursor in the hero
  var finePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  if (finePointer && !reduce) {
    document.querySelectorAll(".spot").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px");
        el.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
    var hero = document.querySelector(".hero");
    if (hero) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        hero.style.setProperty("--hx", (e.clientX - r.left) + "px");
        hero.style.setProperty("--hy", (e.clientY - r.top) + "px");
      });
    }
  }

  // Type the status panel values in, one line after another
  var values = document.querySelectorAll(".status-list dd");
  if (values.length && !reduce) {
    var texts = [];
    values.forEach(function (dd) { texts.push(dd.textContent); dd.textContent = ""; });
    var line = 0;
    var typeLine = function () {
      if (line >= values.length) return;
      var dd = values[line];
      var text = texts[line];
      var n = 0;
      dd.classList.add("typing");
      var tick = setInterval(function () {
        n++;
        dd.textContent = text.slice(0, n);
        if (n >= text.length) {
          clearInterval(tick);
          if (line < values.length - 1) dd.classList.remove("typing");
          line++;
          setTimeout(typeLine, 120);
        }
      }, 28);
    };
    setTimeout(typeLine, 500);
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
