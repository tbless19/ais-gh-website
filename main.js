/* Palace Senior High School — site behaviour */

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

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initHeader();
  initMobileNav();
  initHero();
  initReveal();
  initGallery();
  initContactForm();
});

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
    timer = setInterval(next, 5500);
  }

  restart();
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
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
