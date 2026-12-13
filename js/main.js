/* =========================================================
   EDIT YOUR LINKS HERE. Every Gmail / LinkedIn / GitHub /
   resume button on the page is filled in from this object.
   ========================================================= */
const PROFILE = {
  email: "prabhuduttamangual@gmail.com",
  linkedin: "https://www.linkedin.com/in/prabhudutta-mangual-1709a7190/",
  github: "", // add a GitHub URL here and a button with data-link="github" if you want one
  resume: "assets/Prabhudutta_Mangual_Resume.pdf",
  // The contact form sends messages through FormSubmit (formsubmit.co) to your email.
  // The first message sent triggers an "Activate Form" email to you: click it once and
  // every message after that lands in your inbox. FormSubmit's activation email also gives
  // you a random alias you can put here instead of your address, to hide your email.
  formEndpoint: "https://formsubmit.co/ajax/prabhuduttamangual@gmail.com",
};

(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Links from PROFILE ---------- */
  // Opens a new message in Gmail (web) addressed to you.
  function gmailComposeUrl(subject = "", body = "") {
    let url = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(PROFILE.email);
    if (subject) url += "&su=" + encodeURIComponent(subject);
    if (body) url += "&body=" + encodeURIComponent(body);
    return url;
  }

  const links = {
    gmail: gmailComposeUrl(),
    mailto: "mailto:" + PROFILE.email,
    linkedin: PROFILE.linkedin,
    github: PROFILE.github,
    resume: PROFILE.resume,
  };
  $$("[data-link]").forEach((el) => {
    const url = links[el.dataset.link];
    if (url) el.href = url;
  });

  const texts = {
    email: PROFILE.email,
    linkedin: PROFILE.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
  };
  $$("[data-text]").forEach((el) => {
    const text = texts[el.dataset.text];
    if (text) el.textContent = text;
  });

  /* ---------- Toast ---------- */
  const toast = $(".toast");
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  /* ---------- Copy email ---------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      ta.remove();
      return ok;
    }
  }

  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = texts[btn.dataset.copy];
      const ok = await copyText(value);
      showToast(ok ? "Email address copied" : "Couldn't copy. My email is " + value);
      closeConnect();
    });
  });

  /* ---------- Connect dropdown ---------- */
  const connectBtn = $(".connect-toggle");
  const connectMenu = $("#connect-menu");

  function openConnect() {
    connectMenu.hidden = false;
    connectBtn.setAttribute("aria-expanded", "true");
  }
  function closeConnect(returnFocus = false) {
    if (connectMenu.hidden) return;
    connectMenu.hidden = true;
    connectBtn.setAttribute("aria-expanded", "false");
    if (returnFocus) connectBtn.focus();
  }

  connectBtn.addEventListener("click", () => {
    if (connectMenu.hidden) openConnect();
    else closeConnect();
  });
  connectMenu.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeConnect();
  });

  // Close the connect menu on outside click / Escape
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".connect")) closeConnect();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeConnect(true);
  });

  /* ---------- Back-to-top button ---------- */
  const toTop = $(".to-top");
  function onScroll() {
    toTop.classList.toggle("is-visible", window.scrollY > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ---------- Highlight current section in the nav ---------- */
  const navLinks = $$(".main-nav a");
  const spiedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    spiedSections.forEach((s) => spy.observe(s));
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => {
      // Stagger cards that sit in the same grid
      const siblings = Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"));
      const index = siblings.indexOf(el);
      if (index > 0) {
        el.style.transitionDelay = Math.min(index, 5) * 70 + "ms";
        el.addEventListener("transitionend", () => { el.style.transitionDelay = ""; }, { once: true });
      }
      revealer.observe(el);
    });
  }

  /* ---------- Software logos: show letters until the logo file exists ---------- */
  $$(".tool-logo img").forEach((img) => {
    img.decode().catch(() => img.parentElement.classList.add("is-missing"));
  });

  /* ---------- Photo slideshows ----------
     Each .slideshow holds .slide figures. Photos crossfade every few seconds,
     pause on hover/focus, and only run while on screen. Dots let visitors pick a photo.
     With "reduce motion" turned on, they don't auto-advance. */
  $$(".slideshow").forEach((show, showIndex) => {
    const slides = $$(".slide", show);
    const caption = $(".slide-caption", show);
    const dotsWrap = $(".slide-dots", show);
    if (!slides.length) return;

    if (slides.length < 2) {
      dotsWrap.hidden = true;
      return;
    }

    // Slightly different timing per slideshow so they don't all change together
    const interval = (Number(show.dataset.interval) || 4500) + showIndex * 350;
    show.style.setProperty("--interval", interval + "ms");

    let current = slides.findIndex((s) => s.classList.contains("is-active"));
    if (current < 0) current = 0;

    const dots = slides.map((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slide-dot";
      dot.setAttribute("aria-label", `Show photo ${i + 1} of ${slides.length}`);
      dot.addEventListener("click", () => { go(i); start(); });
      dotsWrap.appendChild(dot);
      return dot;
    });
    dots[current].setAttribute("aria-current", "true");

    function go(index) {
      slides[current].classList.remove("is-active");
      dots[current].removeAttribute("aria-current");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      dots[current].setAttribute("aria-current", "true");
      if (caption) {
        caption.textContent = slides[current].dataset.caption || "";
        if (!prefersReducedMotion && caption.animate) {
          caption.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease" });
        }
      }
    }

    let timer = null;
    let onScreen = false;
    let paused = false;
    let zoomStarted = false;

    function stop() {
      clearInterval(timer);
      timer = null;
      show.classList.remove("is-playing");
    }
    function start() {
      stop();
      if (prefersReducedMotion || !onScreen || paused || document.hidden) return;
      if (!zoomStarted) {
        // the first photo was already showing on load: give it the same slow zoom as the rest
        zoomStarted = true;
        const img = $("img", slides[current]);
        img.style.transition = "none";
        img.style.transform = "scale(1.07)";
        void img.offsetWidth;
        img.style.transition = "";
        img.style.transform = "";
      }
      show.classList.add("is-playing");
      timer = setInterval(() => go(current + 1), interval);
    }

    show.addEventListener("mouseenter", () => { paused = true; stop(); });
    show.addEventListener("mouseleave", () => { paused = false; start(); });
    show.addEventListener("focusin", () => { paused = true; stop(); });
    show.addEventListener("focusout", () => { paused = false; start(); });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        onScreen = entries[0].isIntersecting;
        if (onScreen) start();
        else stop();
      }, { threshold: 0.3 }).observe(show);
    } else {
      onScreen = true;
      start();
    }
  });

  /* ---------- Rotating tall-card carousels (Experience / Projects / Research) ----------
     The cards turn on their own. Visitors can click a side card, use the arrows or dots,
     swipe, or press the left/right arrow keys. The chosen card's details show beside it,
     and the photos inside the front card cross-fade. With "reduce motion" on, nothing
     moves by itself. */
  $$(".carousel").forEach((car, ci) => {
    const cards = $$(".cf-card", car);
    const details = $$(".cf-detail", car);
    const dotsWrap = $(".cf-dots", car);
    const n = cards.length;
    if (!n) return;

    let active = 0;
    const interval = (Number(car.dataset.interval) || 6500) + ci * 600;
    car.style.setProperty("--interval", interval + "ms");

    const dots = cards.map((card, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "cf-dot";
      const title = $(".cf-title", card);
      dot.setAttribute("aria-label", "Show " + (title ? title.textContent : "item " + (i + 1)));
      dot.addEventListener("click", () => go(i));
      dotsWrap.appendChild(dot);
      return dot;
    });

    function layout() {
      cards.forEach((card, i) => {
        let off = i - active;
        if (off > n / 2) off -= n;
        if (off < -n / 2) off += n;
        const a = Math.abs(off);
        card.style.transform = "translateX(" + off * 52 + "%) scale(" + (1 - Math.min(a, 2) * 0.16) + ") rotateY(" + off * -18 + "deg)";
        card.style.opacity = a === 0 ? "1" : a === 1 ? "0.55" : a === 2 ? "0.2" : "0";
        card.style.zIndex = String(10 - a);
        card.style.pointerEvents = a > 2 ? "none" : "";
        card.tabIndex = a > 2 ? -1 : 0;
        card.classList.toggle("is-active", a === 0);
        if (a === 0) card.setAttribute("aria-current", "true");
        else card.removeAttribute("aria-current");
      });
      details.forEach((d, i) => d.classList.toggle("is-active", i === active));
      dots.forEach((d, i) => (i === active ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
    }

    function go(i) {
      active = ((i % n) + n) % n;
      layout();
      start();
    }

    function rotatePhotos() {
      const photos = $$(".cf-photo", cards[active]);
      if (photos.length < 2) return;
      const cur = Math.max(0, photos.findIndex((p) => p.classList.contains("is-active")));
      photos[cur].classList.remove("is-active");
      photos[(cur + 1) % photos.length].classList.add("is-active");
    }

    // choosing a card
    let swiped = false;
    cards.forEach((card, i) => card.addEventListener("click", () => {
      if (swiped) { swiped = false; return; }
      if (i !== active) go(i);
    }));
    $(".cf-prev", car).addEventListener("click", () => go(active - 1));
    $(".cf-next", car).addEventListener("click", () => go(active + 1));
    car.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { go(active - 1); e.preventDefault(); }
      if (e.key === "ArrowRight") { go(active + 1); e.preventDefault(); }
    });

    // swiping on the cards
    const stage = $(".cf-stage", car);
    let startX = null;
    stage.addEventListener("pointerdown", (e) => { startX = e.clientX; });
    stage.addEventListener("pointerup", (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) {
        swiped = true;
        go(active + (dx < 0 ? 1 : -1));
        setTimeout(() => { swiped = false; }, 0);
      }
    });

    // turning on its own
    let timer = null;
    let photoTimer = null;
    let onScreen = false;
    let paused = false;
    function stop() {
      clearInterval(timer);
      clearInterval(photoTimer);
      timer = photoTimer = null;
      car.classList.remove("is-playing");
    }
    function start() {
      stop();
      if (prefersReducedMotion || !onScreen || paused || document.hidden) return;
      car.classList.add("is-playing");
      if (n > 1) timer = setInterval(() => go(active + 1), interval);
      photoTimer = setInterval(rotatePhotos, 3200);
    }
    car.addEventListener("mouseenter", () => { paused = true; stop(); });
    car.addEventListener("mouseleave", () => { paused = false; start(); });
    car.addEventListener("focusin", () => { paused = true; stop(); });
    car.addEventListener("focusout", () => { paused = false; start(); });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        onScreen = entries[0].isIntersecting;
        if (onScreen) start();
        else stop();
      }, { threshold: 0.3 }).observe(car);
    } else {
      onScreen = true;
      start();
    }

    layout();
  });

  /* ---------- Contact form: sends the message straight to your inbox (via FormSubmit) ---------- */
  const form = $("#contact-form");
  const formStatus = $(".form-status", form);
  const sendBtn = $('button[type="submit"]', form);
  const sendLabel = $(".btn-label", sendBtn);

  function setStatus(type, text) {
    formStatus.hidden = false;
    formStatus.className = "form-status is-" + type;
    formStatus.textContent = text;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (String(data.get("_honey") || "").trim()) return; // a bot filled the hidden spam-trap field

    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message")).trim();

    sendBtn.disabled = true;
    sendLabel.textContent = "Sending...";
    formStatus.hidden = true;

    try {
      const res = await fetch(PROFILE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: subject ? "Portfolio: " + subject : "New message from " + name + " (portfolio)",
          _replyto: email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (res.ok && String(result.success) === "true") {
        form.reset();
        setStatus("ok", "Thanks! Your message has been sent. I'll get back to you soon.");
      } else if (/activat/i.test(result.message || "")) {
        // only happens before the form is activated (see PROFILE.formEndpoint above)
        setStatus("info", "This form is waiting for activation. Check " + PROFILE.email + " for an \"Activate Form\" email from FormSubmit.");
      } else {
        throw new Error(result.message || "Request failed");
      }
    } catch (err) {
      setStatus("error", "Sorry, the message couldn't be sent. Please email me directly at " + PROFILE.email + ".");
    } finally {
      sendBtn.disabled = false;
      sendLabel.textContent = "Send message";
    }
  });

  /* ---------- Footer year ---------- */
  $("#year").textContent = new Date().getFullYear();
})();
