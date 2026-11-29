/* ==========================================================================
   ABOVE 3,000 — site behaviour
   No dependencies. No tracking. No data leaves the browser unless a
   subscription endpoint is explicitly configured below.
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  /* ----------------------------------------------------------------------
     SUBSCRIPTION ENDPOINT
     Leave null until an email service provider (ESP) is connected.
     Set it to your form action, e.g.
       "https://buttondown.com/api/emails/embed-subscribe/your-list"
     or a serverless function URL that forwards to your ESP.
     Until then the form never claims a signup succeeded.
     ---------------------------------------------------------------------- */
  var SUBSCRIBE_ENDPOINT = null;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- mobile navigation ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (header && toggle) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    header.querySelectorAll(".nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- one-time staggered reveal on enter ---------- */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- hero parallax (poster frame only) ---------- */
  var heroFrame = document.querySelector(".film-frame--hero");
  var heroMedia = heroFrame ? heroFrame.querySelector(".film-frame__media") : null;
  if (heroFrame && heroMedia && !reduceMotion.matches) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var rect = heroFrame.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          var progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
          var shift = (progress - 0.5) * 26;
          heroMedia.style.transform = "translate3d(0," + shift.toFixed(2) + "px,0) scale(1.06)";
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- video player ----------
     A real film file is not connected yet. If data-video-src is present the
     player swaps the poster for a <video>; otherwise it shows an honest
     status line instead of pretending to play something.                  */
  document.querySelectorAll(".film-play").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var host = btn.closest("[data-video-src]") || btn.closest(".film-frame, .player__poster");
      if (!host) return;
      var src = host.getAttribute("data-video-src");
      var outer = host.classList.contains("player__poster") ? host.closest(".player") : null;
      var statusHost = outer ? outer.parentNode : host.parentNode;
      var status = statusHost.querySelector(".film-status");

      if (src) {
        var media = host.querySelector(".film-frame__media") || host;
        var video = document.createElement("video");
        video.src = src;
        video.poster = (host.querySelector("img") || {}).currentSrc || "";
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.style.cssText = "width:100%;height:100%;object-fit:cover;";
        media.innerHTML = "";
        media.appendChild(video);
        btn.style.display = "none";
        return;
      }

      if (!status) {
        status = document.createElement("p");
        status.className = "film-status";
        status.setAttribute("role", "status");
        status.style.cssText = "margin:12px 0 0;font:400 11px/1.6 var(--mono);color:#7E9384;";
        statusHost.appendChild(status);
      }
      status.textContent = "FILM FILE NOT CONNECTED YET — POSTER FRAME SHOWN. SEE IMAGERY & DATA STATUS FOR THE HANDOFF NOTE.";
    });
  });

  /* ---------- secondary hero CTA scrolls to the film section ---------- */
  document.querySelectorAll('[data-scroll-to]').forEach(function (el) {
    el.addEventListener("click", function (e) {
      var target = document.querySelector(el.getAttribute("data-scroll-to"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
      }
    });
  });

  /* ---------- 3-second hover scrub preview on short cards ---------- */
  document.querySelectorAll(".short").forEach(function (card) {
    var timer;
    card.addEventListener("mouseenter", function () {
      card.classList.add("is-previewing");
      timer = window.setTimeout(function () { card.classList.remove("is-previewing"); }, 3000);
    });
    card.addEventListener("mouseleave", function () {
      window.clearTimeout(timer);
      card.classList.remove("is-previewing");
    });
  });

  /* ---------- newsletter ---------- */
  var form = document.getElementById("subscribe-form");
  if (form) {
    var status = form.parentNode.querySelector(".form-status");
    var input = form.querySelector('input[type="email"]');
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!input.checkValidity()) {
        status.textContent = "Please enter a valid email address.";
        input.focus();
        return;
      }
      if (!SUBSCRIBE_ENDPOINT) {
        status.innerHTML = "Subscription is not connected yet, so nothing was sent. Browse the <a href='article.html'>permit guide</a> in the meantime.";
        return;
      }
      status.textContent = "Sending…";
      fetch(SUBSCRIBE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      }).then(function (r) {
        status.textContent = r.ok ? "You're on the list. Check your inbox to confirm." : "Something went wrong. Please try again.";
        if (r.ok) form.reset();
      }).catch(function () {
        status.textContent = "Network error. Please try again in a moment.";
      });
    });
  }

  /* ---------- route index filters ---------- */
  var filterGroup = document.querySelector("[data-filter-group]");
  if (filterGroup) {
    var filterButtons = filterGroup.querySelectorAll("[data-filter]");
    var filterRows = document.querySelectorAll("[data-filter-row]");
    var filterCount = document.querySelector("[data-filter-count]");
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          var on = (b === btn);
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        var shown = 0;
        filterRows.forEach(function (row) {
          var tags = (row.getAttribute("data-filter-row") || "").split(" ");
          var match = (value === "all" || tags.indexOf(value) !== -1);
          row.hidden = !match;
          if (match) shown += 1;
        });
        if (filterCount) filterCount.textContent = "Showing " + shown + " entries";
      });
    });
  }

  /* ---------- current-page nav state ---------- */
  var path = window.location.pathname.replace(/\/index\.html$/, "/");
  var marked = false;
  document.querySelectorAll(".nav a[href]").forEach(function (a) {
    if (!marked && new URL(a.href).pathname.replace(/\/index\.html$/, "/") === path) {
      a.setAttribute("aria-current", "page");
      marked = true;
    }
  });
})();
