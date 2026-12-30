/* ==========================================================================
   Site Configuration — update your profile URLs here
   ========================================================================== */
const SITE_CONFIG = {
  email: "devanandaam8@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/devananda-a-m-175ab1308",
  githubUrl: "https://github.com/devananda123134",
};

/* ==========================================================================
   Project Case-Study Data (from resume)
   ========================================================================== */
const PROJECTS = {
  caremate: {
    eyebrow: "PROJECT 01 · ROLE: AI/ML DEVELOPER",
    title: "CareMate AI",
    tagline: "AI-Powered Personal Healthcare Companion",
    flow: [
      {
        step: "01",
        label: "Ingestion",
        detail: "PDF & image medical reports parsed via PyMuPDF and Gemini Vision.",
      },
      {
        step: "02",
        label: "Grounding",
        detail: "ChromaDB RAG pipeline retrieves relevant medical reference context.",
      },
      {
        step: "03",
        label: "Intelligence",
        detail: "Google Gemini API extracts lab values and generates clear explanations.",
      },
      {
        step: "04",
        label: "Services",
        detail: "Symptom guidance, allergy-aware diet plans, voice (gTTS) & triage.",
      },
    ],
    highlights: [
      "Developed the core AI intelligence layer for a healthcare companion application using Python and Google Gemini API.",
      "Built a ChromaDB-based RAG pipeline to provide context-aware responses grounded in medical reference documents.",
      "Implemented PDF and image-based medical report processing using PyMuPDF and Gemini Vision to extract laboratory values and generate easy-to-understand explanations.",
      "Developed modular services for symptom guidance, allergy-aware diet planning, voice interaction, and emergency symptom triage with appropriate non-diagnostic disclaimers.",
      "Collaborated on backend integration using GitHub branch workflows.",
    ],
    stack: ["Python", "Google Gemini API", "Gemini Vision", "ChromaDB", "RAG", "PyMuPDF", "gTTS"],
  },
  study: {
    eyebrow: "PROJECT 02 · EDTECH & LLM",
    title: "Augmented LLM-Based AI Study Assistant",
    tagline: "Context-Aware Learning & Exam Prep Chatbot",
    flow: [
      {
        step: "01",
        label: "Notes Upload",
        detail: "Students upload college notes for structured indexing.",
      },
      {
        step: "02",
        label: "Vector Index",
        detail: "FAISS stores document embeddings for fast similarity search.",
      },
      {
        step: "03",
        label: "Augmentation",
        detail: "LangChain orchestrates RAG retrieval, web search & external tools.",
      },
      {
        step: "04",
        label: "Study Output",
        detail: "Conversational memory, summaries & exam-oriented answers via FastAPI.",
      },
    ],
    highlights: [
      "Developed an AI study chatbot that answers student queries using uploaded college notes.",
      "Implemented Retrieval-Augmented Generation (RAG) for document retrieval and context-aware answer generation.",
      "Integrated web search and external tools to enhance information retrieval and response capabilities.",
      "Added conversational memory, note summarization, and exam-oriented answer generation.",
    ],
    stack: ["Python", "LLM", "RAG", "LangChain", "FAISS", "FastAPI"],
  },
  support: {
    eyebrow: "PROJECT 03 · SUPPORT AUTOMATION",
    title: "AI Support System",
    tagline: "RAG-Based Intelligent Chat Support",
    flow: [
      {
        step: "01",
        label: "Conversion",
        detail: "Automated document converter turns files into structured chunks.",
      },
      {
        step: "02",
        label: "Embeddings",
        detail: "Chunks are embedded and stored in a vector database.",
      },
      {
        step: "03",
        label: "Semantic Search",
        detail: "User queries retrieve the most relevant knowledge passages.",
      },
      {
        step: "04",
        label: "Delivery",
        detail: "FastAPI backend with voice input and login-based personalization.",
      },
    ],
    highlights: [
      "Developed an AI-powered support chatbot using Retrieval-Augmented Generation (RAG).",
      "Processed documents into structured chunks using an automated document converter.",
      "Implemented semantic search using embeddings and vector database technology.",
      "Built backend APIs using FastAPI for intelligent query answering.",
      "Integrated voice input and login-based personalized support features.",
    ],
    stack: ["Python", "FastAPI", "RAG", "Embeddings", "Vector Database"],
  },
};

/* ==========================================================================
   Helpers
   ========================================================================== */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

/* ==========================================================================
   Profile Links & Footer Year
   ========================================================================== */
function initConfig() {
  const yearEl = $("#current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const linkedin = $("#linkedin-link");
  if (linkedin) {
    if (SITE_CONFIG.linkedinUrl) {
      linkedin.href = SITE_CONFIG.linkedinUrl;
      linkedin.target = "_blank";
      linkedin.rel = "noopener noreferrer";
    } else {
      linkedin.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Add your LinkedIn URL in script.js → SITE_CONFIG.linkedinUrl");
      });
    }
  }

  const github = $("#github-link");
  if (github && SITE_CONFIG.githubUrl) {
    github.hidden = false;
    github.href = SITE_CONFIG.githubUrl;
    github.target = "_blank";
    github.rel = "noopener noreferrer";
  }
}

/* ==========================================================================
   Theme Toggle
   ========================================================================== */
function initTheme() {
  const root = document.documentElement;
  const toggle = $("#theme-toggle");
  const saved = localStorage.getItem("portfolio-theme");

  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  const updateLabel = () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    toggle?.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  };
  updateLabel();

  toggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    updateLabel();
  });
}

/* ==========================================================================
   Header, Mobile Menu & Active Scroll-Spy
   ========================================================================== */
function initNavigation() {
  const header = $("#site-header");
  const menuBtn = $("#menu-toggle");
  const mobileNav = $("#mobile-nav");
  const navLinks = $$(".nav-links a, .mobile-nav a");
  const sections = $$("main section[id]");

  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const closeMenu = () => {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");
    mobileNav.hidden = true;
  };

  menuBtn?.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    if (mobileNav) mobileNav.hidden = isOpen;
  });

  $$(".mobile-nav a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  // Scroll-spy
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((section) => spy.observe(section));
  }
}

/* ==========================================================================
   Scroll Reveal Animations
   ========================================================================== */
function initReveal() {
  const items = $$(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Skill Category Filter
   ========================================================================== */
function initSkillFilter() {
  const pills = $$(".filter-pill");
  const groups = $$(".skill-group");
  if (!pills.length || !groups.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      pills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-selected", String(active));
      });

      groups.forEach((group) => {
        const match = filter === "all" || group.dataset.category === filter;
        group.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* ==========================================================================
   Project Case-Study Modal
   ========================================================================== */
function initProjectModal() {
  const backdrop = $("#project-modal");
  const content = $("#modal-content");
  const closeBtn = $("#modal-close");
  const cards = $$(".project-card[data-project]");
  if (!backdrop || !content || !cards.length) return;

  let lastTrigger = null;

  const escapeHtml = (str) =>
    str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const openModal = (key, triggerEl) => {
    const project = PROJECTS[key];
    if (!project) return;
    lastTrigger = triggerEl || null;

    const flowHtml = project.flow
      .map(
        (node) => `
          <div class="modal-step">
            <span class="modal-step-num">${escapeHtml(node.step)}</span>
            <strong>${escapeHtml(node.label)}</strong>
            <span>${escapeHtml(node.detail)}</span>
          </div>`
      )
      .join("");

    const bulletsHtml = project.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const stackHtml = project.stack
      .map((tech) => `<li>${escapeHtml(tech)}</li>`)
      .join("");

    content.innerHTML = `
      <span class="mono-label">${escapeHtml(project.eyebrow)}</span>
      <h3 id="modal-title">${escapeHtml(project.title)}</h3>
      <p class="modal-tagline">${escapeHtml(project.tagline)}</p>

      <div class="modal-section-label">Architecture Flow</div>
      <div class="modal-flow">${flowHtml}</div>

      <div class="modal-section-label">Key Contributions &amp; Implementation</div>
      <ul class="modal-bullets">${bulletsHtml}</ul>

      <div class="modal-section-label">Technologies Used</div>
      <ul class="tag-list">${stackHtml}</ul>
    `;

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeModal = () => {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus();
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.project, card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.project, card);
      }
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

/* ==========================================================================
   Copy-to-Clipboard Actions
   ========================================================================== */
function initCopyButtons() {
  const copyValue = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${text}`);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      showToast(`Copied: ${text}`);
    }
  };

  $$(".copy-btn[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyValue(btn.dataset.copy));
  });

  const heroEmail = $("[data-copy-email]");
  heroEmail?.addEventListener("click", (e) => {
    e.preventDefault();
    copyValue(SITE_CONFIG.email);
  });
}

/* ==========================================================================
   Contact Form (mailto launcher)
   ========================================================================== */
function initContactForm() {
  const form = $("#contact-form");
  const hint = $("#form-hint");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !email || !subject || !message) {
      if (hint) {
        hint.textContent = "Please fill in all fields before composing your email.";
        hint.classList.add("is-error");
      }
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      if (hint) {
        hint.textContent = "Please enter a valid email address.";
        hint.classList.add("is-error");
      }
      return;
    }

    if (hint) {
      hint.textContent = "Opening your email client with the drafted message…";
      hint.classList.remove("is-error");
    }

    const body = `Hi Devananda,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    showToast("Email draft opened!");
    form.reset();
  });
}

/* Initialize */
document.addEventListener("DOMContentLoaded", () => {
  initConfig();
  initTheme();
  initNavigation();
  initReveal();
  initSkillFilter();
  initProjectModal();
  initCopyButtons();
  initContactForm();
});
