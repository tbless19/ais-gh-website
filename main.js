/* Palace Senior High School — site behaviour + motion */

const HERO_IMAGES = [
  "images/campus-1.jpg",
  "images/students-learning.jpg",
  "images/classroom-tech.jpg",
  "images/science-lab.jpg",
  "images/graduation-ceremony.jpg",
  "images/sports-activities.jpg"
];

const GALLERY = {
  classroom: {
    src: "images/classroom-tech.jpg",
    title: "Classrooms",
    description: "Focused learning spaces for senior high instruction and WASSCE preparation."
  },
  science: {
    src: "images/science-lab.jpg",
    title: "Science laboratory",
    description: "Hands-on experiments supporting General Science electives."
  },
  library: {
    src: "images/library-study.jpg",
    title: "Study spaces",
    description: "Quiet areas for revision, research, and group study."
  },
  sports: {
    src: "images/sports-activities.jpg",
    title: "Sports",
    description: "Physical education and games that build teamwork and resilience."
  },
  arts: {
    src: "images/arts-program.jpg",
    title: "Arts & practicals",
    description: "Creative and practical programmes across Arts and Home Economics."
  },
  campus: {
    src: "images/campus-1.jpg",
    title: "Campus grounds",
    description: "Our Buokrom campus — a place to learn, grow, and belong."
  }
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  injectMotionChrome();
  initPageEnter();
  initPageTransitions();
  initScrollProgress();
  initHeader();
  initMobileNav();
  initHero();
  initReveal();
  initGallery();
  initContactForm();
  initParallaxGraphics();
});

function injectMotionChrome() {
  if (prefersReducedMotion()) return;

  if (!document.querySelector(".scroll-progress")) {
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.prepend(bar);
  }

  if (!document.querySelector(".page-transition")) {
    const overlay = document.createElement("div");
    overlay.className = "page-transition";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = `
      <div class="page-transition__panel">
        <div class="page-transition__brand">
          <img src="images/pshs-logo.png" alt="">
          <span>Palace Senior High School</span>
          <small>Ever Faithful · Ever Sure</small>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  document.querySelectorAll(".hero, .page-hero").forEach((host) => {
    if (host.querySelector(".graphic-layer")) return;
    const layer = document.createElement("div");
    layer.className = "graphic-layer";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = `
      <div class="graphic-grid"></div>
      <div class="graphic-orb graphic-orb--one"></div>
      <div class="graphic-orb graphic-orb--two"></div>
      <div class="graphic-orb graphic-orb--three"></div>
      <div class="graphic-ring graphic-ring--lg"></div>
      <div class="graphic-ring graphic-ring--sm"></div>
    `;
    host.appendChild(layer);
  });
}

function initPageEnter() {
  requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
    document.querySelectorAll(".section-label").forEach((label, i) => {
      setTimeout(() => label.classList.add("is-drawn"), 400 + i * 80);
    });
  });
}

function initPageTransitions() {
  if (prefersReducedMotion()) return;

  const overlay = document.querySelector(".page-transition");
  if (!overlay) return;

  const sameOriginHtml = (href) => {
    try {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return false;
      if (url.hash && url.pathname === window.location.pathname) return false;
      return /\.html?$|\/$/.test(url.pathname) || url.pathname.split("/").pop() === "";
    } catch (_) {
      return false;
    }
  };

  const navigateWithTransition = (href) => {
    document.body.classList.add("is-leaving");
    overlay.classList.add("is-active", "is-covering");
    window.setTimeout(() => {
      window.location.href = href;
    }, 620);
  };

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === "_blank") return;

    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    if (!sameOriginHtml(href)) return;

    e.preventDefault();
    navigateWithTransition(link.href);
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      overlay.classList.remove("is-active", "is-covering", "is-revealing");
      document.body.classList.remove("is-leaving");
      document.body.classList.add("is-ready");
    }
  });
}

function initScrollProgress() {
  const bar = document.querySelector(".scroll-progress");
  if (!bar) return;

  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${progress}%`;
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function initHeader() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  const close = () => {
    toggle.classList.remove("open");
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", close);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function initHero() {
  const media = document.getElementById("heroMedia");
  const nav = document.getElementById("heroNav");
  if (!media) return;

  const slides = HERO_IMAGES.map((src, index) => {
    const slide = document.createElement("div");
    slide.className = "hero-slide" + (index === 0 ? " active" : "");
    slide.style.backgroundImage = `url("${src}")`;
    media.appendChild(slide);

    if (nav) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hero-dot" + (index === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Show slide ${index + 1}`);
      dot.addEventListener("click", () => goTo(index));
      nav.appendChild(dot);
    }

    return slide;
  });

  if (!slides.length) return;

  let current = 0;
  let timer;
  const dots = nav ? Array.from(nav.querySelectorAll(".hero-dot")) : [];

  function goTo(index) {
    slides[current].classList.remove("active");
    if (dots[current]) dots[current].classList.remove("active");
    current = index;
    slides[current].classList.add("active");
    if (dots[current]) dots[current].classList.add("active");
    restart();
  }

  function next() {
    goTo((current + 1) % slides.length);
  }

  function restart() {
    clearInterval(timer);
    if (!prefersReducedMotion()) timer = setInterval(next, 5500);
  }

  restart();
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  items.forEach((el, index) => {
    const siblings = el.parentElement
      ? Array.from(el.parentElement.children).filter((child) => child.classList.contains("reveal"))
      : [];
    const localIndex = siblings.indexOf(el);
    const delay = Math.max(localIndex, 0) * 90;
    el.style.setProperty("--reveal-delay", `${delay}ms`);

    if (index % 5 === 1) el.classList.add("reveal-left");
    if (index % 5 === 2) el.classList.add("reveal-right");
    if (index % 5 === 3) el.classList.add("reveal-scale");
  });

  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

function initParallaxGraphics() {
  if (prefersReducedMotion()) return;

  const layers = document.querySelectorAll(".graphic-layer");
  if (!layers.length) return;

  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    layers.forEach((layer) => {
      const host = layer.parentElement;
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.04;
      layer.style.transform = `translate3d(0, ${offset + y * 0.01}px, 0)`;
    });
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );

  update();
}

function initGallery() {
  const modal = document.getElementById("galleryModal");
  const modalImage = document.getElementById("modalImage");
  const modalCaption = document.getElementById("modalCaption");
  const closeBtn = document.getElementById("modalClose");
  if (!modal || !modalImage) return;

  const open = (key) => {
    const data = GALLERY[key];
    if (!data) return;
    modalImage.src = data.src;
    modalImage.alt = data.title;
    if (modalCaption) {
      modalCaption.innerHTML = `<strong>${data.title}</strong><br>${data.description}`;
    }
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-gallery]").forEach((btn) => {
    btn.addEventListener("click", () => open(btn.getAttribute("data-gallery")));
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const status = document.getElementById("formStatus");
  const submitBtn = form.querySelector(".form-submit");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (status) {
      status.textContent = "";
      status.className = "form-status";
    }

    const original = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
    }

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (res.ok) {
        form.reset();
        if (status) {
          status.textContent = "Message sent. Thank you — we will be in touch.";
          status.classList.add("success");
        }
      } else {
        const payload = await res.json().catch(() => ({}));
        if (status) {
          status.textContent = payload.error || "Message could not be sent. Please try again.";
          status.classList.add("error");
        }
      }
    } catch (_) {
      if (status) {
        status.textContent = "Network error. Please try again.";
        status.classList.add("error");
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = original;
      }
    }
  });
}
