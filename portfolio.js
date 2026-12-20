const EMAIL = "rajkushwahapvt@gmail.com";

/* =========================
   1. MOBILE NAVIGATION
========================= */
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("show");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        menuBtn.textContent = isOpen ? "✕" : "☰";
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.textContent = "☰";
        });
    });
}

/* =========================
   2. TYPEWRITER ROLE CYCLE
========================= */
const roles = [
    "Full-Stack MERN Engineer",
    "AI & ML Application Builder",
    "700+ LeetCode Problem Solver",
    "JWT & API Security Focused"
];
const typedEl = document.getElementById("typedRole");
let roleIdx = 0;
let charIdx = roles[0].length;
let deleting = true;

function tickTypewriter() {
    if (!typedEl) return;
    const current = roles[roleIdx];

    if (deleting) {
        charIdx--;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            setTimeout(tickTypewriter, 350);
            return;
        }
        setTimeout(tickTypewriter, 35);
    } else {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
            deleting = true;
            setTimeout(tickTypewriter, 1900);
            return;
        }
        setTimeout(tickTypewriter, 60);
    }
}

setTimeout(tickTypewriter, 1800);

/* =========================
   3. SCROLL PROGRESS & SPY
========================= */
const scrollProgress = document.getElementById("scrollProgress");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    if (scrollTopBtn) {
        scrollTopBtn.classList.toggle("hidden", window.scrollY < 450);
    }

    let activeId = "";
    sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 160) {
            activeId = sec.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* =========================
   4. SCROLL REVEAL
========================= */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add("visible"));
}

/* =========================
   5. INTERACTIVE SKILL FILTER
========================= */
const filterButtons = document.querySelectorAll(".filter-pill");
const skillBoxes = document.querySelectorAll(".skill-box");

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        skillBoxes.forEach((box) => {
            const match = filter === "all" || box.dataset.category === filter;
            box.classList.toggle("hidden-card", !match);
        });
    });
});

/* =========================
   6. PROJECT ARCHITECTURE MODAL
========================= */
const PROJECT_DETAILS = {
    "ai-study": {
        category: "MERN + GOOGLE GEMINI ARCHITECTURE",
        title: "AI Study Assistant — System Breakdown",
        summary:
            "Designed as a secure, multi-page full-stack MERN platform replacing static JSON notes with live Google Gemini AI generation and MongoDB Atlas persistence.",
        points: [
            "Frontend: React 19 + React Router v6 multi-page workspaces with feature blocks, split-view AI tools, tabbed deep lessons, customizable 1–25 MCQ quizzes, and DOMPurify XSS sanitization.",
            "Authentication: bcryptjs password hashing (cost 12), 15-minute HS256 JWT access tokens, rotating 7-day SHA-256 refresh tokens with reuse detection, and 5-attempt lockout.",
            "API Defense: Helmet CSP, strict CORS allowlist, 3-tier rate limiting (auth, AI per-user, general API), recursive NoSQL operator stripping, and IDOR-scoped deletes.",
            "AI Resilience: Exponential backoff retries, primary-to-fallback model switching, state-machine JSON repair for malformed LLM outputs, and 24-hour MongoDB TTL caching."
        ],
        tags: ["React 19", "Express 5", "MongoDB Atlas", "JWT + bcrypt", "Gemini API", "Render"],
        liveUrl: "https://ai-study-assistant-23tf.onrender.com",
        repoUrl: "https://github.com/rajkushwahapvt-design/ai_study_assistant"
    },
    "fake-account": {
        category: "MACHINE LEARNING PIPELINE",
        title: "Fake Account Detection",
        summary:
            "Data-driven classification project analyzing behavioral and metadata signals to flag suspicious or synthetic social media profiles.",
        points: [
            "Preprocessed and cleaned account feature datasets using Pandas and NumPy.",
            "Engineered behavioral ratios (follower/following balance, activity frequency, profile completeness).",
            "Evaluated supervised classification models to distinguish genuine vs fake accounts."
        ],
        tags: ["Python", "Pandas", "NumPy", "Machine Learning"],
        liveUrl: "https://rajkushwahapvt-design.github.io/Fake-Account-Detection/",
        repoUrl: "https://github.com/rajkushwahapvt-design/Fake-Account-Detection"
    },
    gym: {
        category: "FRONTEND WEB APPLICATION",
        title: "Gym Management System",
        summary:
            "Responsive web interface streamlining gym membership plans, member records, and trainer schedules.",
        points: [
            "Structured multi-section layout with responsive mobile/desktop support.",
            "Interactive DOM logic in Vanilla JavaScript for membership plans and member management.",
            "Deployed publicly via GitHub Pages for instant browser access."
        ],
        tags: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
        liveUrl: "https://rajkushwahapvt-design.github.io/Gym-management-system/",
        repoUrl: "https://github.com/rajkushwahapvt-design/Gym-management-system"
    },
    neetcode: {
        category: "ALGORITHMIC PROBLEM SOLVING",
        title: "NeetCode & DSA Submissions Vault",
        summary:
            "Curated Python DSA repository supporting 700+ LeetCode and 700+ GeeksforGeeks problems solved.",
        points: [
            "Organized by core patterns: Arrays, Two Pointers, Sliding Window, Trees, Graphs, and DP.",
            "Focuses on clean, interview-ready Python implementations with optimal time & space complexity."
        ],
        tags: ["Python", "DSA", "LeetCode 700+", "GFG 700+"],
        repoUrl: "https://github.com/rajkushwahapvt-design/neetcode-submissions"
    }
};

const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModalBtn");

function openProjectModal(key) {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;

    document.getElementById("modalCategory").textContent = data.category;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalSummary").textContent = data.summary;

    const pointsEl = document.getElementById("modalPoints");
    pointsEl.innerHTML = "";
    data.points.forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        pointsEl.appendChild(li);
    });

    const tagsEl = document.getElementById("modalTags");
    tagsEl.innerHTML = "";
    data.tags.forEach((t) => {
        const span = document.createElement("span");
        span.textContent = t;
        tagsEl.appendChild(span);
    });

    const linksEl = document.getElementById("modalLinks");
    linksEl.innerHTML = "";
    if (data.liveUrl) {
        const a = document.createElement("a");
        a.href = data.liveUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "btn btn-sm btn-gold";
        a.textContent = "Live Demo ↗";
        linksEl.appendChild(a);
    }
    if (data.repoUrl) {
        const a = document.createElement("a");
        a.href = data.repoUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "btn btn-sm btn-outline";
        a.textContent = "GitHub Repository ↗";
        linksEl.appendChild(a);
    }

    modal.classList.remove("hidden");
}

function closeModal() {
    if (modal) modal.classList.add("hidden");
}

document.querySelectorAll(".case-study-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.project));
});

if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
}
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
});

/* =========================
   7. TOAST, COPY EMAIL & FORM
========================= */
const toast = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 2400);
}

async function copyEmail() {
    try {
        await navigator.clipboard.writeText(EMAIL);
        showToast("Copied: " + EMAIL);
    } catch {
        showToast("Email: " + EMAIL);
    }
}

document.getElementById("copyEmailHero")?.addEventListener("click", copyEmail);
document.getElementById("copyEmailContact")?.addEventListener("click", copyEmail);

document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const senderEmail = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    if (!name || !senderEmail || !message) {
        showToast("Please fill in all fields.");
        return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${senderEmail})\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
    e.target.reset();
});
