/* RedDent — shared site behavior */
(function () {
  "use strict";

  /* ---------- Appear-on-scroll animations ---------- */
  const animated = document.querySelectorAll(".anim");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const el = e.target;
            const delay = parseFloat(el.dataset.delay || "0");
            setTimeout(() => el.classList.add("in"), delay * 1000);
            io.unobserve(el);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -60px 0px" }
    );
    animated.forEach((el) => io.observe(el));
  } else {
    animated.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Mobile drawer ---------- */
  const header = document.querySelector(".site-header");
  const burger = document.querySelector(".nav-burger");
  if (burger && header) {
    burger.addEventListener("click", () => {
      header.classList.toggle("nav-open");
      document.body.style.overflow = header.classList.contains("nav-open") ? "hidden" : "";
    });
  }

  /* ---------- Dropdown (All Pages) ---------- */
  document.querySelectorAll(".nav-dd").forEach((dd) => {
    const toggle = dd.querySelector(".nav-dd-toggle");
    const isDesktop = () => window.matchMedia("(min-width: 1360px)").matches;
    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      dd.classList.toggle("open");
    });
    dd.addEventListener("mouseenter", () => { if (isDesktop()) dd.classList.add("open"); });
    dd.addEventListener("mouseleave", () => { if (isDesktop()) dd.classList.remove("open"); });
    document.addEventListener("click", (e) => {
      if (!dd.contains(e.target)) dd.classList.remove("open");
    });
  });

  /* ---------- Process tabs (accordion) ---------- */
  document.querySelectorAll("[data-process]").forEach((root) => {
    const tabs = root.querySelectorAll("[data-process-tab]");
    tabs.forEach((tab) => {
      const head = tab.querySelector("[data-process-head]");
      head.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.toggle("active", t === tab));
      });
    });
  });

  /* ---------- Video lightbox ---------- */
  document.querySelectorAll("[data-video-open]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const url = btn.getAttribute("data-video-open");
      const overlay = document.createElement("div");
      overlay.className = "video-overlay";
      overlay.innerHTML =
        '<div class="video-frame">' +
        '<iframe src="' + url + '" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>' +
        '<button class="video-close" aria-label="Close video">' +
        '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#fff" d="M18.3 5.7a1 1 0 0 0-1.4 0L12 10.6 7.1 5.7A1 1 0 0 0 5.7 7.1l4.9 4.9-4.9 4.9a1 1 0 1 0 1.4 1.4l4.9-4.9 4.9 4.9a1 1 0 0 0 1.4-1.4L13.4 12l4.9-4.9a1 1 0 0 0 0-1.4z"/></svg>' +
        "</button></div>";
      document.body.appendChild(overlay);
      document.body.style.overflow = "hidden";
      const close = () => {
        overlay.remove();
        document.body.style.overflow = "";
      };
      overlay.addEventListener("click", (ev) => { if (ev.target === overlay) close(); });
      overlay.querySelector(".video-close").addEventListener("click", close);
      document.addEventListener("keydown", function esc(ev) {
        if (ev.key === "Escape") { close(); document.removeEventListener("keydown", esc); }
      });
    });
  });

  /* ---------- Load more ---------- */
  document.querySelectorAll("[data-loadmore-group]").forEach((group) => {
    const btn = group.querySelector("[data-loadmore]");
    if (!btn) return;
    const hidden = group.querySelectorAll(".lm-hidden-wrap");
    if (!hidden.length) {
      btn.parentElement.style.display = "none";
      return;
    }
    btn.addEventListener("click", () => {
      hidden.forEach((el) => el.classList.remove("lm-hidden-wrap"));
      btn.parentElement.style.display = "none";
    });
  });

  /* ---------- Before / After comparison sliders ---------- */
  document.querySelectorAll("[data-ba]").forEach((slider) => {
    const handle = slider.querySelector(".ba-handle");
    if (!handle) return;

    let pos = 50;
    let dragging = false;
    let sweepTimers = [];

    const apply = (p) => {
      pos = Math.max(0, Math.min(100, p));
      slider.style.setProperty("--pos", pos + "%");
      handle.setAttribute("aria-valuenow", Math.round(pos));
    };

    const cancelSweep = () => {
      sweepTimers.forEach(clearTimeout);
      sweepTimers = [];
      slider.classList.remove("ba-animating");
    };

    const posFromX = (clientX) => {
      const r = slider.getBoundingClientRect();
      return ((clientX - r.left) / r.width) * 100;
    };

    // Drag anywhere on the image, and tap/click to jump straight to that point
    slider.addEventListener("pointerdown", (e) => {
      cancelSweep();
      dragging = true;
      try { slider.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
      apply(posFromX(e.clientX));
    });
    slider.addEventListener("pointermove", (e) => {
      if (dragging) apply(posFromX(e.clientX));
    });
    const stopDrag = () => { dragging = false; };
    slider.addEventListener("pointerup", stopDrag);
    slider.addEventListener("pointercancel", stopDrag);
    slider.addEventListener("lostpointercapture", stopDrag);

    // Keyboard control once the handle is focused
    handle.addEventListener("keydown", (e) => {
      const step = e.shiftKey ? 10 : 2;
      const moves = { ArrowLeft: -step, ArrowRight: step, Home: -100, End: 100 };
      if (!(e.key in moves)) return;
      cancelSweep();
      apply(e.key === "Home" ? 0 : e.key === "End" ? 100 : pos + moves[e.key]);
      e.preventDefault();
    });
    handle.addEventListener("click", (e) => e.preventDefault());

    // Sweep once when it first scrolls into view, so visitors see it's interactive
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(slider);
          slider.classList.add("ba-animating");
          sweepTimers.push(setTimeout(() => apply(78), 400));
          sweepTimers.push(setTimeout(() => apply(24), 1300));
          sweepTimers.push(setTimeout(() => apply(50), 2200));
          sweepTimers.push(setTimeout(() => slider.classList.remove("ba-animating"), 3150));
        }
      }, { threshold: 0.35 });
      io.observe(slider);
    }
  });

  /* ---------- Forms (demo submit) ---------- */
  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector(".btn .btn-text");
      if (btn) {
        const original = btn.textContent;
        btn.textContent = "Thank you";
        setTimeout(() => { btn.textContent = original; form.reset(); }, 2500);
      }
    });
  });
})();
