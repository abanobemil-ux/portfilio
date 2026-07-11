// ============================================================
// PERSONAL PORTFOLIO - COMPLETE JAVASCRIPT
// ============================================================

// ============================================================
// 1. THEME TOGGLE (Dark / Light Mode)
// ============================================================
const themeToggleBtn = document.getElementById("theme-toggle-button");
const htmlEl = document.documentElement;

function applyTheme(isDark) {
    if (isDark) {
        htmlEl.classList.add("dark");
        themeToggleBtn?.setAttribute("aria-pressed", "true");
    } else {
        htmlEl.classList.remove("dark");
        themeToggleBtn?.setAttribute("aria-pressed", "false");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

// Load saved theme (default: dark)
const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme !== "light");

themeToggleBtn?.addEventListener("click", () => {
    const isDark = htmlEl.classList.contains("dark");
    applyTheme(!isDark);
});

// ============================================================
// 2. NAVBAR SCROLL EFFECT
// ============================================================
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header?.classList.add("shadow-md");
    } else {
        header?.classList.remove("shadow-md");
    }
});

// ============================================================
// 3. SCROLL TO TOP BUTTON
// ============================================================
const scrollToTopBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        scrollToTopBtn?.classList.remove("opacity-0", "invisible");
        scrollToTopBtn?.classList.add("opacity-100", "visible");
    } else {
        scrollToTopBtn?.classList.add("opacity-0", "invisible");
        scrollToTopBtn?.classList.remove("opacity-100", "visible");
    }
});

scrollToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ============================================================
// 4. PORTFOLIO FILTER
// ============================================================
const filterBtns = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        // Update active button
        filterBtns.forEach((b) => {
            b.classList.remove(
                "active",
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white"
            );
            b.classList.add(
                "bg-white",
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300",
                "border",
                "border-slate-300",
                "dark:border-slate-700"
            );
            b.setAttribute("aria-pressed", "false");
        });

        btn.classList.add(
            "active",
            "bg-linear-to-r",
            "from-primary",
            "to-secondary",
            "text-white"
        );
        btn.classList.remove(
            "bg-white",
            "dark:bg-slate-800",
            "text-slate-600",
            "dark:text-slate-300",
            "border",
            "border-slate-300",
            "dark:border-slate-700"
        );
        btn.setAttribute("aria-pressed", "true");

        const filter = btn.dataset.filter;

        portfolioItems.forEach((item) => {
            if (filter === "all" || item.dataset.category === filter) {
                item.style.display = "";
                item.style.animation = "fadeInUp 0.4s ease forwards";
            } else {
                item.style.display = "none";
            }
        });
    });
});

// ============================================================
// 5. TESTIMONIALS CAROUSEL
// ============================================================
const carousel = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const indicators = document.querySelectorAll(".carousel-indicator");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");

let currentIndex = 0;
let autoPlayInterval = null;
let cardsPerView = getCardsPerView();

function getCardsPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
}

function updateCarousel() {
    const totalCards = cards.length;
    const maxIndex = totalCards - cardsPerView;
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const cardWidth = cards[0]?.offsetWidth || 0;
    carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;

    // Update indicators
    indicators.forEach((dot, i) => {
        const isActive = i === currentIndex;
        dot.classList.toggle("bg-accent", isActive);
        dot.classList.toggle("w-6", isActive);
        dot.classList.toggle("bg-slate-400", !isActive);
        dot.classList.toggle("dark:bg-slate-600", !isActive);
        dot.setAttribute("aria-selected", isActive ? "true" : "false");
    });
}

function goNext() {
    const maxIndex = cards.length - cardsPerView;
    currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    updateCarousel();
}

function goPrev() {
    const maxIndex = cards.length - cardsPerView;
    currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    updateCarousel();
}

nextBtn?.addEventListener("click", () => {
    goNext();
    resetAutoPlay();
});

prevBtn?.addEventListener("click", () => {
    goPrev();
    resetAutoPlay();
});

indicators.forEach((dot) => {
    dot.addEventListener("click", () => {
        currentIndex = parseInt(dot.dataset.index);
        updateCarousel();
        resetAutoPlay();
    });
});

function startAutoPlay() {
    autoPlayInterval = setInterval(goNext, 4000);
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
}

// Handle resize
window.addEventListener("resize", () => {
    cardsPerView = getCardsPerView();
    updateCarousel();
});

updateCarousel();
startAutoPlay();

// ============================================================
// 6. SETTINGS SIDEBAR (Font & Theme Color)
// ============================================================
const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");
const resetSettingsBtn = document.getElementById("reset-settings");

function openSidebar() {
    settingsSidebar?.classList.remove("translate-x-full");
    settingsSidebar?.setAttribute("aria-hidden", "false");
    settingsToggle?.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
    settingsSidebar?.classList.add("translate-x-full");
    settingsSidebar?.setAttribute("aria-hidden", "true");
    settingsToggle?.setAttribute("aria-expanded", "false");
}

settingsToggle?.addEventListener("click", () => {
    const isOpen = !settingsSidebar?.classList.contains("translate-x-full");
    isOpen ? closeSidebar() : openSidebar();
});

closeSettings?.addEventListener("click", closeSidebar);

// Close sidebar when clicking outside
document.addEventListener("click", (e) => {
    if (
        settingsSidebar &&
        !settingsSidebar.classList.contains("translate-x-full") &&
        !settingsSidebar.contains(e.target) &&
        e.target !== settingsToggle &&
        !settingsToggle?.contains(e.target)
    ) {
        closeSidebar();
    }
});

// ---- FONT SWITCHER ----
const fontOptions = document.querySelectorAll(".font-option");
const fontMap = {
    tajawal: "font-tajawal",
    cairo: "font-cairo",
    alexandria: "font-alexandria",
};

function applyFont(fontKey) {
    document.body.classList.remove("font-tajawal", "font-cairo", "font-alexandria");
    document.body.classList.add(fontMap[fontKey] || "font-tajawal");
    fontOptions.forEach((btn) => {
        const isActive = btn.dataset.font === fontKey;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-checked", isActive ? "true" : "false");
        if (isActive) {
            btn.classList.add("border-primary", "bg-primary/5");
        } else {
            btn.classList.remove("border-primary", "bg-primary/5");
        }
    });
    localStorage.setItem("font", fontKey);
}

fontOptions.forEach((btn) => {
    btn.addEventListener("click", () => applyFont(btn.dataset.font));
});

// Load saved font
applyFont(localStorage.getItem("font") || "tajawal");

// ---- THEME COLOR SWITCHER ----
const themeColors = [
    { name: "بنفسجي", primary: "#6366f1", secondary: "#8b5cf6", accent: "#ec4899" },
    { name: "أزرق", primary: "#3b82f6", secondary: "#06b6d4", accent: "#6366f1" },
    { name: "أخضر", primary: "#10b981", secondary: "#14b8a6", accent: "#6366f1" },
    { name: "وردي", primary: "#ec4899", secondary: "#f43f5e", accent: "#8b5cf6" },
    { name: "برتقالي", primary: "#f97316", secondary: "#eab308", accent: "#ef4444" },
    { name: "سماوي", primary: "#06b6d4", secondary: "#3b82f6", accent: "#8b5cf6" },
    { name: "أحمر", primary: "#ef4444", secondary: "#f97316", accent: "#ec4899" },
    { name: "رمادي", primary: "#64748b", secondary: "#475569", accent: "#94a3b8" },
];

const colorsGrid = document.getElementById("theme-colors-grid");

function applyColor(colorObj) {
    const root = document.documentElement;
    root.style.setProperty("--color-primary", colorObj.primary);
    root.style.setProperty("--color-secondary", colorObj.secondary);
    root.style.setProperty("--color-accent", colorObj.accent);
    localStorage.setItem("themeColor", JSON.stringify(colorObj));

    // Update active state on buttons
    document.querySelectorAll(".color-swatch").forEach((swatch) => {
        swatch.classList.remove("ring-2", "ring-offset-2", "ring-slate-400", "scale-110");
    });
    const activeSwatch = document.querySelector(
        `.color-swatch[data-color="${colorObj.name}"]`
    );
    activeSwatch?.classList.add("ring-2", "ring-offset-2", "ring-slate-400", "scale-110");
}

if (colorsGrid) {
    themeColors.forEach((color) => {
        const btn = document.createElement("button");
        btn.className =
            "color-swatch w-12 h-12 rounded-xl transition-all duration-200 hover:scale-110 cursor-pointer shadow-md";
        btn.style.background = `linear-gradient(135deg, ${color.primary}, ${color.secondary})`;
        btn.title = color.name;
        btn.dataset.color = color.name;
        btn.type = "button";
        btn.setAttribute("aria-label", `لون ${color.name}`);
        btn.addEventListener("click", () => applyColor(color));
        colorsGrid.appendChild(btn);
    });
}

// Load saved color
const savedColor = localStorage.getItem("themeColor");
if (savedColor) {
    try {
        applyColor(JSON.parse(savedColor));
    } catch (e) {
        applyColor(themeColors[0]);
    }
}

// Reset settings
resetSettingsBtn?.addEventListener("click", () => {
    localStorage.removeItem("themeColor");
    localStorage.removeItem("font");
    applyFont("tajawal");
    applyColor(themeColors[0]);

    // reset CSS vars
    document.documentElement.style.removeProperty("--color-primary");
    document.documentElement.style.removeProperty("--color-secondary");
    document.documentElement.style.removeProperty("--color-accent");
});

// ============================================================
// 7. CUSTOM SELECT DROPDOWNS
// ============================================================
const customSelects = document.querySelectorAll(".custom-select");

customSelects.forEach((select) => {
    const wrapper = select.closest(".custom-select-wrapper");
    const optionsBox = wrapper?.querySelector(".custom-options");
    const selectedText = select.querySelector(".selected-text");
    const chevron = select.querySelector(".fa-chevron-down");

    function toggleDropdown(open) {
        optionsBox?.classList.toggle("hidden", !open);
        chevron?.classList.toggle("rotate-180", open);
        select.setAttribute("aria-expanded", open ? "true" : "false");
    }

    select.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = !optionsBox?.classList.contains("hidden");
        // Close all other selects first
        closeAllSelects();
        toggleDropdown(!isOpen);
    });

    select.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            select.click();
        }
        if (e.key === "Escape") toggleDropdown(false);
    });

    wrapper?.querySelectorAll(".custom-option").forEach((option) => {
        option.addEventListener("click", (e) => {
            e.stopPropagation();
            if (selectedText) {
                selectedText.textContent = option.dataset.value;
                selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
                selectedText.classList.add("text-slate-800", "dark:text-white");
            }
            toggleDropdown(false);
        });
    });
});

function closeAllSelects() {
    document.querySelectorAll(".custom-options").forEach((opt) => {
        opt.classList.add("hidden");
    });
    document.querySelectorAll(".custom-select .fa-chevron-down").forEach((ch) => {
        ch.classList.remove("rotate-180");
    });
    document.querySelectorAll(".custom-select").forEach((sel) => {
        sel.setAttribute("aria-expanded", "false");
    });
}

document.addEventListener("click", closeAllSelects);

// ============================================================
// 8. CONTACT FORM SUBMISSION
// ============================================================
const contactForm = document.querySelector("form[aria-label='نموذج التواصل']");

contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("full-name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const details = document.getElementById("project-details")?.value.trim();

    if (!name || !email || !details) {
        showNotification("❌ من فضلك اكمل جميع الحقول المطلوبة", "error");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showNotification("❌ البريد الإلكتروني غير صحيح", "error");
        return;
    }

    const submitBtn = contactForm.querySelector("button[type='submit']");
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin me-2"></i> جاري الإرسال...`;
    submitBtn.disabled = true;

    setTimeout(() => {
        showNotification("✅ تم إرسال رسالتك بنجاح! سأتواصل معك قريباً", "success");
        contactForm.reset();
        // Reset custom selects text
        document.querySelectorAll(".selected-text").forEach((el) => {
            const placeholder = el.closest(".custom-select-wrapper")
                ?.previousElementSibling?.textContent?.trim();
            if (placeholder?.includes("نوع")) el.textContent = "اختر نوع المشروع";
            if (placeholder?.includes("ميزانية")) el.textContent = "اختر الميزانية";
            el.classList.add("text-slate-500", "dark:text-slate-400");
            el.classList.remove("text-slate-800", "dark:text-white");
        });
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1500);
});

function showNotification(message, type = "success") {
    const existing = document.getElementById("portfolio-notification");
    existing?.remove();

    const notif = document.createElement("div");
    notif.id = "portfolio-notification";
    notif.className = `fixed bottom-6 right-6 z-[200] px-6 py-4 rounded-2xl shadow-2xl text-white font-bold text-lg transition-all duration-500 translate-y-4 opacity-0 max-w-sm ${type === "success"
            ? "bg-gradient-to-r from-emerald-500 to-teal-500"
            : "bg-gradient-to-r from-red-500 to-rose-500"
        }`;
    notif.textContent = message;
    document.body.appendChild(notif);

    requestAnimationFrame(() => {
        notif.classList.remove("translate-y-4", "opacity-0");
        notif.classList.add("translate-y-0", "opacity-100");
    });

    setTimeout(() => {
        notif.classList.add("translate-y-4", "opacity-0");
        setTimeout(() => notif.remove(), 500);
    }, 4000);
}

// ============================================================
// 9. SCROLL ANIMATIONS (Intersection Observer)
// ============================================================
const animatedEls = document.querySelectorAll(
    "section, .portfolio-item, .timeline-card-left, .timeline-card-right, .testimonial-card"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate-in");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1 }
);

// Add initial hidden state via JS only (to avoid FOUC)
animatedEls.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
});

// When observed and intersecting, apply animate-in via class
document.head.insertAdjacentHTML(
    "beforeend",
    `<style>
    .animate-in {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  </style>`
);

// ============================================================
// 10. ACTIVE NAV LINK ON SCROLL
// ============================================================
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((sec) => {
        const top = sec.offsetTop - 100;
        if (window.scrollY >= top) current = sec.getAttribute("id");
    });

    navLinks.forEach((link) => {
        link.classList.remove("text-primary");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("text-primary");
        }
    });
});