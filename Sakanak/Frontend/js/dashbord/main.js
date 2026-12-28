document.addEventListener("DOMContentLoaded", () => {
  // Shared mobile navigation for Home and Explore.
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const opened = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(opened));
      navToggle.setAttribute(
        "aria-label",
        opened ? "Close navigation" : "Open navigation"
      );
      navToggle.textContent = opened ? "×" : "☰";
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.textContent = "☰";
      });
    });
  }

  // Current year in footer.
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // Home page: sort featured cards.
  const homeSort = document.getElementById("homeSort");
  const homeProperties = document.getElementById("homeProperties");
  if (homeSort && homeProperties) {
    homeSort.addEventListener("change", () => {
      const cards = [...homeProperties.querySelectorAll(".home-property")];
      const mode = homeSort.value;
      cards.sort((a, b) => {
        if (mode === "high") {
          return Number(b.dataset.price) - Number(a.dataset.price);
        }
        if (mode === "rating") {
          return Number(b.dataset.rating) - Number(a.dataset.rating);
        }
        return Number(a.dataset.price) - Number(b.dataset.price);
      });
      cards.forEach((card) => homeProperties.appendChild(card));
    });
  }

  // Explore page: search, filters, and sorting.
  const exploreGrid = document.getElementById("exploreProperties");
  if (exploreGrid) {
    const searchForm = document.getElementById("exploreSearchForm");
    const searchInput = document.getElementById("searchInput");
    const budget = document.getElementById("budgetRange");
    const distance = document.getElementById("distanceFilter");
    const speed = document.getElementById("speedFilter");
    const capacity = document.getElementById("capacityFilter");
    const places = document.getElementById("placesFilter");
    const rooms = document.getElementById("roomsFilter");
    const applyBtn = document.getElementById("applyFilters");
    const resetBtn = document.getElementById("resetFilters");
    const sortSelect = document.getElementById("sortProperties");
    const sortChips = [...document.querySelectorAll(".sort-chip")];
    const countEl = document.getElementById("resultsCount");
    const noResults = document.getElementById("noResults");

    const capacityRank = {
      single: 1,
      double: 2,
      triple: 3,
    };

    const defaultOrder = [...exploreGrid.querySelectorAll(".explore-card")];

    const syncSortChips = (mode) => {
      sortChips.forEach((chip) => {
        chip.classList.toggle("is-active", chip.dataset.sort === mode);
      });
    };

    const getCardSearchText = (card) =>
      `${card.dataset.search || ""} ${card.textContent || ""}`.toLowerCase();

    const applyFilters = () => {
      const query = (searchInput?.value || "").trim().toLowerCase();
      const maxBudget = Number(budget?.value || 10000);
      const maxDistance = distance?.value ? Number(distance.value) : Infinity;
      const minSpeed = Number(speed?.value || 0);
      const selectedCapacity = capacity?.value || "";
      const minPlaces = places?.value ? Number(places.value) : 0;
      const minRooms = rooms?.value ? Number(rooms.value) : 0;

      const cards = [...exploreGrid.querySelectorAll(".explore-card")];
      let visibleCount = 0;

      cards.forEach((card) => {
        const matchesQuery = !query || getCardSearchText(card).includes(query);
        const matchesBudget = Number(card.dataset.price || 0) <= maxBudget;
        const matchesDistance =
          Number(card.dataset.distance || 0) <= maxDistance;
        const matchesSpeed = Number(card.dataset.speed || 0) >= minSpeed;
        const matchesCapacity =
          !selectedCapacity || card.dataset.capacity === selectedCapacity;
        const matchesPlaces = Number(card.dataset.places || 0) >= minPlaces;
        const matchesRooms = Number(card.dataset.rooms || 0) >= minRooms;

        const visible =
          matchesQuery &&
          matchesBudget &&
          matchesDistance &&
          matchesSpeed &&
          matchesCapacity &&
          matchesPlaces &&
          matchesRooms;

        card.hidden = !visible;
        if (visible) visibleCount++;
      });

      if (countEl) {
        countEl.textContent = `${visibleCount} ${
          visibleCount === 1 ? "property" : "properties"
        } found`;
      }
      if (noResults) {
        noResults.hidden = visibleCount !== 0;
      }
    };

    const applySort = (mode) => {
      const cards = [...exploreGrid.querySelectorAll(".explore-card")];
      cards.sort((a, b) => {
        switch (mode) {
          case "high":
            return Number(b.dataset.price || 0) - Number(a.dataset.price || 0);
          case "distance":
            return (
              Number(a.dataset.distance || 0) - Number(b.dataset.distance || 0)
            );
          case "speed":
            return Number(b.dataset.speed || 0) - Number(a.dataset.speed || 0);
          case "capacity":
            return (
              (capacityRank[a.dataset.capacity] || 99) -
              (capacityRank[b.dataset.capacity] || 99)
            );
          case "places":
            return (
              Number(b.dataset.places || 0) - Number(a.dataset.places || 0)
            );
          case "rooms":
            return Number(b.dataset.rooms || 0) - Number(a.dataset.rooms || 0);
          case "low":
          default:
            return Number(a.dataset.price || 0) - Number(b.dataset.price || 0);
        }
      });

      cards.forEach((card) => exploreGrid.appendChild(card));
      syncSortChips(mode);
    };

    // Search form submit + clearing input
    searchForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      applyFilters();
    });

    searchInput?.addEventListener("search", applyFilters);
    searchInput?.addEventListener("input", () => {
      if (!searchInput.value.trim()) {
        applyFilters();
      }
    });

    // Apply button & dropdown listeners
    applyBtn?.addEventListener("click", applyFilters);
    [budget, distance, speed, capacity, places, rooms].forEach((selectEl) => {
      selectEl?.addEventListener("change", applyFilters);
    });

    // Sort dropdown & bottom Sort options buttons
    sortSelect?.addEventListener("change", () => {
      applySort(sortSelect.value);
    });

    sortChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const mode = chip.dataset.sort;
        if (!mode) return;
        if (sortSelect) sortSelect.value = mode;
        applySort(mode);
      });
    });

    // Reset all filters, search, and restore initial card order
    resetBtn?.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (budget) budget.value = "10000";
      if (distance) distance.value = "";
      if (speed) speed.value = "0";
      if (capacity) capacity.value = "";
      if (places) places.value = "";
      if (rooms) rooms.value = "";
      if (sortSelect) sortSelect.value = "low";

      defaultOrder.forEach((card) => exploreGrid.appendChild(card));
      syncSortChips("low");
      applyFilters();
    });

    // Read optional query parameters passed from Home page search
    const params = new URLSearchParams(window.location.search);
    if (params.has("q") && searchInput) {
      searchInput.value = params.get("q") || "";
    }
    if (params.has("budget") && budget) {
      const requestedBudget = params.get("budget") || "10000";
      if ([...budget.options].some((opt) => opt.value === requestedBudget)) {
        budget.value = requestedBudget;
      }
    }
    if (params.has("distance") && distance) {
      const requestedDistance = params.get("distance") || "";
      if (
        [...distance.options].some((opt) => opt.value === requestedDistance)
      ) {
        distance.value = requestedDistance;
      }
    }
    if (params.has("capacity") && capacity) {
      const requestedCapacity = params.get("capacity") || "";
      if (
        [...capacity.options].some((opt) => opt.value === requestedCapacity)
      ) {
        capacity.value = requestedCapacity;
      }
    }
    if (params.has("speed") && speed) {
      const requestedSpeed = params.get("speed") || "0";
      if ([...speed.options].some((opt) => opt.value === requestedSpeed)) {
        speed.value = requestedSpeed;
      }
    }

    syncSortChips(sortSelect?.value || "low");
    applyFilters();
  }
});