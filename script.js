/* ===== Campus location catalog ===== */
(() => {
  "use strict";

  // Edit this file to match the real campus map.
  const definitions = [
    {
      group: "Academic Buildings",
      places: [
        { id: "academic-building-1", label: "Academic Building 1 (AB-1)", x: 8, y: 10 },
        { id: "academic-building-2", label: "Academic Building 2 (AB-2)", x: 22, y: 10 },
        { id: "academic-building-3", label: "Academic Building 3 (AB-3)", x: 36, y: 10 },
        { id: "academic-building-4", label: "Academic Building 4 (AB-4)", x: 50, y: 10 },
        { id: "knowledge-tower", label: "Knowledge Tower", x: 64, y: 10 },
        { id: "inspiration-building", label: "Inspiration Building", x: 78, y: 10 },
        { id: "knowledge-valley", label: "Knowledge Valley", x: 92, y: 10 }
      ]
    },
    {
      group: "Offices & Services",
      places: [
        { id: "safety-security-office", label: "Safety & Security Office", detail: "Knowledge Tower, Ground floor", x: 8, y: 22 },
        { id: "cc-control-room-lost-found-office", label: "CC Control Room - Lost & Found Office", detail: "Knowledge Tower, Ground floor", x: 22, y: 22 },
        { id: "career-development-centre", label: "Career Development Centre", detail: "Knowledge Tower, Level 1", x: 36, y: 22 },
        { id: "examination-office", label: "Examination Office", detail: "Inspiration Building, Level 2", x: 50, y: 22 },
        { id: "admission-building", label: "Admission Building", x: 64, y: 22 },
        { id: "counselling-office", label: "Counselling Office", x: 78, y: 22 },
        { id: "diu-medical-center", label: "DIU Medical Center", detail: "GYM Building, Level 1", x: 92, y: 22 },
        { id: "day-care-center", label: "Day Care Center", x: 8, y: 34 },
        { id: "daffodil-islamic-center", label: "Daffodil Islamic Center", x: 22, y: 34 },
        { id: "library", label: "Library", verified: false, x: 36, y: 34 } // verify exact name/location
      ]
    },
    {
      group: "Food",
      places: [
        { id: "food-court", label: "Food Court", x: 50, y: 34 },
        { id: "diu-cafe", label: "DIU Cafe", x: 64, y: 34 },
        { id: "green-garden-1", label: "Green Garden 1", x: 78, y: 34 },
        { id: "green-garden-2", label: "Green Garden 2", detail: "Engineering campus", x: 92, y: 34 },
        { id: "hall-dining", label: "Hall Dining", x: 8, y: 46 }
      ]
    },
    {
      group: "Residential Halls",
      places: [
        { id: "yunus-khan-scholar-garden-1", label: "Yunus Khan Scholar Garden-1", x: 22, y: 46 },
        { id: "yunus-khan-scholar-garden-2", label: "Yunus Khan Scholar Garden-2", x: 36, y: 46 },
        { id: "yunus-khan-scholar-garden-3", label: "Yunus Khan Scholar Garden-3", x: 50, y: 46 },
        { id: "rowshan-ara-scholar-garden-1", label: "Rowshan Ara Scholar Garden-1", x: 64, y: 46 },
        { id: "rowshan-ara-scholar-garden-2", label: "Rowshan Ara Scholar Garden-2", x: 78, y: 46 }
      ]
    },
    {
      group: "Outdoor & Recreation",
      places: [
        { id: "central-field", label: "Central Field", x: 92, y: 46 },
        { id: "gym-building", label: "GYM Building", x: 8, y: 58 },
        { id: "bonomaya-01", label: "Bonomaya 01", x: 22, y: 58 },
        { id: "bonomaya-02", label: "Bonomaya 02", x: 36, y: 58 },
        { id: "dsc-lake", label: "DSC Lake", x: 50, y: 58 },
        { id: "mosque", label: "Mosque", verified: false, x: 64, y: 58 } // verify exact name/location
      ]
    },
    {
      group: "Gates & Transport",
      places: [
        { id: "front-gate", label: "Front Gate", x: 78, y: 58 },
        { id: "gate-2", label: "Gate 2", x: 92, y: 58 },
        { id: "gate-3", label: "Gate 3", x: 8, y: 70 },
        { id: "transport-shed", label: "Transport Shed", x: 22, y: 70 }
      ]
    },
    {
      group: "Others",
      places: [
        { id: "corridor-lift-washroom", label: "Corridor / Lift / Washroom", x: 36, y: 70 },
        { id: "on-the-way-in-a-bus", label: "On the way / In a bus", x: 50, y: 70 },
        { id: "outside-campus", label: "Outside campus", x: 64, y: 70 },
        { id: "not-sure", label: "Not sure", x: 78, y: 70 }
      ]
    }
  ];

  const LOCATION_GROUPS = definitions.map((definition) => ({
    group: definition.group,
    places: definition.places.map((place) => ({ ...place, group: definition.group }))
  }));
  const allLocations = LOCATION_GROUPS.flatMap((group) => group.places);

  function getAllLocations() {
    return allLocations;
  }

  function getLocationById(id) {
    return allLocations.find((place) => place.id === id) || null;
  }

  function getLocationLabel(id) {
    const place = getLocationById(id);
    return place ? place.label : "";
  }

  function getGroups() {
    return LOCATION_GROUPS;
  }

  function formatLocation(place) {
    return place ? `${place.label}${place.detail ? ` (${place.detail})` : ""}` : "";
  }

  function findLocationByLegacyText(value) {
    const text = String(value || "").trim().toLowerCase();
    if (!text) return null;
    return allLocations.find((place) => {
      const label = place.label.toLowerCase();
      return text.includes(label) || label.includes(text);
    }) || null;
  }

  function formatItemLocation(item) {
    if (!item) return "";
    if (item.type === "Lost") {
      const labels = Array.isArray(item.lostLocationIds)
        ? item.lostLocationIds.map((id) => formatLocation(getLocationById(id))).filter(Boolean)
        : [];
      return `Lost at ${labels.length ? labels.join(", ") : (item.location || getLocationLabel("not-sure"))}`;
    }
    if (item.type === "Found") {
      const place = formatLocation(getLocationById(item.foundLocationId)) || item.location || getLocationLabel("not-sure");
      const keptAtPlace = allLocations.find((location) => location.label === item.keptAt);
      const keptAt = keptAtPlace ? formatLocation(keptAtPlace) : item.keptAt;
      return `Found at ${place}${keptAt ? ` · Kept at ${keptAt}` : ""}`;
    }
    return item.location || getLocationLabel("not-sure");
  }

  window.CampusLocations = {
    groups: LOCATION_GROUPS,
    getAllLocations,
    getLocationById,
    getLocationLabel,
    getGroups,
    findLocationByLegacyText,
    formatItemLocation
  };
})();

/* ===== Local storage and sample data ===== */
(() => {
  "use strict";

  const KEYS = {
    users: "campusFind.users",
    items: "campusFind.items",
    claims: "campusFind.claims",
    session: "campusFind.session"
  };

  const sampleItems = [
    { id: "sample-1", type: "Found", title: "Forest green water bottle", category: "Others", description: "Reusable bottle with a small mountain sticker on the side.", foundLocationId: "academic-building-1", keptAt: "With me", date: daysAgo(1), contact: "Campus Find desk", photo: "", icon: "🧴", ownerId: "sample-owner", status: "Approved", createdAt: daysAgo(1) },
    { id: "sample-2", type: "Lost", title: "Wireless earbuds in white case", category: "Electronics", description: "Small white charging case, possibly left near the cafe.", lostLocationIds: ["diu-cafe"], date: daysAgo(2), contact: "Campus Find desk", photo: "", icon: "🎧", ownerId: "sample-owner", status: "Approved", createdAt: daysAgo(2) },
    { id: "sample-3", type: "Found", title: "Set of two silver keys", category: "Keys", description: "Two keys on a simple blue fabric keyring.", foundLocationId: "library", keptAt: "Safety & Security Office", date: daysAgo(3), contact: "Campus Find desk", photo: "", icon: "🔑", ownerId: "sample-owner", status: "Approved", createdAt: daysAgo(3) },
    { id: "sample-4", type: "Lost", title: "Calculus textbook", category: "Books", description: "Hardcover calculus book with handwritten notes inside the front cover.", lostLocationIds: ["academic-building-3"], date: daysAgo(4), contact: "Campus Find desk", photo: "", icon: "📚", ownerId: "sample-owner", status: "Approved", createdAt: daysAgo(4) },
    { id: "sample-5", type: "Found", title: "Black card holder", category: "Wallet/Bag", description: "Slim black card holder. Owner can identify what is inside.", foundLocationId: "food-court", keptAt: "CC Control Room - Lost & Found Office", date: daysAgo(5), contact: "Campus Find desk", photo: "", icon: "👛", ownerId: "sample-owner", status: "Approved", createdAt: daysAgo(5) },
    { id: "sample-6", type: "Lost", title: "University ID card", category: "ID Card", description: "Student ID card lost near the campus entrance.", lostLocationIds: ["front-gate"], date: daysAgo(6), contact: "Campus Find desk", photo: "", icon: "🪪", ownerId: "sample-owner", status: "Approved", createdAt: daysAgo(6) },
    { id: "sample-7", type: "Found", title: "Blue sports jacket", category: "Clothing", description: "A blue jacket was left near the recreation building.", foundLocationId: "gym-building", keptAt: "With me", date: daysAgo(7), contact: "Campus Find desk", photo: "", icon: "🧥", ownerId: "sample-owner", status: "Approved", createdAt: daysAgo(7) },
    { id: "sample-8", type: "Lost", title: "Small canvas backpack", category: "Wallet/Bag", description: "A small canvas backpack with a green zipper pull.", lostLocationIds: ["yunus-khan-scholar-garden-1"], date: daysAgo(8), contact: "Campus Find desk", photo: "", icon: "🎒", ownerId: "sample-owner", status: "Approved", createdAt: daysAgo(8) }
  ];

  const keptAtOptions = ["With me", "CC Control Room - Lost & Found Office", "Safety & Security Office", "Other"];

  function daysAgo(days) {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toISOString().slice(0, 10);
  } 

  function read(key, fallback) {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw);
    } catch (error) {
      console.warn(`Campus Find: invalid stored data for "${key}" was reset.`, error);
      write(key, fallback);
      return fallback;
    }
  }

  // Copies browser data into MySQL (one-way: browser -> database).
  const removed = { items: new Set(), claims: new Set() };
  let syncTimer = null;

  function write(key, value) {
    const table = key === KEYS.items ? "items" : key === KEYS.claims ? "claims" : null;
    if (table) {
      const kept = new Set(value.map((row) => row.id));
      read(key, []).forEach((row) => { if (!kept.has(row.id)) removed[table].add(row.id); });
    }
    localStorage.setItem(key, JSON.stringify(value));
    if (key !== KEYS.session) scheduleSync();
  }

  function scheduleSync() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
      try {
        const response = await fetch("/api/sync", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            users: read(KEYS.users, []),
            items: read(KEYS.items, []),
            claims: read(KEYS.claims, []),
            removedItems: [...removed.items],
            removedClaims: [...removed.claims]
          })
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
      } catch (error) {
        console.error("Database sync failed:", error.message);
      }
    }, 200);
  }

  function migrateItemLocations(items) {
    let changed = false;
    const knownIds = new Set(window.CampusLocations.getAllLocations().map((place) => place.id));
    const notSureId = window.CampusLocations.getLocationById("not-sure").id;
    const validItems = items.filter((item) => item && typeof item === "object" && !Array.isArray(item)
      && typeof item.id === "string" && typeof item.type === "string" && typeof item.status === "string"
      && typeof item.title === "string" && typeof item.date === "string" && typeof item.createdAt === "string");
    if (validItems.length !== items.length) changed = true;
    const migrated = validItems.map((item) => {
      const legacyLocation = item.location || "";
      const match = window.CampusLocations.findLocationByLegacyText(legacyLocation);
      if (item.type === "Lost") {
        const validIds = Array.isArray(item.lostLocationIds)
          ? item.lostLocationIds.filter((id) => knownIds.has(id)).slice(0, 3)
          : [];
        const lostLocationIds = validIds.length ? validIds : [match ? match.id : notSureId];
        if (JSON.stringify(item.lostLocationIds) !== JSON.stringify(lostLocationIds)) changed = true;
        return { ...item, lostLocationIds };
      }
      if (item.type === "Found") {
        const foundLocationId = knownIds.has(item.foundLocationId)
          ? item.foundLocationId
          : match ? match.id : notSureId;
        const legacyText = String(legacyLocation).toLowerCase();
        const keptAt = keptAtOptions.includes(item.keptAt)
          ? item.keptAt
          : legacyText.includes("cc control room") ? keptAtOptions[1]
            : legacyText.includes("safety & security") ? keptAtOptions[2]
              : legacyText.includes("with me") ? keptAtOptions[0]
                : "Other";
        if (item.foundLocationId !== foundLocationId || item.keptAt !== keptAt) changed = true;
        return { ...item, foundLocationId, keptAt };
      }
      return item;
    });
    if (changed) write(KEYS.items, migrated);
  }

  function seed() {
    let users = read(KEYS.users, null);
    if (!Array.isArray(users)) write(KEYS.users, [{
      id: "campus-find-admin",
      name: "Admin",
      studentId: "ADMIN",
      email: "admin@uni.edu",
      password: "admin123",
      phone: "",
      role: "admin",
      createdAt: new Date().toISOString()
    }]);
    else {
      const validUsers = users.filter((user) => user && typeof user === "object" && !Array.isArray(user)
        && typeof user.email === "string" && typeof user.studentId === "string");
      let usersChanged = validUsers.length !== users.length;
      const admin = validUsers.find((user) => user.role === "admin" && user.email.toLowerCase() === "admin@uni.edu");
      if (!admin) {
        validUsers.unshift({
          id: "campus-find-admin",
          name: "Admin",
          studentId: "ADMIN",
          email: "admin@uni.edu",
          password: "admin123",
          phone: "",
          role: "admin",
          createdAt: new Date().toISOString()
        });
        usersChanged = true;
      }
      if (admin && admin.name !== "Admin") {
        admin.name = "Admin";
        usersChanged = true;
      }
      if (usersChanged) write(KEYS.users, validUsers);
    }

    const items = read(KEYS.items, null);
    if (!Array.isArray(items)) write(KEYS.items, sampleItems);
    else migrateItemLocations(items);

    const claims = read(KEYS.claims, null);
    if (!Array.isArray(claims)) write(KEYS.claims, []);
    else {
      const validClaims = claims.filter((claim) => claim && typeof claim === "object" && !Array.isArray(claim)
        && typeof claim.id === "string" && typeof claim.itemId === "string" && typeof claim.claimantId === "string"
        && typeof claim.status === "string" && typeof claim.createdAt === "string");
      if (validClaims.length !== claims.length) write(KEYS.claims, validClaims);
    }
  }

  function getUsers() { return read(KEYS.users, []); }
  function saveUsers(users) { write(KEYS.users, users); }
  function getItems() { return read(KEYS.items, []); }
  function saveItems(items) { write(KEYS.items, items); }
  function getClaims() { return read(KEYS.claims, []); }
  function saveClaims(claims) { write(KEYS.claims, claims); }
  function getSession() { return read(KEYS.session, null); }
  function saveSession(session) { write(KEYS.session, session); }
  function clearSession() { localStorage.removeItem(KEYS.session); }

  seed();
  scheduleSync();
  window.AppStore = { getUsers, saveUsers, getItems, saveItems, getClaims, saveClaims, getSession, saveSession, clearSession };
})();

/* ===== Authentication and hash router ===== */
(() => {
  "use strict";

  const store = window.AppStore;

  function makeId() {
    return window.crypto && typeof window.crypto.randomUUID === "function"
      ? window.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  function getCurrentUser() {
    const session = store.getSession();
    if (!session || !session.userId) return null;
    const user = store.getUsers().find((entry) => entry.id === session.userId);
    if (!user) {
      store.clearSession();
      return null;
    }
    return user;
  }

  function register(details) {
    const users = store.getUsers();
    const email = details.email.trim().toLowerCase();
    const studentId = details.studentId.trim().toLowerCase();
    if (users.some((user) => user.email.toLowerCase() === email)) throw new Error("An account with this email already exists.");
    if (users.some((user) => user.studentId.toLowerCase() === studentId)) throw new Error("This student ID is already registered.");
    if (details.password.length < 6) throw new Error("Password must be at least 6 characters.");
    const user = {
      id: makeId(),
      name: details.name.trim(),
      studentId: details.studentId.trim(),
      email,
      password: details.password,
      phone: details.phone.trim(),
      role: "student",
      createdAt: new Date().toISOString()
    };
    users.push(user);
    store.saveUsers(users);
    store.saveSession({ userId: user.id });
    return user;
  }

  function login(emailInput, password) {
    const email = emailInput.trim().toLowerCase();
    const user = store.getUsers().find((entry) => entry.email.toLowerCase() === email && entry.password === password);
    if (!user) throw new Error("Email or password is incorrect.");
    store.saveSession({ userId: user.id });
    return user;
  }

  function logout() {
    store.clearSession();
    if (window.AppUI && window.AppUI.renderNavigation) window.AppUI.renderNavigation();
    window.AppRouter.navigate("/home");
  }

  function destination(user) {
    const requested = window.AppRouter.getParams().get("next");
    if (requested && requested.startsWith("#/")) return requested.slice(1);
    if (requested && requested.startsWith("/") && !requested.startsWith("//")) {
      const [relative, query = ""] = requested.slice(1).split("?");
      const params = new URLSearchParams(query);
      if (relative === "index.html") return "/home";
      if (relative === "items.html") return `/items${query ? `?${query}` : ""}`;
      if (relative === "post-item.html") return `/post-item${query ? `?${query}` : ""}`;
      if (relative === "item-details.html") return `/item/${encodeURIComponent(params.get("id") || "")}`;
      if (relative === "login.html") return `/login${query ? `?${query}` : ""}`;
      if (relative === "my-dashboard.html") return "/dashboard";
      if (relative === "admin.html") return "/admin";
    }
    return user.role === "admin" ? "/admin" : "/dashboard";
  }

  function showFormError(targetId, message) {
    const target = document.getElementById(targetId);
    if (target) {
      target.textContent = message;
      target.hidden = false;
    }
  }

  function switchTab(tab) {
    const loginTab = document.getElementById("login-tab");
    const registerTab = document.getElementById("register-tab");
    const loginPanel = document.getElementById("login-panel");
    const registerPanel = document.getElementById("register-panel");
    if (!loginTab || !registerTab || !loginPanel || !registerPanel) return;
    const isLogin = tab === "login";
    loginTab.classList.toggle("active", isLogin);
    registerTab.classList.toggle("active", !isLogin);
    loginTab.setAttribute("aria-selected", String(isLogin));
    registerTab.setAttribute("aria-selected", String(!isLogin));
    loginPanel.hidden = !isLogin;
    registerPanel.hidden = isLogin;
  }

  function bindLoginForms() {
    const loginForm = document.getElementById("login-panel");
    const registerForm = document.getElementById("register-panel");
    if (!loginForm || !registerForm) return;
    document.getElementById("login-tab").addEventListener("click", () => switchTab("login"));
    document.getElementById("register-tab").addEventListener("click", () => switchTab("register"));

    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      document.getElementById("login-error").hidden = true;
      if (!loginForm.reportValidity()) return;
      try {
        const user = login(document.getElementById("login-email").value, document.getElementById("login-password").value);
        window.AppUI.renderNavigation();
        window.AppRouter.navigate(destination(user));
      } catch (error) {
        showFormError("login-error", error.message);
      }
    });

    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      document.getElementById("register-error").hidden = true;
      if (!registerForm.reportValidity()) return;
      try {
        const user = register({
          name: document.getElementById("register-name").value,
          studentId: document.getElementById("register-student-id").value,
          email: document.getElementById("register-email").value,
          phone: document.getElementById("register-phone").value,
          password: document.getElementById("register-password").value
        });
        window.AppUI.renderNavigation();
        window.AppRouter.navigate(destination(user));
      } catch (error) {
        showFormError("register-error", error.message);
      }
    });
  }

  function initializePage(pageName, checkOnly) {
    const user = getCurrentUser();
    if (pageName === "admin" && (!user || user.role !== "admin")) {
      window.AppRouter.navigate(`/login?next=${encodeURIComponent("/admin.html")}`, true);
      return false;
    }
    if ((pageName === "post-item" || pageName === "dashboard") && !user) {
      const destinationPath = pageName === "post-item" ? "post-item.html" : "my-dashboard.html";
      window.AppRouter.navigate(`/login?next=${encodeURIComponent(`/${destinationPath}`)}`, true);
      return false;
    }
    if (pageName === "login" && !checkOnly) {
      bindLoginForms();
      if (window.AppRouter.getParams().get("tab") === "register") switchTab("register");
    }
    return true;
  }

  window.AppAuth = { getCurrentUser, register, login, logout, makeId, initializePage };

  const pageIds = {
    home: "page-home",
    items: "page-items",
    "item-details": "page-item-details",
    "post-item": "page-post-item",
    login: "page-login",
    dashboard: "page-dashboard",
    admin: "page-admin",
    faq: "page-faq"
  };
  let pageTemplates;

  function parseRoute() {
    let hash = window.location.hash.slice(1);
    if (hash === "register") hash = "/login?tab=register";
    if (!hash || hash.charAt(0) !== "/") hash = "/home";
    const queryIndex = hash.indexOf("?");
    const path = queryIndex === -1 ? hash : hash.slice(0, queryIndex);
    const params = new URLSearchParams(queryIndex === -1 ? "" : hash.slice(queryIndex + 1));
    if (path.indexOf("/item/") === 0) {
      let id = path.slice("/item/".length);
      try { id = decodeURIComponent(id); } catch (error) { id = ""; }
      return { name: "item-details", path, id, params };
    }
    const nameByPath = {
      "/home": "home",
      "/items": "items",
      "/post-item": "post-item",
      "/login": "login",
      "/dashboard": "dashboard",
      "/admin": "admin",
      "/faq": "faq"
    };
    return { name: nameByPath[path] || "home", path, id: "", params };
  }

  function renderRoute() {
    const route = parseRoute();
    const pageId = pageIds[route.name];
    if (!pageId) return;
    if (!window.AppAuth.initializePage(route.name, true)) return;

    document.querySelectorAll(".page").forEach((page) => { page.hidden = true; });
    const currentPage = document.getElementById(pageId);
    if (!currentPage) return;
    if (!pageTemplates) {
      pageTemplates = new Map();
      document.querySelectorAll(".page").forEach((page) => pageTemplates.set(page.id, page.cloneNode(true)));
    }
    const freshPage = pageTemplates.get(pageId).cloneNode(true);
    currentPage.replaceWith(freshPage);
    freshPage.hidden = false;
    window.AppAuth.initializePage(route.name);

    switch (route.name) {
      case "home":
        window.AppItems.initializeHome();
        window.AppUI.renderCampusMap();
        break;
      case "items":
        window.AppItems.initializeBrowse();
        break;
      case "item-details":
        window.AppClaims.renderItemDetails();
        break;
      case "post-item":
        window.AppItems.initializePostForm();
        break;
      case "dashboard":
        window.AppItems.initializeDashboardPosts();
        window.AppItems.initializeDashboardTabs();
        window.AppClaims.renderDashboardClaims();
        break;
      case "admin":
        window.AppAdmin.render();
        break;
    }
    window.scrollTo(0, 0);
    if (window.AppUI && window.AppUI.renderNavigation) window.AppUI.renderNavigation();
  }

  window.AppRouter = {
    navigate(path, replace) {
      const target = path.charAt(0) === "/" ? path : `/${path}`;
      if (replace) {
        window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${target}`);
        renderRoute();
      } else {
        window.location.hash = target;
      }
    },
    getParams() { return parseRoute().params; },
    getCurrentRoute() { return parseRoute(); },
    refresh: renderRoute
  };

  window.addEventListener("hashchange", renderRoute);
  window.addEventListener("DOMContentLoaded", renderRoute, { once: true });
})();

/* ===== Shared navigation, footer, and campus map ===== */
(() => {
  "use strict";

  const PROJECT_CREDITS = {
    team: ["Shamim Ahmed", "Shaifuzzaman Ratul", "Sayed Asadur Rahman"],
    university: "Daffodil International University"
  };

  const FOOTER_CONFIG = {
    collectionPoint: {
      office: "Security Office",
      hours: "Sun–Thu, 9:00 AM – 4:00 PM"
    }
  };

  const DAILY_TIPS = [
    "Keep serial numbers for electronics in a private place.",
    "Save unique identifying details for claim verification.",
    "Meet at the Security Office when collecting a returned item.",
    "Never include passwords, ID numbers, or private documents in a post.",
    "Check nearby desks and your recent route when something goes missing.",
    "Hide names and identifying numbers in item photos.",
    "Ask claimants for details only the true owner would know.",
    "Use a contact method you can check and reply to."
  ];
  let navigationDocumentEventsBound = false;

  const escapeHTML = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function formatProjectTeam() {
    const names = PROJECT_CREDITS.team;
    if (names.length < 2) return names[0] || "";
    return `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`;
  }

  function showToast(message, type) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const toast = document.createElement("div");
    toast.className = `toast${type === "error" ? " error" : ""}`;
    toast.setAttribute("role", type === "error" ? "alert" : "status");
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3800);
  }

  function formatDate(value) {
    if (!value) return "Date not provided";
    const date = new Date(`${value.slice(0, 10)}T12:00:00`);
    return Number.isNaN(date.getTime()) ? escapeHTML(value) : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }

  function badgeClass(status) {
    return `badge-${String(status || "").toLowerCase().replace(/[^a-z]+/g, "-")}`;
  }

  function greetingForHour(hour) {
    if (hour >= 5 && hour <= 11) return "Good morning";
    if (hour >= 12 && hour <= 16) return "Good afternoon";
    if (hour >= 17 && hour <= 20) return "Good evening";
    return "Good night";
  }

  function renderUserGreeting(user) {
    const greeting = greetingForHour(new Date().getHours());
    if (user.role === "admin") return `<span class="nav-user">${greeting}, Admin <span class="nav-admin-badge">Admin</span></span>`;
    const firstName = String(user.name || "").trim().split(/\s+/)[0] || "Student";
    const displayName = firstName.length > 12 ? `${firstName.slice(0, 12)}…` : firstName;
    return `<span class="nav-user">${greeting}, ${escapeHTML(displayName)}</span>`;
  }

  function renderCompactGreeting(user) {
    if (user.role === "admin") return `<span class="nav-user">Admin</span>`;
    const firstName = String(user.name || "").trim().split(/\s+/)[0] || "Student";
    const displayName = firstName.length > 12 ? `${firstName.slice(0, 12)}…` : firstName;
    return `<span class="nav-user">${escapeHTML(displayName)}</span>`;
  }

  function renderNavigation() {
    const mount = document.getElementById("site-nav");
    if (!mount) return;
    const user = window.AppAuth.getCurrentUser();
    const hashRoute = window.location.hash.slice(1).split("?")[0] || "/home";
    const activePage = hashRoute === "/item" || hashRoute.startsWith("/item/") ? "items" : hashRoute.slice(1);
    const link = (href, label, page) => `<a href="#${href}"${activePage === page ? ' aria-current="page"' : ""}>${label}</a>`;
    const authLinks = user
      ? `${link(user.role === "admin" ? "/admin" : "/dashboard", user.role === "admin" ? "Admin panel" : "My dashboard", user.role === "admin" ? "admin" : "dashboard")}${renderUserGreeting(user)}<button class="button button-outline button-small" type="button" data-logout>Log out</button>`
      : `<span class="nav-user">Welcome, Guest</span>${link("/login", "Login", "login")}<a href="#/login?tab=register">Register</a>`;
    mount.innerHTML = `<header class="site-header"><nav class="nav-inner" aria-label="Main navigation">
      <a class="brand" href="#/home"><img src="images/logo.svg" alt="Campus Find logo" width="40" height="40"><span>Campus Find</span></a>
      <div class="nav-mobile-account">${user ? renderCompactGreeting(user) : '<span class="nav-user">Guest</span>'}${user ? '<button class="button button-outline button-small" type="button" data-logout>Log out</button>' : ""}</div>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Open navigation menu">☰</button>
      <div id="nav-links" class="nav-links">${link("/home", "Home", "home")}${link("/items", "Browse items", "items")}${user ? link("/post-item", "Post an item", "post-item") : ""}${authLinks}</div>
      </nav></header>`;
    mount.querySelectorAll("[data-logout]").forEach((button) => button.addEventListener("click", () => window.AppAuth.logout()));
    const toggle = mount.querySelector(".nav-toggle");
    const links = mount.querySelector(".nav-links");
    const closeMenu = () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
    };
    toggle.addEventListener("click", () => {
      const open = !links.classList.contains("open");
      links.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });
    links.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });
    if (!navigationDocumentEventsBound) {
      document.addEventListener("click", (event) => {
        if (mount.contains(event.target)) return;
        const currentLinks = mount.querySelector(".nav-links");
        const currentToggle = mount.querySelector(".nav-toggle");
        if (currentLinks && currentToggle) {
          currentLinks.classList.remove("open");
          currentToggle.setAttribute("aria-expanded", "false");
          currentToggle.setAttribute("aria-label", "Open navigation menu");
        }
      });
      document.addEventListener("keydown", (event) => {
        const currentLinks = mount.querySelector(".nav-links");
        const currentToggle = mount.querySelector(".nav-toggle");
        if (event.key === "Escape" && currentLinks && currentToggle && currentLinks.classList.contains("open")) {
          currentLinks.classList.remove("open");
          currentToggle.setAttribute("aria-expanded", "false");
          currentToggle.setAttribute("aria-label", "Open navigation menu");
          currentToggle.focus();
        }
      });
      navigationDocumentEventsBound = true;
    }
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;

    let returnedCount = 0;
    try {
      const items = window.AppStore.getItems();
      if (Array.isArray(items)) returnedCount = items.filter((item) => item && item.status === "Returned").length;
    } catch (error) {
      console.error("Campus Find: could not read returned item count.", error);
    }

    const tip = DAILY_TIPS[(new Date().getDate() - 1) % DAILY_TIPS.length];
    mount.innerHTML = `<footer class="site-footer">
      <div class="footer-main">
        <section class="footer-brand" aria-label="About Campus Find">
          <a class="brand footer-logo" href="#/home"><img src="images/logo.svg" alt="Campus Find logo" width="40" height="40"><span>Campus Find</span></a>
          <p>Good neighbors help good things find their way home. A little campus kindness goes a long way.</p>
          <span class="footer-community"><span aria-hidden="true">●</span> Made for our campus community</span>
        </section>
        <section class="footer-how" aria-labelledby="footer-how-title">
          <h2 id="footer-how-title">How it works</h2>
          <ol>
            <li><span>1</span>Post what you lost or found</li>
            <li><span>2</span>Admin verifies the post</li>
            <li><span>3</span>Claim it and collect it</li>
          </ol>
        </section>
        <section class="footer-collection" aria-labelledby="footer-collection-title">
          <h2 id="footer-collection-title">Collection point</h2>
          <p>Returned items are handed over at the <strong>${escapeHTML(FOOTER_CONFIG.collectionPoint.office)}</strong>.</p>
          <p class="footer-hours">${escapeHTML(FOOTER_CONFIG.collectionPoint.hours)}</p>
        </section>
        <nav class="footer-links" aria-label="Footer navigation">
          <h2>Explore</h2>
          <a href="#/items">Browse items</a>
          <a href="#/post-item">Post a lost or found item</a>
          <a href="#/dashboard">My dashboard</a>
          <a href="#/faq">Rules &amp; FAQ</a>
          <a href="mailto:admin@uni.edu">Contact admin</a>
        </nav>
        <section class="footer-message" aria-label="Found something">
          <span class="footer-heart" aria-hidden="true">♡</span>
          <p><strong>Found something?</strong><br>Be the reason someone’s day gets better.</p>
          <a class="footer-cta" href="#/post-item">Help it find its owner <span aria-hidden="true">→</span></a>
        </section>
      </div>
      <div class="footer-info">
        <p class="footer-returned-count" aria-live="polite"><strong>${returnedCount}</strong> items have found their way home</p>
        <p class="footer-tip"><strong>Tip of the day:</strong> ${escapeHTML(tip)}</p>
      </div>
      <div class="footer-bottom">
        <span>Campus Find <span aria-hidden="true">·</span> University Lost &amp; Found</span>
        <span class="footer-credit">Made by ${escapeHTML(formatProjectTeam())} · ${escapeHTML(PROJECT_CREDITS.university)}</span>
        <a href="#/login">Student sign in</a>
      </div>
      <button class="back-to-top" type="button" aria-label="Back to top" hidden>Back to top ↑</button>
    </footer>`;

    const backToTop = mount.querySelector(".back-to-top");
    const updateBackToTop = () => { backToTop.hidden = window.scrollY <= 300; };
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
  }

  function getApprovedItems() {
    try {
      const items = window.AppStore.getItems();
      return Array.isArray(items) ? items.filter((item) => item && item.status === "Approved") : [];
    } catch (error) {
      console.error("Campus Find: could not read map item counts.", error);
      return [];
    }
  }

  function getPlaceCounts(place, items) {
    const lost = items.filter((item) => item.type === "Lost" && Array.isArray(item.lostLocationIds) && item.lostLocationIds.includes(place.id)).length;
    const found = items.filter((item) => item.type === "Found" && item.foundLocationId === place.id).length;
    return { lost, found };
  }

  function timeAgo(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Time unavailable";
    const minutes = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hr ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
    const months = Math.floor(days / 30);
    return `${months} month${months === 1 ? "" : "s"} ago`;
  }

  function locationBadges(counts) {
    return `<span class="place-counts">
      ${counts.lost ? `<span class="place-count place-count-lost" aria-label="${counts.lost} lost">${counts.lost}</span>` : ""}
      ${counts.found ? `<span class="place-count place-count-found" aria-label="${counts.found} found">${counts.found}</span>` : ""}
    </span>`;
  }

  function placeButtonMarkup(place, counts, className, allCounts) {
    const labelCounts = allCounts || counts;
    const ariaLabel = `${place.label}: ${labelCounts.lost} lost, ${labelCounts.found} found`;
    const empty = !counts.lost && !counts.found;
    const state = counts.lost ? "pin-lost" : counts.found ? "pin-found" : "pin-empty";
    return `<button class="${className} ${state}${empty ? " has-no-items" : ""}" type="button" data-place-id="${escapeHTML(place.id)}"
      aria-label="${escapeHTML(ariaLabel)}" title="${escapeHTML(ariaLabel)}">
      <span class="place-pin-dot" aria-hidden="true"></span><span class="place-pin-label">${escapeHTML(place.label)}</span>${locationBadges(counts)}
    </button>`;
  }

  function renderCampusMap() {
    const mount = document.getElementById("campus-map");
    if (!mount) return;
    const groups = window.CampusLocations.getGroups();
    let activeType = "All";

    mount.innerHTML = `<div class="campus-map-header">
      <div><p class="eyebrow">Daffodil Smart City · Birulia, Savar</p><h2>Explore campus places</h2></div>
      <div class="campus-map-toggle" role="group" aria-label="Filter places by item type">
        <button type="button" class="active" data-map-type="All" aria-pressed="true">All</button>
        <button type="button" data-map-type="Lost" aria-pressed="false">Lost</button>
        <button type="button" data-map-type="Found" aria-pressed="false">Found</button>
      </div>
    </div>
    <div id="campus-image-map" class="campus-image-map" role="region" aria-label="Campus map with place pins" hidden>
      <div id="campus-image-pins" class="campus-image-pins"></div>
    </div>
    <div id="campus-location-groups" class="location-group-grid"></div>
    <section id="campus-location-panel" class="campus-location-panel" aria-live="polite" tabindex="-1" hidden></section>
    <div class="hero-note"><span class="hero-note-icon" aria-hidden="true">♡</span><span><strong>Small things matter.</strong><br>Let’s get them back.</span></div>`;

    const groupsRoot = mount.querySelector("#campus-location-groups");
    const panel = mount.querySelector("#campus-location-panel");
    const imageMap = mount.querySelector("#campus-image-map");
    const imagePins = mount.querySelector("#campus-image-pins");
    let selectedPlaceId = "";

    function renderGroups(items) {
      groupsRoot.innerHTML = groups.map((group) => {
        const places = group.places.map((place) => {
          const allCounts = getPlaceCounts(place, items);
          const counts = activeType === "All"
            ? allCounts
            : { lost: activeType === "Lost" ? allCounts.lost : 0, found: activeType === "Found" ? allCounts.found : 0 };
          return { place, counts, allCounts };
        });
        return `<section class="location-group">
          <h3>${escapeHTML(group.group)}</h3>
          <div class="location-group-places">${places.map(({ place, counts, allCounts }) =>
            placeButtonMarkup(place, counts, "campus-place-pin", allCounts)).join("")}</div>
        </section>`;
      }).join("");
    }

    function renderImagePins(items) {
      imagePins.innerHTML = groups.flatMap((group) => group.places).map((place) => {
        const allCounts = getPlaceCounts(place, items);
        const counts = activeType === "All"
          ? allCounts
          : { lost: activeType === "Lost" ? allCounts.lost : 0, found: activeType === "Found" ? allCounts.found : 0 };
        const ariaLabel = `${place.label}: ${allCounts.lost} lost, ${allCounts.found} found`;
        const state = counts.lost ? "pin-lost" : counts.found ? "pin-found" : "pin-empty";
        return `<button type="button" class="campus-image-pin ${state}"
          style="left:${place.x}%;top:${place.y}%" data-place-id="${escapeHTML(place.id)}"
          aria-label="${escapeHTML(ariaLabel)}" title="${escapeHTML(ariaLabel)}">
          <span class="place-pin-dot" aria-hidden="true"></span>${locationBadges(counts)}
        </button>`;
      }).join("");
    }

    function timeList(itemsAtPlace, typeLabel) {
      if (!itemsAtPlace.length) return `<p class="location-list-empty">No approved ${typeLabel.toLowerCase()} items here.</p>`;
      return `<ul>${itemsAtPlace.map((item) => `<li>
        <a href="#/item/${encodeURIComponent(item.id)}">${escapeHTML(item.title)}</a>
        <span>${escapeHTML(timeAgo(item.createdAt))}</span>
      </li>`).join("")}</ul>`;
    }

    function showPlacePanel(placeId) {
      const place = window.CampusLocations.getLocationById(placeId);
      if (!place) return;
      selectedPlaceId = placeId;
      const items = getApprovedItems();
      const lostItems = items.filter((item) => item.type === "Lost" && Array.isArray(item.lostLocationIds) && item.lostLocationIds.includes(placeId));
      const foundItems = items.filter((item) => item.type === "Found" && item.foundLocationId === placeId);
      const sections = activeType === "Lost"
        ? `<section><h4>Lost here</h4>${timeList(lostItems, "Lost")}</section>`
        : activeType === "Found"
          ? `<section><h4>Found here</h4>${timeList(foundItems, "Found")}</section>`
          : `<section><h4>Lost here</h4>${timeList(lostItems, "Lost")}</section>
             <section><h4>Found here</h4>${timeList(foundItems, "Found")}</section>`;
      panel.innerHTML = `<div class="location-panel-heading"><h3 tabindex="-1">${escapeHTML(place.label)}</h3>
        <a class="button button-outline button-small" href="#/items?location=${encodeURIComponent(place.id)}">View all</a>
        <button class="location-panel-close" type="button" data-close-location-panel aria-label="Close place details">×</button></div>
        <div class="location-panel-lists">${sections}</div>`;
      panel.hidden = false;
      panel.querySelector("h3").focus({ preventScroll: true });
    }

    mount.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-location-panel]")) {
        panel.hidden = true;
        const placeButton = Array.from(mount.querySelectorAll(`[data-place-id="${selectedPlaceId}"]`))
          .find((button) => button.getClientRects().length);
        selectedPlaceId = "";
        placeButton?.focus();
        return;
      }
      const target = event.target.closest("[data-place-id]");
      if (target && mount.contains(target)) showPlacePanel(target.dataset.placeId);
      const filter = event.target.closest("[data-map-type]");
      if (filter && mount.contains(filter)) {
        activeType = filter.dataset.mapType;
        mount.querySelectorAll("[data-map-type]").forEach((button) => {
          const selected = button.dataset.mapType === activeType;
          button.classList.toggle("active", selected);
          button.setAttribute("aria-pressed", String(selected));
        });
        const items = getApprovedItems();
        renderGroups(items);
        renderImagePins(items);
        if (selectedPlaceId) showPlacePanel(selectedPlaceId);
      }
    });

    const items = getApprovedItems();
    renderGroups(items);
    const background = new Image();
    background.addEventListener("load", () => {
      imageMap.style.backgroundImage = 'linear-gradient(rgba(242, 247, 235, .18), rgba(242, 247, 235, .18)), url("images/campus-map.png")';
      imageMap.hidden = false;
      mount.classList.add("has-campus-map-image");
      renderImagePins(getApprovedItems());
    });
    background.src = "images/campus-map.png";
  }

  window.AppUI = { escapeHTML, showToast, formatDate, badgeClass };
  renderNavigation();
  renderFooter();
  window.AppUI.renderNavigation = renderNavigation;
  window.AppUI.renderCampusMap = renderCampusMap;
})();

/* ===== Browse, post, and dashboard items ===== */
(() => {
  "use strict";

  const store = window.AppStore;
  const ui = window.AppUI;
  const locations = window.CampusLocations;
  const categories = ["Electronics", "ID Card", "Books", "Clothing", "Keys", "Wallet/Bag", "Others"];
  const icons = { Electronics: "🎧", "ID Card": "🪪", Books: "📚", Clothing: "🧥", Keys: "🔑", "Wallet/Bag": "🎒", Others: "📦" };
  const MAX_LOST_LOCATIONS = 3;

  function getPublicItems() {
    return store.getItems().filter((item) => item.status === "Approved");
  }

  function mediaMarkup(item) {
    const alt = ui.escapeHTML(item.title || "Item photo");
    if (item.photo) return `<div class="item-image"><img src="${ui.escapeHTML(item.photo)}" alt="${alt}"></div>`;
    return `<div class="item-image" role="img" aria-label="${alt}"><span class="emoji-image" aria-hidden="true">${ui.escapeHTML(item.icon || icons[item.category] || "📦")}</span></div>`;
  }

  function cardMarkup(item) {
    const locationText = locations.formatItemLocation(item);
    return `<article class="item-card"><a class="item-card-link" href="#/item/${encodeURIComponent(item.id)}">
      ${mediaMarkup(item)}<div class="item-card-content"><div class="item-card-top">
      <span class="badge ${ui.badgeClass(item.type)}">${ui.escapeHTML(item.type)}</span><span class="badge">${ui.escapeHTML(item.category)}</span></div>
      <h3>${ui.escapeHTML(item.title)}</h3><div class="item-card-meta"><span>${ui.escapeHTML(locationText)}</span><span>${ui.escapeHTML(ui.formatDate(item.date))}</span></div></div></a></article>`;
  }

  function renderItems(container, items) {
    if (!container) return;
    container.innerHTML = items.map(cardMarkup).join("");
  }

  function groupedOptionsMarkup() {
    return locations.getGroups().map((group) => `<optgroup label="${ui.escapeHTML(group.group)}">${group.places.map((place) =>
      `<option value="${ui.escapeHTML(place.id)}">${ui.escapeHTML(place.label)}</option>`).join("")}</optgroup>`).join("");
  }

  function populateLocationSelect(select) {
    if (!select) return;
    const firstOption = select.querySelector("option");
    const placeholder = firstOption && !firstOption.parentElement.matches("optgroup") ? firstOption.outerHTML : "";
    select.innerHTML = `${placeholder}${groupedOptionsMarkup()}`;
  }

  function initializeHome() {
    const recent = document.getElementById("recent-items");
    if (recent) renderItems(recent, getPublicItems().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3));
    const form = document.getElementById("quick-search-form");
    if (form) form.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = document.getElementById("quick-search-input").value.trim();
      window.AppRouter.navigate(`/items${query ? `?q=${encodeURIComponent(query)}` : ""}`);
    });
  }

  function initializeBrowse() {
    const container = document.getElementById("all-items");
    if (!container) return;
    const fields = {
      search: document.getElementById("item-search"),
      type: document.getElementById("filter-type"),
      category: document.getElementById("filter-category"),
      location: document.getElementById("filter-location"),
      from: document.getElementById("filter-from"),
      to: document.getElementById("filter-to"),
      sort: document.getElementById("filter-sort")
    };
    populateLocationSelect(fields.location);
    const params = window.AppRouter.getParams();
    fields.search.value = params.get("q") || "";
    const requestedLocation = locations.getLocationById((params.get("location") || "").trim());
    if (requestedLocation) fields.location.value = requestedLocation.id;
    const filterPanel = document.getElementById("item-filter-panel");
    const filterToggle = document.getElementById("filters-toggle");
    const initialFilterIsSet = Boolean(params.get("q") || requestedLocation);
    if (initialFilterIsSet) {
      filterPanel.classList.add("is-open");
      filterToggle.setAttribute("aria-expanded", "true");
    }
    filterToggle.addEventListener("click", () => {
      const open = filterPanel.classList.toggle("is-open");
      filterToggle.setAttribute("aria-expanded", String(open));
    });

    function update() {
      const query = fields.search.value.trim().toLowerCase();
      const location = fields.location.value.trim().toLowerCase();
      const from = fields.from.value;
      const to = fields.to.value;
      let items = getPublicItems().filter((item) => {
        const searchable = `${item.title} ${item.description} ${locations.formatItemLocation(item)}`.toLowerCase();
        const matchesLocation = !location || (item.type === "Lost"
          ? Array.isArray(item.lostLocationIds) && item.lostLocationIds.includes(location)
          : item.foundLocationId === location);
        return (!query || searchable.includes(query))
          && (!fields.type.value || item.type === fields.type.value)
          && (!fields.category.value || item.category === fields.category.value)
          && matchesLocation
          && (!from || item.date >= from)
          && (!to || item.date <= to);
      });
      items.sort((a, b) => {
        const delta = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        return fields.sort.value === "oldest" ? -delta : delta;
      });
      renderItems(container, items);
      document.getElementById("items-empty").hidden = items.length > 0;
      document.getElementById("results-count").textContent = `${items.length} ${items.length === 1 ? "item" : "items"} found`;
    }

    Object.values(fields).forEach((field) => field.addEventListener(field.tagName === "SELECT" || field.type === "date" ? "change" : "input", update));
    document.getElementById("clear-filters").addEventListener("click", () => {
      fields.search.value = "";
      fields.type.value = "";
      fields.category.value = "";
      fields.location.value = "";
      fields.from.value = "";
      fields.to.value = "";
      fields.sort.value = "newest";
      window.history.replaceState(null, "", `${window.location.pathname}#/items`);
      window.AppRouter.refresh();
      update();
    });
    update();
  }

  function initializePostForm() {
    const form = document.getElementById("post-item-form");
    if (!form) return;
    const user = window.AppAuth.getCurrentUser();
    if (!user) return;
    const errorBox = document.getElementById("post-error");
    const photoInput = document.getElementById("post-photo");
    const preview = document.getElementById("photo-preview");
    const typeSelect = document.getElementById("post-type");
    const lostFieldset = document.getElementById("lost-location-fields");
    const lostSelect = document.getElementById("post-lost-locations");
    const lostCounter = document.getElementById("lost-location-counter");
    const lostChips = document.getElementById("lost-location-chips");
    const lostFeedback = document.getElementById("lost-location-feedback");
    const foundFieldset = document.getElementById("found-location-fields");
    const foundSelect = document.getElementById("post-found-location");
    const keptAtSelect = document.getElementById("post-kept-at");
    const foundDetail = document.getElementById("found-location-detail");
    const keptAtDetail = document.getElementById("kept-at-detail");
    const editId = window.AppRouter.getParams().get("id");
    const currentItem = editId ? store.getItems().find((item) => item.id === editId) : null;
    let photoData = currentItem ? currentItem.photo || "" : "";
    populateLocationSelect(lostSelect);
    populateLocationSelect(foundSelect);
    if (editId && (!currentItem || currentItem.ownerId !== user.id || currentItem.status !== "Pending")) {
      errorBox.textContent = "This post cannot be edited.";
      errorBox.hidden = false;
      Array.from(form.elements).forEach((element) => { element.disabled = true; });
      return;
    }

    function selectedLostLocationIds() {
      return Array.from(lostSelect.selectedOptions, (option) => option.value);
    }

    function renderLostChips() {
      const selectedIds = selectedLostLocationIds();
      lostCounter.textContent = `${selectedIds.length}/${MAX_LOST_LOCATIONS}`;
      lostChips.innerHTML = selectedIds.map((id) => {
        const label = locations.getLocationLabel(id);
        return `<button class="location-chip" type="button" data-remove-location="${ui.escapeHTML(id)}" aria-label="Remove ${ui.escapeHTML(label)}">${ui.escapeHTML(label)} <span aria-hidden="true">×</span></button>`;
      }).join("");
      lostChips.querySelectorAll("[data-remove-location]").forEach((button) => button.addEventListener("click", () => {
        const option = Array.from(lostSelect.options).find((entry) => entry.value === button.dataset.removeLocation);
        if (option) option.selected = false;
        lastLostSelection = selectedLostLocationIds();
        lostFeedback.textContent = "";
        renderLostChips();
      }));
    }

    function updateTypeFields() {
      const isLost = typeSelect.value === "Lost";
      lostFieldset.hidden = !isLost;
      lostFieldset.disabled = !isLost;
      foundFieldset.hidden = !typeSelect.value || isLost;
      foundFieldset.disabled = !typeSelect.value || isLost;
    }

    function updatePlaceDetails() {
      const foundPlace = locations.getLocationById(foundSelect.value);
      foundDetail.textContent = foundPlace && foundPlace.detail ? `Location detail: ${foundPlace.detail}` : "";
      foundDetail.hidden = !foundPlace || !foundPlace.detail;

      const keptPlace = locations.getAllLocations().find((place) => place.label === keptAtSelect.value);
      keptAtDetail.textContent = keptPlace && keptPlace.detail ? `Location detail: ${keptPlace.detail}` : "";
      keptAtDetail.hidden = !keptPlace || !keptPlace.detail;
    }

    let lastLostSelection = [];
    lostSelect.addEventListener("change", () => {
      let selectedIds = selectedLostLocationIds();
      if (selectedIds.length > MAX_LOST_LOCATIONS) {
        const newlySelected = selectedIds.find((id) => !lastLostSelection.includes(id));
        const option = Array.from(lostSelect.options).find((entry) => entry.value === newlySelected);
        if (option) option.selected = false;
        lostFeedback.textContent = "You can choose up to 3 places.";
        selectedIds = selectedLostLocationIds();
      } else {
        lostFeedback.textContent = "";
      }
      lastLostSelection = selectedIds;
      renderLostChips();
    });
    foundSelect.addEventListener("change", updatePlaceDetails);
    keptAtSelect.addEventListener("change", updatePlaceDetails);

    if (currentItem) {
      document.getElementById("post-page-title").textContent = "Edit your post";
      typeSelect.value = currentItem.type;
      document.getElementById("post-category").value = currentItem.category;
      document.getElementById("post-title").value = currentItem.title;
      document.getElementById("post-description").value = currentItem.description;
      (currentItem.lostLocationIds || []).forEach((id) => {
        const option = Array.from(lostSelect.options).find((entry) => entry.value === id);
        if (option) option.selected = true;
      });
      foundSelect.value = currentItem.foundLocationId || "";
      keptAtSelect.value = currentItem.keptAt || "";
      document.getElementById("post-last-seen-time").value = currentItem.lastSeenTime || "";
      document.getElementById("post-date").value = currentItem.date;
      document.getElementById("post-contact").value = currentItem.contact;
      document.querySelector("#post-item-form button[type=submit]").textContent = "Save changes";
      if (photoData) {
        preview.src = photoData;
        preview.hidden = false;
      }
    }
    lastLostSelection = selectedLostLocationIds();
    typeSelect.addEventListener("change", updateTypeFields);
    updateTypeFields();
    renderLostChips();
    updatePlaceDetails();

    photoInput.addEventListener("change", () => {
      errorBox.hidden = true;
      const file = photoInput.files[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        photoInput.value = "";
        errorBox.textContent = "Please choose an image file.";
        errorBox.hidden = false;
        return;
      }
      if (file.size > 1024 * 1024) {
        photoInput.value = "";
        errorBox.textContent = "The selected image is larger than 1 MB.";
        errorBox.hidden = false;
        return;
      }
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        photoData = String(reader.result);
        preview.src = photoData;
        preview.hidden = false;
      });
      reader.addEventListener("error", () => {
        errorBox.textContent = "The image could not be read. Please try another file.";
        errorBox.hidden = false;
      });
      reader.readAsDataURL(file);
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      errorBox.hidden = true;
      if (!form.reportValidity()) return;
      const type = document.getElementById("post-type").value;
      const category = document.getElementById("post-category").value;
      const title = document.getElementById("post-title").value.trim();
      const description = document.getElementById("post-description").value.trim();
      const date = document.getElementById("post-date").value;
      const contact = document.getElementById("post-contact").value.trim();
      const lostLocationIds = selectedLostLocationIds();
      const foundLocationId = foundSelect.value;
      const keptAt = keptAtSelect.value;
      const today = new Date().toISOString().slice(0, 10);
      if (!["Lost", "Found"].includes(type) || !categories.includes(category) || !title || !description || !date || !contact
        || (type === "Lost" && (lostLocationIds.length < 1 || lostLocationIds.length > MAX_LOST_LOCATIONS || lostLocationIds.some((id) => !locations.getLocationById(id))))
        || (type === "Found" && (!locations.getLocationById(foundLocationId) || !["With me", "CC Control Room - Lost & Found Office", "Safety & Security Office", "Other"].includes(keptAt)))) {
        errorBox.textContent = "Please complete all required fields.";
        errorBox.hidden = false;
        return;
      }
      if (date > today) {
        errorBox.textContent = "Date lost/found cannot be in the future.";
        errorBox.hidden = false;
        return;
      }
      if (!/^[+()\d.\-\s]{7,30}$/.test(contact)) {
        errorBox.textContent = "Enter a valid contact phone number.";
        errorBox.hidden = false;
        return;
      }
      const items = store.getItems();
      const item = {
        ...(currentItem || {}),
        id: currentItem ? currentItem.id : window.AppAuth.makeId(),
        type, category, title, description, date, contact,
        photo: photoData,
        icon: icons[category] || "📦",
        ownerId: user.id,
        status: "Pending",
        createdAt: currentItem ? currentItem.createdAt : new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      delete item.location;
      if (type === "Lost") {
        item.lostLocationIds = lostLocationIds;
        item.lastSeenTime = document.getElementById("post-last-seen-time").value;
        delete item.foundLocationId;
        delete item.keptAt;
      } else {
        item.foundLocationId = foundLocationId;
        item.keptAt = keptAt;
        delete item.lostLocationIds;
        delete item.lastSeenTime;
      }
      if (currentItem) {
        const index = items.findIndex((entry) => entry.id === currentItem.id);
        items[index] = item;
      } else {
        items.unshift(item);
      }
      try {
        store.saveItems(items);
        window.AppUI.showToast(currentItem ? "Your post was updated and is pending review." : "Your item was submitted for review.", "success");
        window.AppRouter.navigate("/dashboard");
      } catch (error) {
        errorBox.textContent = "Could not save your post. Browser storage may be full.";
        errorBox.hidden = false;
      }
    });
  }

  function initializeDashboardPosts() {
    const panel = document.getElementById("dashboard-posts");
    if (!panel) return;
    const user = window.AppAuth.getCurrentUser();
    if (!user) return;
    function render() {
      const posts = store.getItems().filter((item) => item.ownerId === user.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      panel.innerHTML = posts.length ? `<div class="dashboard-list">${posts.map((item) => {
        const mayEdit = item.status === "Pending";
        return `<article class="dashboard-row"><div class="dashboard-row-main"><h3>${ui.escapeHTML(item.title)}</h3>
          <p>${ui.escapeHTML(item.type)} · ${ui.escapeHTML(item.category)} · ${ui.escapeHTML(locations.formatItemLocation(item))}</p>
          <p>Posted ${ui.escapeHTML(ui.formatDate(item.createdAt))}</p>
          ${item.rejectionReason ? `<p class="proof-box">Review note: ${ui.escapeHTML(item.rejectionReason)}</p>` : ""}
          </div><div class="row-actions"><span class="badge ${ui.badgeClass(item.status)}">${ui.escapeHTML(item.status)}</span>
          ${mayEdit ? `<a class="button button-outline button-small" href="#/post-item?id=${encodeURIComponent(item.id)}">Edit</a><button class="button button-danger button-small" type="button" data-delete-post="${ui.escapeHTML(item.id)}">Delete</button>` : ""}</div></article>`;
      }).join("")}</div>` : `<div class="empty-state"><h2>No posts yet</h2><p>Your submitted items will appear here.</p><a class="button button-primary" href="#/post-item">Post an item</a></div>`;
      panel.querySelectorAll("[data-delete-post]").forEach((button) => button.addEventListener("click", () => {
        if (!window.confirm("Delete this pending post?")) return;
        const updated = store.getItems().filter((item) => item.id !== button.dataset.deletePost || item.ownerId !== user.id);
        try {
          store.saveItems(updated);
          render();
          window.AppUI.showToast("Post deleted.", "success");
        } catch (error) {
          window.AppUI.showToast("Could not delete the post. Browser storage may be unavailable.", "error");
        }
      }));
    }
    render();
  }

  function initializeDashboardTabs() {
    const tabs = document.querySelectorAll(".dashboard-tab");
    if (!tabs.length) return;
    const panels = {
      posts: document.getElementById("dashboard-posts"),
      claims: document.getElementById("dashboard-claims"),
      received: document.getElementById("dashboard-received")
    };
    tabs.forEach((tab) => tab.addEventListener("click", () => {
      tabs.forEach((entry) => {
        const selected = entry === tab;
        entry.classList.toggle("active", selected);
        entry.setAttribute("aria-selected", String(selected));
      });
      Object.entries(panels).forEach(([name, panel]) => { panel.hidden = name !== tab.dataset.tab; });
      window.dispatchEvent(new CustomEvent("campusfind:dashboard-tab", { detail: { tab: tab.dataset.tab } }));
    }));
  }

  window.AppItems = {
    getPublicItems,
    cardMarkup,
    renderItems,
    initializeHome,
    initializeBrowse,
    initializePostForm,
    initializeDashboardPosts,
    initializeDashboardTabs
  };
})();

/* ===== Item details and claims ===== */
(() => {
  "use strict";

  const store = window.AppStore;
  const ui = window.AppUI;
  const locations = window.CampusLocations;

  function renderItemDetails() {
    const root = document.getElementById("item-detail-root");
    if (!root) return;
    const id = window.AppRouter.getCurrentRoute().id;
    if (!id) {
      root.innerHTML = `<div class="empty-state"><h2>Item not specified</h2><p>Choose an item from the browse page to see its details.</p></div>`;
      return;
    }
    const item = store.getItems().find((entry) => entry.id === id);
    if (!item || !["Approved", "Returned"].includes(item.status)) {
      root.innerHTML = `<div class="empty-state"><h2>Item not found</h2><p>This item may have been removed or is not publicly available.</p><a class="button button-primary" href="#/items">Browse items</a></div>`;
      return;
    }
    const user = window.AppAuth.getCurrentUser();
    const isOwner = user && item.ownerId === user.id;
    const isComplete = item.status === "Returned";
    const photoMarkup = item.photo
      ? `<div class="detail-image"><img src="${ui.escapeHTML(item.photo)}" alt="${ui.escapeHTML(item.title)}"></div>`
      : `<div class="detail-image" role="img" aria-label="${ui.escapeHTML(item.title)}">${ui.escapeHTML(item.icon || "📦")}</div>`;
    const claimArea = isComplete
      ? `<section class="claim-panel"><h2>Item returned</h2><p>This item has been marked as returned to its owner.</p></section>`
      : isOwner
        ? `<section class="claim-panel"><h2>Your post</h2><p>Claim requests for this item appear in your dashboard under “Claims received”.</p><a class="text-link" href="#/dashboard">Go to dashboard →</a></section>`
        : user
          ? `<section class="claim-panel"><h2>Is this yours?</h2><p>Share a detail only the owner would know. An administrator will verify the request.</p>
            <form id="claim-form" novalidate><div id="claim-error" class="form-error" role="alert" hidden></div>
              <div class="form-grid"><div class="field field-full"><label for="claim-proof">Proof / description *</label><textarea id="claim-proof" rows="3" maxlength="800" required placeholder="Describe a unique mark, contents, or another identifying detail."></textarea></div>
              <div class="field field-full"><label for="claim-contact">Contact number *</label><input id="claim-contact" type="tel" maxlength="30" required value="${ui.escapeHTML(user.phone || "")}" placeholder="A phone number for follow-up"></div></div>
              <div class="form-actions"><button class="button button-primary" type="submit">Submit claim request</button></div>
            </form></section>`
          : `<section class="claim-panel"><h2>Think this belongs to you?</h2><p>Sign in to submit a claim request with details that verify ownership.</p><a class="button button-primary" href="#/login?next=${encodeURIComponent(`#/item/${item.id}`)}">Sign in to claim</a></section>`;

    root.innerHTML = `<article class="detail-card">${photoMarkup}<div class="detail-content">
      <div class="item-card-top"><span class="badge ${ui.badgeClass(item.type)}">${ui.escapeHTML(item.type)}</span>
      <span class="badge ${ui.badgeClass(item.status)}">${ui.escapeHTML(item.status)}</span><span class="badge">${ui.escapeHTML(item.category)}</span></div>
      <h1>${ui.escapeHTML(item.title)}</h1><p class="detail-description">${ui.escapeHTML(item.description)}</p>
      <div class="detail-facts"><div class="detail-fact"><strong>Location</strong>${ui.escapeHTML(locations.formatItemLocation(item))}</div>
      <div class="detail-fact"><strong>Date lost / found</strong>${ui.escapeHTML(ui.formatDate(item.date))}</div>
      ${item.type === "Lost" && item.lastSeenTime ? `<div class="detail-fact"><strong>Last seen time</strong>${ui.escapeHTML(item.lastSeenTime)}</div>` : ""}
      <div class="detail-fact"><strong>Contact</strong>${ui.escapeHTML(item.contact)}</div>
      <div class="detail-fact"><strong>Posted</strong>${ui.escapeHTML(ui.formatDate(item.createdAt))}</div></div>${claimArea}</div></article>`;

    const form = document.getElementById("claim-form");
    if (form) form.addEventListener("submit", (event) => {
      event.preventDefault();
      const errorBox = document.getElementById("claim-error");
      errorBox.hidden = true;
      if (!form.reportValidity()) return;
      const proof = document.getElementById("claim-proof").value.trim();
      const contact = document.getElementById("claim-contact").value.trim();
      if (!proof || !/^[+()\d.\-\s]{7,30}$/.test(contact)) {
        errorBox.textContent = "Enter proof details and a valid contact number.";
        errorBox.hidden = false;
        return;
      }
      const claims = store.getClaims();
      if (claims.some((claim) => claim.itemId === item.id && claim.claimantId === user.id)) {
        errorBox.textContent = "You have already submitted a claim for this item.";
        errorBox.hidden = false;
        return;
      }
      claims.unshift({
        id: window.AppAuth.makeId(),
        itemId: item.id,
        claimantId: user.id,
        proof,
        contact,
        status: "Pending",
        createdAt: new Date().toISOString()
      });
      try {
        store.saveClaims(claims);
        window.AppUI.showToast("Claim request submitted for verification.", "success");
        renderItemDetails();
      } catch (error) {
        errorBox.textContent = "Could not save your claim. Browser storage may be full.";
        errorBox.hidden = false;
      }
    });
  }

  function renderMyClaims() {
    const panel = document.getElementById("dashboard-claims");
    if (!panel) return;
    const user = window.AppAuth.getCurrentUser();
    if (!user) return;
    const claims = store.getClaims().filter((claim) => claim.claimantId === user.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    panel.innerHTML = claims.length ? `<div class="dashboard-list">${claims.map((claim) => {
      const item = store.getItems().find((entry) => entry.id === claim.itemId);
      return `<article class="dashboard-row"><div class="dashboard-row-main"><h3>${ui.escapeHTML(item ? item.title : "Removed item")}</h3>
        <p>${ui.escapeHTML(item ? locations.formatItemLocation(item) : "This item is no longer available.")}</p>
        <p>Submitted ${ui.escapeHTML(ui.formatDate(claim.createdAt))}</p>${claim.rejectionReason ? `<p class="proof-box">Review note: ${ui.escapeHTML(claim.rejectionReason)}</p>` : ""}</div>
        <span class="badge ${ui.badgeClass(claim.status)}">${ui.escapeHTML(claim.status)}</span></article>`;
    }).join("")}</div>` : `<div class="empty-state"><h2>No claim requests</h2><p>When you request an item, its status will show here.</p><a class="button button-primary" href="#/items">Browse items</a></div>`;
  }

  function renderReceivedClaims() {
    const panel = document.getElementById("dashboard-received");
    if (!panel) return;
    const user = window.AppAuth.getCurrentUser();
    if (!user) return;
    const items = store.getItems().filter((item) => item.ownerId === user.id);
    const itemById = new Map(items.map((item) => [item.id, item]));
    const claims = store.getClaims().filter((claim) => itemById.has(claim.itemId)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    panel.innerHTML = claims.length ? `<div class="dashboard-list">${claims.map((claim) => {
      const item = itemById.get(claim.itemId);
      const claimant = store.getUsers().find((entry) => entry.id === claim.claimantId);
      return `<article class="dashboard-row"><div class="dashboard-row-main"><h3>${ui.escapeHTML(item.title)} · ${ui.escapeHTML(claimant ? claimant.name : "Former user")}</h3>
        <p>Claimant contact: ${ui.escapeHTML(claim.contact)}</p><p>Submitted ${ui.escapeHTML(ui.formatDate(claim.createdAt))}</p>
        <p class="proof-box"><strong>Claim proof:</strong> ${ui.escapeHTML(claim.proof)}</p>
        ${claim.rejectionReason ? `<p class="proof-box">Review note: ${ui.escapeHTML(claim.rejectionReason)}</p>` : ""}</div>
        <span class="badge ${ui.badgeClass(claim.status)}">${ui.escapeHTML(claim.status)}</span></article>`;
    }).join("")}</div>` : `<div class="empty-state"><h2>No claims received</h2><p>Requests from other users for your items will appear here.</p></div>`;
  }

  function renderDashboardClaims() {
    renderMyClaims();
    renderReceivedClaims();
  }

  window.addEventListener("campusfind:dashboard-tab", (event) => {
    if (event.detail.tab === "claims" || event.detail.tab === "received") renderDashboardClaims();
  });
  window.AppClaims = { renderItemDetails, renderDashboardClaims };
})();

/* ===== Admin moderation ===== */
(() => {
  "use strict";

  const store = window.AppStore;
  const ui = window.AppUI;
  const locations = window.CampusLocations;

  function table(headers, rows, emptyMessage) {
    if (!rows.length) return `<div class="admin-table-wrap"><p class="table-empty">${ui.escapeHTML(emptyMessage)}</p></div>`;
    return `<div class="admin-table-wrap"><table class="admin-table"><thead><tr>${headers.map((header) => `<th scope="col">${ui.escapeHTML(header)}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
  }

  function askReason(subject) {
    const reason = window.prompt(`Optional review note for ${subject}:`);
    return reason === null ? null : reason.trim();
  }

  function render() {
    const items = store.getItems();
    const claims = store.getClaims();
    const users = store.getUsers();
    document.getElementById("admin-stats").innerHTML = [
      ["Total posts", items.length], ["Pending posts", items.filter((item) => item.status === "Pending").length],
      ["Total claims", claims.length], ["Returned items", items.filter((item) => item.status === "Returned").length]
    ].map(([label, count]) => `<article class="stat-card"><strong>${count}</strong><span>${label}</span></article>`).join("");

    const pendingPosts = items.filter((item) => item.status === "Pending");
    document.getElementById("pending-posts").innerHTML = table(
      ["Item", "Posted by", "Location / date", "Actions"],
      pendingPosts.map((item) => {
        const owner = users.find((user) => user.id === item.ownerId);
        return `<tr><td><strong>${ui.escapeHTML(item.title)}</strong><br><span class="badge ${ui.badgeClass(item.type)}">${ui.escapeHTML(item.type)}</span> <span class="badge">${ui.escapeHTML(item.category)}</span><br>${ui.escapeHTML(item.description)}</td>
          <td>${ui.escapeHTML(owner ? owner.name : "Sample account")}<br>${ui.escapeHTML(owner ? owner.email : "")}</td>
          <td>${ui.escapeHTML(locations.formatItemLocation(item))}<br>${ui.escapeHTML(ui.formatDate(item.date))}</td>
          <td><div class="table-actions"><button class="button button-primary button-small" data-approve-post="${ui.escapeHTML(item.id)}">Approve</button>
          <button class="button button-danger button-small" data-reject-post="${ui.escapeHTML(item.id)}">Reject</button></div></td></tr>`;
      }),
      "No posts are waiting for review."
    );

    const pendingClaims = claims.filter((claim) => claim.status === "Pending");
    document.getElementById("pending-claims").innerHTML = table(
      ["Item", "Claimant", "Proof / contact", "Actions"],
      pendingClaims.map((claim) => {
        const item = items.find((entry) => entry.id === claim.itemId);
        const claimant = users.find((user) => user.id === claim.claimantId);
        return `<tr><td>${ui.escapeHTML(item ? item.title : "Removed item")}<br><span class="muted">${ui.escapeHTML(item ? locations.formatItemLocation(item) : "")}</span></td>
          <td>${ui.escapeHTML(claimant ? claimant.name : "Former user")}<br>${ui.escapeHTML(claimant ? claimant.email : "")}</td>
          <td>${ui.escapeHTML(claim.proof)}<br><strong>${ui.escapeHTML(claim.contact)}</strong></td>
          <td><div class="table-actions"><button class="button button-primary button-small" data-approve-claim="${ui.escapeHTML(claim.id)}">Approve</button>
          <button class="button button-danger button-small" data-reject-claim="${ui.escapeHTML(claim.id)}">Reject</button></div></td></tr>`;
      }),
      "No claim requests are waiting for review."
    );

    document.getElementById("admin-users").innerHTML = table(
      ["Name", "Email", "Student ID", "Phone", "Role"],
      users.map((user) => `<tr><td>${ui.escapeHTML(user.name)}</td><td>${ui.escapeHTML(user.email)}</td><td>${ui.escapeHTML(user.studentId)}</td><td>${ui.escapeHTML(user.phone || "—")}</td><td>${ui.escapeHTML(user.role)}</td></tr>`),
      "No users are registered."
    );

    document.getElementById("all-admin-posts").innerHTML = table(
      ["Item", "Owner", "Status", "Actions"],
      items.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((item) => {
        const owner = users.find((user) => user.id === item.ownerId);
        return `<tr><td>${ui.escapeHTML(item.title)}<br><span class="muted">${ui.escapeHTML(item.type)} · ${ui.escapeHTML(item.category)} · ${ui.escapeHTML(locations.formatItemLocation(item))}</span></td>
          <td>${ui.escapeHTML(owner ? owner.name : "Sample item")}</td><td><span class="badge ${ui.badgeClass(item.status)}">${ui.escapeHTML(item.status)}</span></td>
          <td><button class="button button-danger button-small" data-delete-any-post="${ui.escapeHTML(item.id)}">Delete post</button></td></tr>`;
      }),
      "There are no posts."
    );

    bindActions();
  }

  function bindActions() {
    document.querySelectorAll("[data-approve-post]").forEach((button) => button.addEventListener("click", () => {
      const items = store.getItems();
      const item = items.find((entry) => entry.id === button.dataset.approvePost && entry.status === "Pending");
      if (!item) return;
      item.status = "Approved";
      item.reviewedAt = new Date().toISOString();
      try {
        store.saveItems(items);
        ui.showToast("Post approved and now visible to students.", "success");
        render();
      } catch (error) {
        ui.showToast("Could not save this decision. Browser storage may be unavailable.", "error");
      }
    }));

    document.querySelectorAll("[data-reject-post]").forEach((button) => button.addEventListener("click", () => {
      const item = store.getItems().find((entry) => entry.id === button.dataset.rejectPost && entry.status === "Pending");
      if (!item) return;
      const reason = askReason(`“${item.title}”`);
      if (reason === null) return;
      if (!reason) {
        ui.showToast("A rejection reason is required.", "error");
        return;
      }
      const items = store.getItems();
      const target = items.find((entry) => entry.id === item.id);
      target.status = "Rejected";
      target.rejectionReason = reason;
      target.reviewedAt = new Date().toISOString();
      try {
        store.saveItems(items);
        ui.showToast("Post rejected.", "success");
        render();
      } catch (error) {
        ui.showToast("Could not save this decision. Browser storage may be unavailable.", "error");
      }
    }));

    document.querySelectorAll("[data-approve-claim]").forEach((button) => button.addEventListener("click", () => {
      const claims = store.getClaims();
      const claim = claims.find((entry) => entry.id === button.dataset.approveClaim && entry.status === "Pending");
      if (!claim) return;
      const items = store.getItems();
      const item = items.find((entry) => entry.id === claim.itemId && entry.status === "Approved");
      if (!item) {
        ui.showToast("This item is no longer available for a claim decision.", "error");
        render();
        return;
      }
      claim.status = "Approved";
      claim.reviewedAt = new Date().toISOString();
      item.status = "Returned";
      item.returnedAt = new Date().toISOString();
      claims.forEach((other) => {
        if (other.itemId === item.id && other.id !== claim.id && other.status === "Pending") {
          other.status = "Rejected";
          other.rejectionReason = "Another claim for this item was approved.";
          other.reviewedAt = new Date().toISOString();
        }
      });
      try {
        store.saveItems(items);
        store.saveClaims(claims);
        ui.showToast("Claim approved; the item is marked returned.", "success");
        render();
      } catch (error) {
        ui.showToast("Could not save the claim decision. Browser storage may be unavailable.", "error");
      }
    }));

    document.querySelectorAll("[data-reject-claim]").forEach((button) => button.addEventListener("click", () => {
      const claims = store.getClaims();
      const claim = claims.find((entry) => entry.id === button.dataset.rejectClaim && entry.status === "Pending");
      if (!claim) return;
      const reason = askReason("this claim");
      if (reason === null) return;
      claim.status = "Rejected";
      claim.rejectionReason = reason;
      claim.reviewedAt = new Date().toISOString();
      try {
        store.saveClaims(claims);
        ui.showToast("Claim rejected.", "success");
        render();
      } catch (error) {
        ui.showToast("Could not save this decision. Browser storage may be unavailable.", "error");
      }
    }));

    document.querySelectorAll("[data-delete-any-post]").forEach((button) => button.addEventListener("click", () => {
      const item = store.getItems().find((entry) => entry.id === button.dataset.deleteAnyPost);
      if (!item || !window.confirm(`Permanently delete “${item.title}” and its claim requests?`)) return;
      try {
        store.saveItems(store.getItems().filter((entry) => entry.id !== item.id));
        store.saveClaims(store.getClaims().filter((claim) => claim.itemId !== item.id));
        ui.showToast("Post and related claims deleted.", "success");
        render();
      } catch (error) {
        ui.showToast("Could not delete the post. Browser storage may be unavailable.", "error");
      }
    }));
  }

  window.AppAdmin = { render };
})();