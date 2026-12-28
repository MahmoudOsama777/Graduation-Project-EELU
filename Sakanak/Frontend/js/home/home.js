document.addEventListener("DOMContentLoaded", () => {
  const BELL_SVG = `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 2a6 6 0 0 0-6 6v3.59l-1.71 1.7A1 1 0 0 0 5 15h14a1 1 0 0 0 .71-1.71L18 11.59V8a6 6 0 0 0-6-6Zm0 20a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Z"/>
    </svg>`;

  const USER_SVG = `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.42 0-8 2.24-8 5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1c0-2.76-3.58-5-8-5Z"/>
    </svg>`;

  // Update the placeholder "#" links below once Landlord & Admin pages are ready
  const ROLE_CONFIG = {
    guest: {
      nav: [
        { label: "Home", href: "index.html", active: true },
        { label: "Explore", href: "Sakanak/Frontend/pages/dashbord/explore.html" },
        { label: "About Us", href: "Sakanak/Frontend/pages/about/about.html" },
      ],
      rightType: "authLinks",
      aiBadge: "Example recommendation: ✨",
      aiTitle: "See what the AI housing assistant can do",
      aiDesc:
        "Students can ask about recorded listings and FAQs, or get ranked suggestions based on saved preferences.",
      aiButton: "Sign in",
      aiPlaceholder: "Sign in as a student to ask about housing or FAQs.",
      aiInteractive: false,
      showBookButton: false,
      showBookingSteps: true,
      useAuthResidents: false,
      detailsHref: "Sakanak/Frontend/pages/house-details/general-details.html",
      footerNav: [
        { label: "Home", href: "index.html" },
        { label: "Rooms & Rates", href: "#rooms" },
        { label: "Facilities", href: "#facilities" },
        { label: "Apply Now", href: "Sakanak/Frontend/pages/register/register.html" },
      ],
      footerInfo: [
        { label: "About Us", href: "Sakanak/Frontend/pages/about/about.html" },
        { label: "Housing Rules", href: "#rules" },
        { label: "FAQs", href: "#faq" },
        { label: "Privacy Policy", href: "#privacy" },
      ],
    },
    student: {
      nav: [
        { label: "Home", href: "index.html?role=student", active: true },
        {
          label: "Booking",
          href: "Sakanak/Frontend/pages/booking-student/booking-student.html",
        },
        { label: "Explore", href: "Sakanak/Frontend/pages/dashbord/explore.html" },
        { label: "About Us", href: "Sakanak/Frontend/pages/about/about.html" },
      ],
      rightType: "bellAndUser",
      profileHref: "Sakanak/Frontend/pages/profiles/profile-student.html",
      aiBadge: "AI recommendation: ✨",
      aiTitle: "Ask naturally. Get instant, detailed recommendations!",
      aiDesc:
        "Our AI analyzes your needs, budget, and preferred distance to recommend the best housing and explain why it fits.",
      aiButton: "Ask AI",
      aiPlaceholder: "Ask about housing or amenities...",
      aiInteractive: true,
      showBookButton: true,
      showBookingSteps: false,
      useAuthResidents: true,
      detailsHref: "Sakanak/Frontend/pages/house-details/student-details.html",
      footerNav: [
        { label: "Home", href: "index.html?role=student" },
        {
          label: "Booking",
          href: "Sakanak/Frontend/pages/booking-student/booking-student.html",
        },
        {
          label: "My bookings",
          href: "Sakanak/Frontend/pages/booking-student/booking-student.html",
        },
        { label: "Explore", href: "Sakanak/Frontend/pages/dashbord/explore.html" },
      ],
      footerInfo: [
        { label: "About Us", href: "Sakanak/Frontend/pages/about/about.html" },
        { label: "Housing Rules", href: "#rules" },
        { label: "FAQs", href: "#faq" },
        { label: "Privacy Policy", href: "#privacy" },
      ],
    },
    landlord: {
      nav: [
        { label: "Dashboard", href: "index.html?role=landlord", active: true },
        { label: "My listings", href: "#my-listings" },
        { label: "Booking requests", href: "#booking-requests" },
        { label: "Explore", href: "Sakanak/Frontend/pages/dashbord/explore.html" },
      ],
      rightType: "bellAndUser",
      profileHref: "#landlord-profile",
      aiBadge: "AI recommendation: ✨",
      aiTitle: "Ask naturally. Get instant, detailed recommendations!",
      aiDesc:
        "Our AI analyzes your needs, budget, and preferred distance to recommend the best housing and explain why it fits.",
      aiButton: "Ask AI",
      aiPlaceholder: "Ask about housing or amenities...",
      aiInteractive: true,
      showBookButton: false,
      showBookingSteps: false,
      useAuthResidents: true,
      detailsHref: "Sakanak/Frontend/pages/house-details/general-details.html",
      footerNav: [
        { label: "Dashboard", href: "index.html?role=landlord" },
        { label: "My listings", href: "#my-listings" },
        { label: "Booking requests", href: "#booking-requests" },
        { label: "Add property", href: "#add-property" },
      ],
      footerInfo: [
        { label: "About Us", href: "Sakanak/Frontend/pages/about/about.html" },
        { label: "Housing Rules", href: "#rules" },
        { label: "FAQs", href: "#faq" },
        { label: "Privacy Policy", href: "#privacy" },
      ],
    },
    admin: {
      nav: [
        { label: "Home", href: "index.html?role=admin", active: true },
        { label: "Overview", href: "#admin-overview" },
        { label: "Reports", href: "#admin-reports" },
        { label: "Verification", href: "#admin-verification" },
      ],
      rightType: "userOnly",
      profileHref: "#admin-profile",
      aiBadge: "AI recommendation: ✨",
      aiTitle: "Ask naturally. Get instant, detailed recommendations!",
      aiDesc:
        "Our AI analyzes your needs, budget, and preferred distance to recommend the best housing and explain why it fits.",
      aiButton: "Ask AI",
      aiPlaceholder: "Ask about housing or amenities...",
      aiInteractive: true,
      showBookButton: false,
      showBookingSteps: false,
      useAuthResidents: true,
      detailsHref: "Sakanak/Frontend/pages/house-details/general-details.html",
      footerNav: [
        { label: "Home", href: "index.html?role=admin" },
        { label: "Overview", href: "#admin-overview" },
        { label: "Reports", href: "#admin-reports" },
        { label: "Verification", href: "#admin-verification" },
      ],
      footerInfo: [
        { label: "About Us", href: "Sakanak/Frontend/pages/about/about.html" },
        { label: "Support", href: "#support" },
        { label: "Terms of use", href: "#terms" },
        { label: "Privacy Policy", href: "#privacy" },
      ],
    },
  };

  function resolveRole() {
    // 1. URL query param (?role=student | landlord | admin | guest) for previewing
    const params = new URLSearchParams(window.location.search);
    const urlRole = params.get("role")?.toLowerCase();
    if (urlRole && Object.prototype.hasOwnProperty.call(ROLE_CONFIG, urlRole)) {
      return urlRole;
    }

    // 2. Saved session role (TODO: match the exact key your Backend/Login writes)
    try {
      const savedRole = localStorage.getItem("sakanakRole")?.toLowerCase();
      if (savedRole && Object.prototype.hasOwnProperty.call(ROLE_CONFIG, savedRole)) {
        return savedRole;
      }
    } catch {
      // Ignore storage errors in restricted environments
    }

    // 3. Default to guest (Home_Main)
    return "guest";
  }

  function renderLinkList(listEl, items) {
    if (!listEl) return;
    listEl.textContent = "";
    items.forEach((item) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      if (item.active) a.classList.add("is-active");
      li.appendChild(a);
      listEl.appendChild(li);
    });
  }

  function renderNavRight(navRightEl, config) {
    if (!navRightEl) return;
    navRightEl.textContent = "";

    if (config.rightType === "authLinks") {
      const loginLink = document.createElement("a");
      loginLink.href = "Sakanak/Frontend/pages/login/login.html";
      loginLink.className = "nav-text-link";
      loginLink.textContent = "Log in";

      const registerLink = document.createElement("a");
      registerLink.href = "Sakanak/Frontend/pages/register/register.html";
      registerLink.className = "nav-text-link";
      registerLink.textContent = "Create account";

      navRightEl.append(loginLink, registerLink);
      return;
    }

    if (config.rightType === "bellAndUser") {
      const bell = document.createElement("a");
      bell.href = "Sakanak/Frontend/pages/notification/notification.html";
      bell.className = "nav-icon-btn";
      bell.setAttribute("aria-label", "Notifications");
      bell.innerHTML = BELL_SVG;
      navRightEl.appendChild(bell);
    }

    const user = document.createElement("a");
    user.href = config.profileHref || "#";
    user.className = "nav-icon-btn";
    user.setAttribute("aria-label", "Profile");
    user.innerHTML = USER_SVG;
    navRightEl.appendChild(user);
  }

  function applyRole(role) {
    const config = ROLE_CONFIG[role] || ROLE_CONFIG.guest;
    document.body.dataset.role = role;

    renderLinkList(document.getElementById("navLinks"), config.nav);
    renderNavRight(document.getElementById("navRight"), config);

    // AI assistant section
    const aiBadge = document.getElementById("aiBadge");
    const aiTitle = document.getElementById("aiTitle");
    const aiDesc = document.getElementById("aiDesc");
    const aiActionBtn = document.getElementById("aiActionBtn");
    const aiPromptInput = document.getElementById("aiPromptInput");

    if (aiBadge) aiBadge.textContent = config.aiBadge;
    if (aiTitle) aiTitle.textContent = config.aiTitle;
    if (aiDesc) aiDesc.textContent = config.aiDesc;
    if (aiActionBtn) aiActionBtn.textContent = config.aiButton;
    if (aiPromptInput) {
      aiPromptInput.placeholder = config.aiPlaceholder;
      aiPromptInput.readOnly = !config.aiInteractive;
    }

    // Property cards
    document.querySelectorAll(".book-btn").forEach((btn) => {
      btn.hidden = !config.showBookButton;
    });

    document.querySelectorAll(".price-row").forEach((row) => {
      row.classList.toggle("has-action", config.showBookButton);
    });

    document.querySelectorAll(".details-link").forEach((link) => {
      link.href = config.detailsHref;
    });

    document.querySelectorAll(".residents").forEach((el) => {
      const text = config.useAuthResidents
        ? el.dataset.residentsAuth
        : el.dataset.residentsGuest;
      if (text) el.textContent = `♟ ${text}`;
    });

    // Booking steps (only for guest)
    const bookingSteps = document.getElementById("bookingStepsSection");
    if (bookingSteps) {
      bookingSteps.hidden = !config.showBookingSteps;
    }

    // Footer links
    renderLinkList(document.getElementById("footerNavList"), config.footerNav);
    renderLinkList(document.getElementById("footerInfoList"), config.footerInfo);

    return config;
  }

  const currentRole = resolveRole();
  const activeConfig = applyRole(currentRole);

  // --- AI Prompt Interaction ---
  const aiPromptForm = document.getElementById("aiPromptForm");
  const aiPromptInput = document.getElementById("aiPromptInput");
  const aiMessageText = document.getElementById("aiMessageText");
  const aiSuggestions = document.getElementById("aiSuggestions");

  function buildDemoReply(prompt) {
    const q = prompt.toLowerCase();
    if (q.includes("women") || q.includes("female") || q.includes("nasr") || q.includes("ain shams")) {
      return "Try “Quiet, equipped women’s housing near Ain Shams Medicine” (4,500 EGP/month, 200 Mbps Wi-Fi, 1.5 km from campus, 1 single spot available).";
    }
    if (q.includes("cairo") || q.includes("engineering") || q.includes("3,500") || q.includes("3500") || q.includes("wi-fi") || q.includes("wifi")) {
      return "Best match: “Premium apartment near the faculty complex” in Dokki — 3,200 EGP/month, 0.8 km from Cairo University, lift access, 100 Mbps Wi-Fi, and 2 spots left.";
    }
    return `Based on “${prompt}”, “Premium apartment near the faculty complex” (3,200 EGP/month, 0.8 km) and “Women’s housing near Ain Shams Medicine” (4,500 EGP/month, 1.5 km) are currently available.`;
  }

  aiPromptForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!activeConfig.aiInteractive) {
      window.location.href = "Sakanak/Frontend/pages/login/login.html";
      return;
    }

    const query = aiPromptInput?.value.trim() || "";
    if (!query) {
      aiPromptInput?.focus();
      return;
    }

    // TODO: replace with real Backend AI endpoint call
    if (aiMessageText) {
      aiMessageText.textContent = buildDemoReply(query);
    }
    if (aiPromptInput) aiPromptInput.value = "";
  });

  aiSuggestions?.addEventListener("click", (event) => {
    const btn = event.target.closest(".suggestion");
    if (!btn) return;
    if (!activeConfig.aiInteractive) {
      window.location.href = "Sakanak/Frontend/pages/login/login.html";
      return;
    }

    const prompt = btn.dataset.prompt || "";
    if (aiPromptInput) aiPromptInput.value = prompt;
    if (aiMessageText && prompt) {
      aiMessageText.textContent = buildDemoReply(prompt);
    }
  });

  // --- Dynamic Sorting ---
  const homeSort = document.getElementById("homeSort");
  const homeProperties = document.getElementById("homeProperties");

  homeSort?.addEventListener("change", () => {
    if (!homeProperties) return;
    const mode = homeSort.value;
    const cards = Array.from(homeProperties.querySelectorAll(".property-card"));

    cards.sort((a, b) => {
      const availA = a.dataset.available === "true" ? 0 : 1;
      const availB = b.dataset.available === "true" ? 0 : 1;
      if (availA !== availB) return availA - availB;

      const priceA = Number(a.dataset.price) || 0;
      const priceB = Number(b.dataset.price) || 0;
      const ratingA = Number(a.dataset.rating) || 0;
      const ratingB = Number(b.dataset.rating) || 0;

      if (mode === "high") return priceB - priceA;
      if (mode === "rating") return ratingB - ratingA;
      return priceA - priceB;
    });

    cards.forEach((card) => homeProperties.appendChild(card));
  });
});