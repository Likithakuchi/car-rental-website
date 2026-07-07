// Car Rental Application Logic

// 1. Car Database
const carsData = [
  {
    id: 1,
    name: "Model S",
    brand: "Tesla",
    category: "Electric",
    price: 150,
    rating: 4.9,
    fuel: "Electric",
    transmission: "Automatic",
    seats: 5,
    availability: true,
    image: "assets/electric_sedan.png",
    gallery: [
      "assets/electric_sedan.png",
      "assets/hero_car.png",
      "assets/sports_coupe.png"
    ],
    engine: "Dual Motor AC",
    mileage: "405 miles (EPA)",
    ac: true,
    gps: true,
    bluetooth: true,
    safety: ["Autopilot", "Lane Departure Warning", "Emergency Braking", "360 Degree Camera"]
  },
  {
    id: 2,
    name: "Range Rover Sport",
    brand: "Land Rover",
    category: "SUV",
    price: 200,
    rating: 4.8,
    fuel: "Diesel",
    transmission: "Automatic",
    seats: 7,
    availability: true,
    image: "assets/luxury_suv.png",
    gallery: [
      "assets/luxury_suv.png",
      "assets/hero_car.png",
      "assets/compact_hatchback.png"
    ],
    engine: "3.0L MHEV I6 Turbo",
    mileage: "24 mpg Avg",
    ac: true,
    gps: true,
    bluetooth: true,
    safety: ["Blind Spot Assist", "3D Surround Camera", "Adaptive Cruise Control", "Wade Sensing"]
  },
  {
    id: 3,
    name: "911 GT3",
    brand: "Porsche",
    category: "Sports",
    price: 350,
    rating: 5.0,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 2,
    availability: true,
    image: "assets/sports_coupe.png",
    gallery: [
      "assets/sports_coupe.png",
      "assets/hero_car.png",
      "assets/electric_sedan.png"
    ],
    engine: "4.0L Naturally Aspirated Boxer 6",
    mileage: "18 mpg Avg",
    ac: true,
    gps: true,
    bluetooth: true,
    safety: ["Porsche Stability Management", "Carbon Ceramic Brakes", "Rear-Axle Steering", "ParkAssist"]
  },
  {
    id: 4,
    name: "Mustang GT",
    brand: "Ford",
    category: "Sports",
    price: 180,
    rating: 4.7,
    fuel: "Petrol",
    transmission: "Manual",
    seats: 4,
    availability: true,
    image: "assets/hero_car.png",
    gallery: [
      "assets/hero_car.png",
      "assets/sports_coupe.png",
      "assets/compact_hatchback.png"
    ],
    engine: "5.0L Coyote V8",
    mileage: "21 mpg Avg",
    ac: true,
    gps: true,
    bluetooth: true,
    safety: ["Pre-Collision Assist", "Lane Keeping System", "Rear View Camera", "AdvanceTrac"]
  },
  {
    id: 5,
    name: "Cooper S",
    brand: "MINI",
    category: "Hatchback",
    price: 80,
    rating: 4.6,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 4,
    availability: true,
    image: "assets/compact_hatchback.png",
    gallery: [
      "assets/compact_hatchback.png",
      "assets/luxury_suv.png",
      "assets/electric_sedan.png"
    ],
    engine: "2.0L TwinPower Turbo 4-Cyl",
    mileage: "32 mpg Avg",
    ac: true,
    gps: true,
    bluetooth: true,
    safety: ["Dynamic Stability Control", "Forward Collision Warning", "Rear Park Distance Control"]
  },
  {
    id: 6,
    name: "i7 M70 Luxury",
    brand: "BMW",
    category: "Luxury",
    price: 300,
    rating: 4.9,
    fuel: "Electric",
    transmission: "Automatic",
    seats: 5,
    availability: false,
    image: "assets/electric_sedan.png",
    gallery: [
      "assets/electric_sedan.png",
      "assets/luxury_suv.png",
      "assets/sports_coupe.png"
    ],
    engine: "Dual Electric Motors",
    mileage: "295 miles (EPA)",
    ac: true,
    gps: true,
    bluetooth: true,
    safety: ["Driving Assistant Professional", "Highway Assistant", "Parking Assistant Professional", "Surround View"]
  },
  {
    id: 7,
    name: "RAV4 Hybrid",
    brand: "Toyota",
    category: "SUV",
    price: 95,
    rating: 4.7,
    fuel: "Electric",
    transmission: "Automatic",
    seats: 5,
    availability: true,
    image: "assets/luxury_suv.png",
    gallery: [
      "assets/luxury_suv.png",
      "assets/compact_hatchback.png",
      "assets/hero_car.png"
    ],
    engine: "2.5L 4-Cylinder Hybrid",
    mileage: "40 mpg Avg",
    ac: true,
    gps: true,
    bluetooth: true,
    safety: ["Toyota Safety Sense 2.5", "Lane Tracing Assist", "Road Sign Assist", "Pre-Collision System"]
  },
  {
    id: 8,
    name: "Bolt EV",
    brand: "Chevrolet",
    category: "Electric",
    price: 75,
    rating: 4.5,
    fuel: "Electric",
    transmission: "Automatic",
    seats: 5,
    availability: true,
    image: "assets/compact_hatchback.png",
    gallery: [
      "assets/compact_hatchback.png",
      "assets/electric_sedan.png",
      "assets/luxury_suv.png"
    ],
    engine: "Electric Drive Unit",
    mileage: "259 miles (EPA)",
    ac: true,
    gps: false,
    bluetooth: true,
    safety: ["Chevy Safety Assist", "Following Distance Indicator", "IntelliBeam Auto High Beams"]
  },
  {
    id: 9,
    name: "Cybertruck",
    brand: "Tesla",
    category: "Electric",
    price: 240,
    rating: 4.9,
    fuel: "Electric",
    transmission: "Automatic",
    seats: 6,
    availability: true,
    image: "assets/tesla_cybertruck.png",
    gallery: [
      "assets/tesla_cybertruck.png",
      "assets/electric_sedan.png",
      "assets/luxury_suv.png"
    ],
    engine: "Tri-Motor AWD (845 hp)",
    mileage: "340 miles (EPA)",
    ac: true,
    gps: true,
    bluetooth: true,
    safety: ["Armor Glass", "Tesla Autopilot", "360-Degree Cameras", "Adaptive Air Suspension"]
  },
  {
    id: 10,
    name: "Urus",
    brand: "Lamborghini",
    category: "SUV",
    price: 320,
    rating: 4.9,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 5,
    availability: true,
    image: "assets/lamborghini_urus.png",
    gallery: [
      "assets/lamborghini_urus.png",
      "assets/luxury_suv.png",
      "assets/sports_coupe.png"
    ],
    engine: "4.0L Twin-Turbo V8 (650 hp)",
    mileage: "14 mpg Avg",
    ac: true,
    gps: true,
    bluetooth: true,
    safety: ["Carbon Ceramic Brakes", "Active Roll Stabilization", "Highway Assistant", "Heads-Up Display"]
  },
  {
    id: 11,
    name: "SF90 Stradale",
    brand: "Ferrari",
    category: "Sports",
    price: 450,
    rating: 5.0,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 2,
    availability: true,
    image: "assets/ferrari_sf90.png",
    gallery: [
      "assets/ferrari_sf90.png",
      "assets/sports_coupe.png",
      "assets/hero_car.png"
    ],
    engine: "4.0L Twin-Turbo V8 Hybrid (986 hp)",
    mileage: "18 mpg Avg",
    ac: true,
    gps: true,
    bluetooth: true,
    safety: ["eSide Slip Control (eSSC)", "High-Performance ABS/EBD", "F1 Traction Control", "Carbon-Ceramic Brake System"]
  },
  {
    id: 12,
    name: "DMC-12",
    brand: "DeLorean",
    category: "Sports",
    price: 180,
    rating: 4.8,
    fuel: "Petrol",
    transmission: "Manual",
    seats: 2,
    availability: true,
    image: "assets/delorean_dmc12.png",
    gallery: [
      "assets/delorean_dmc12.png",
      "assets/hero_car.png",
      "assets/sports_coupe.png"
    ],
    engine: "2.85L V6 PRV (130 hp)",
    mileage: "19 mpg Avg",
    ac: true,
    gps: false,
    bluetooth: false,
    safety: ["Gullwing Doors", "Stainless Steel Chassis", "Classic Analog Dials", "Retro Interior"]
  }
];

// 2. Application State
const state = {
  favorites: new Set(),
  compareList: [],
  filters: {
    search: "",
    brand: "all",
    category: "all",
    fuel: "all",
    transmission: "all",
    price: 500,
    seats: "all",
    rating: 1,
    availability: "all"
  },
  bookingCar: null,
  activeTheme: "light",
  currentGalleryIndex: 0,
  activeGalleryList: []
};

// Offers codes and descriptions
const promoCodes = {
  "WEEKEND10": { discount: 0.10, type: "percent" },
  "FESTIVAL15": { discount: 0.15, type: "percent" },
  "STUDENT15": { discount: 0.15, type: "percent" },
  "CORP20": { discount: 0.20, type: "percent" },
  "LONGTERM25": { discount: 0.25, type: "percent" }
};

// 3. Initial Setup & Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  // Init Theme
  initTheme();
  
  // Load Favorites from Local Storage
  loadStateFromLocalStorage();
  
  // Render initial list
  renderCars();
  
  // Setup standard events
  setupNavbar();
  setupFilters();
  setupBookingForm();
  setupFAQ();
  setupBranches();
  setupContactForm();
  setupLightbox();
  setupScrollAnimations();
  
  // Hide preloader
  const preloader = document.getElementById("preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        preloader.classList.add("fade-out");
      }, 600);
    });
    // Fallback if load event fires late
    setTimeout(() => {
      preloader.classList.add("fade-out");
    }, 2000);
  }
});

// Toast Utility
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = '<i class="fa-solid fa-circle-check"></i>';
  if (type === "error") icon = '<i class="fa-solid fa-triangle-exclamation"></i>';
  if (type === "info") icon = '<i class="fa-solid fa-circle-info"></i>';
  
  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);
  
  // Self destruct
  setTimeout(() => {
    toast.style.animation = "toast-in 0.3s reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// 4. Local Storage Sync
function loadStateFromLocalStorage() {
  try {
    const savedFavs = localStorage.getItem("favorites");
    if (savedFavs) {
      const arr = JSON.parse(savedFavs);
      state.favorites = new Set(arr);
      updateFavoriteHeaderBadge();
    }
    
    const savedDraft = localStorage.getItem("bookingDraft");
    if (savedDraft) {
      const draft = JSON.parse(savedDraft);
      populateBookingDraft(draft);
    }
  } catch (e) {
    console.error("Error reading from local storage:", e);
  }
}

function saveStateToLocalStorage() {
  localStorage.setItem("favorites", JSON.stringify([...state.favorites]));
}

// 5. Theme Management
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  const storedTheme = localStorage.getItem("theme");
  
  if (storedTheme === "dark" || (!storedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.documentElement.classList.add("dark");
    state.activeTheme = "dark";
    if (toggleBtn) toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    document.documentElement.classList.remove("dark");
    state.activeTheme = "light";
    if (toggleBtn) toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
  
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (document.documentElement.classList.contains("dark")) {
        document.documentElement.classList.remove("dark");
        state.activeTheme = "light";
        localStorage.setItem("theme", "light");
        toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        showToast("Switched to Light Theme", "info");
      } else {
        document.documentElement.classList.add("dark");
        state.activeTheme = "dark";
        localStorage.setItem("theme", "dark");
        toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        showToast("Switched to Dark Theme", "info");
      }
    });
  }
}

// 6. Navbar Logic
function setupNavbar() {
  const navbar = document.querySelector(".navbar");
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const backToTop = document.getElementById("back-to-top");
  
  // Sticky nav on scroll & back-to-top
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    
    if (window.scrollY > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
    
    // Highlight Active nav-link based on scroll section
    let current = "";
    const sections = document.querySelectorAll("section");
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= (sectionTop - 150)) {
        current = section.getAttribute("id");
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
  
  // Back to top click
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  
  // Hamburger toggle
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
  }
  
  // Close menu on click of navLink
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (hamburger) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      }
    });
  });
}

// 7. Render Car Cards
function renderCars() {
  const container = document.getElementById("cars-container");
  if (!container) return;
  
  // Filter the list
  const filtered = carsData.filter(car => {
    // Text search
    const textMatch = car.name.toLowerCase().includes(state.filters.search.toLowerCase()) || 
                      car.brand.toLowerCase().includes(state.filters.search.toLowerCase());
    
    // Brand
    const brandMatch = state.filters.brand === "all" || car.brand.toLowerCase() === state.filters.brand.toLowerCase();
    
    // Category
    const categoryMatch = state.filters.category === "all" || car.category.toLowerCase() === state.filters.category.toLowerCase();
    
    // Fuel
    const fuelMatch = state.filters.fuel === "all" || car.fuel.toLowerCase() === state.filters.fuel.toLowerCase();
    
    // Transmission
    const transMatch = state.filters.transmission === "all" || car.transmission.toLowerCase() === state.filters.transmission.toLowerCase();
    
    // Price
    const priceMatch = car.price <= state.filters.price;
    
    // Seats
    let seatsMatch = true;
    if (state.filters.seats !== "all") {
      const seatsReq = parseInt(state.filters.seats);
      if (seatsReq === 5) seatsMatch = car.seats === 5;
      else if (seatsReq === 2) seatsMatch = car.seats === 2 || car.seats === 4; // sport
      else if (seatsReq === 7) seatsMatch = car.seats >= 7;
    }
    
    // Rating
    const ratingMatch = car.rating >= state.filters.rating;
    
    // Availability
    let availMatch = true;
    if (state.filters.availability === "available") availMatch = car.availability === true;
    else if (state.filters.availability === "unavailable") availMatch = car.availability === false;
    
    // Favorites only filter check (shortcut badge)
    let favMatch = true;
    if (state.filters.showFavoritesOnly) {
      favMatch = state.favorites.has(car.id);
    }
    
    return textMatch && brandMatch && categoryMatch && fuelMatch && transMatch && priceMatch && seatsMatch && ratingMatch && availMatch && favMatch;
  });
  
  // Clear container
  container.innerHTML = "";
  
  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
        <i class="fa-solid fa-car-rear" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.5;"></i>
        <h3>No Cars Found</h3>
        <p>Try adjusting your search filters to find available rentals.</p>
      </div>
    `;
    return;
  }
  
  // Draw cards
  filtered.forEach(car => {
    const isFavorite = state.favorites.has(car.id);
    const inCompare = state.compareList.some(c => c.id === car.id);
    
    const card = document.createElement("div");
    card.className = "car-card glass-card scroll-animate visible";
    
    card.innerHTML = `
      <div class="car-card-image-wrap">
        <span class="car-badge ${car.availability ? 'available' : 'unavailable'}">
          ${car.availability ? 'Available' : 'Rented Out'}
        </span>
        <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${car.id}" title="${isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}">
          <i class="${isFavorite ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>
        <img class="car-card-img" src="${car.image}" alt="${car.brand} ${car.name}" loading="lazy" />
      </div>
      <div class="car-card-content">
        <div class="car-meta">
          <span class="car-brand">${car.brand}</span>
          <span class="car-rating"><i class="fa-solid fa-star"></i> ${car.rating.toFixed(1)}</span>
        </div>
        <h3 class="car-card-title">${car.brand} ${car.name}</h3>
        <div class="car-specs-grid">
          <div class="car-spec-item"><i class="fa-solid fa-gas-pump"></i> <span>${car.fuel}</span></div>
          <div class="car-spec-item"><i class="fa-solid fa-gears"></i> <span>${car.transmission}</span></div>
          <div class="car-spec-item"><i class="fa-solid fa-chair"></i> <span>${car.seats} Seats</span></div>
          <div class="car-spec-item"><i class="fa-solid fa-snowflake"></i> <span>A/C Available</span></div>
        </div>
        <div class="car-price-wrap">
          <div class="car-price">$${car.price} <span>/ day</span></div>
        </div>
        <div class="car-actions">
          <button class="btn btn-primary book-btn-trigger" data-id="${car.id}" ${car.availability ? '' : 'disabled style="opacity:0.6; cursor:not-allowed;"'}>
            ${car.availability ? 'Book Now' : 'Reserved'}
          </button>
          <button class="btn btn-secondary details-btn-trigger" data-id="${car.id}">Details</button>
        </div>
        <button class="btn btn-secondary compare-btn-trigger" data-id="${car.id}" style="margin-top: 8px; width: 100%; font-size: 0.85rem; padding: 6px 12px; gap: 4px;">
          <i class="fa-solid ${inCompare ? 'fa-check text-success' : 'fa-arrows-left-right'}"></i> 
          ${inCompare ? 'Added to Compare' : 'Compare Specification'}
        </button>
      </div>
    `;
    
    container.appendChild(card);
  });
  
  // Bind actions
  bindCarEvents();
}

function bindCarEvents() {
  // Favorite buttons
  document.querySelectorAll(".favorite-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleFavorite(id);
    });
  });
  
  // Compare buttons
  document.querySelectorAll(".compare-btn-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      toggleCompare(id);
    });
  });
  
  // Details buttons
  document.querySelectorAll(".details-btn-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      openDetailsModal(id);
    });
  });
  
  // Book buttons
  document.querySelectorAll(".book-btn-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      openBookingModal(id);
    });
  });
}

// 8. Filters Logic
function setupFilters() {
  const searchInput = document.getElementById("search-input");
  const brandSelect = document.getElementById("brand-filter");
  const priceSlider = document.getElementById("price-filter");
  const priceVal = document.getElementById("price-filter-val");
  const seatsSelect = document.getElementById("seats-filter");
  const ratingSelect = document.getElementById("rating-filter");
  const availabilitySelect = document.getElementById("availability-filter");
  
  const expandFiltersBtn = document.getElementById("expand-filters");
  const advancedPanel = document.querySelector(".advanced-filters");
  
  // Expand advanced filters toggle
  if (expandFiltersBtn && advancedPanel) {
    expandFiltersBtn.addEventListener("click", () => {
      advancedPanel.classList.toggle("show");
      const icon = expandFiltersBtn.querySelector("i");
      if (advancedPanel.classList.contains("show")) {
        expandFiltersBtn.innerHTML = 'Fewer Filters <i class="fa-solid fa-chevron-up"></i>';
      } else {
        expandFiltersBtn.innerHTML = 'More Filters <i class="fa-solid fa-chevron-down"></i>';
      }
    });
  }
  
  // Inputs binding
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.filters.search = e.target.value;
      renderCars();
    });
  }
  
  if (brandSelect) {
    brandSelect.addEventListener("change", (e) => {
      state.filters.brand = e.target.value;
      renderCars();
    });
  }
  
  if (priceSlider && priceVal) {
    priceSlider.addEventListener("input", (e) => {
      state.filters.price = parseInt(e.target.value);
      priceVal.textContent = `$${e.target.value}`;
      renderCars();
    });
  }
  
  if (seatsSelect) {
    seatsSelect.addEventListener("change", (e) => {
      state.filters.seats = e.target.value;
      renderCars();
    });
  }
  
  if (ratingSelect) {
    ratingSelect.addEventListener("change", (e) => {
      state.filters.rating = parseFloat(e.target.value);
      renderCars();
    });
  }
  
  if (availabilitySelect) {
    availabilitySelect.addEventListener("change", (e) => {
      state.filters.availability = e.target.value;
      renderCars();
    });
  }
  
  // Category tags inside Search panel
  document.querySelectorAll(".category-tag").forEach(tag => {
    tag.addEventListener("click", () => {
      document.querySelectorAll(".category-tag").forEach(t => t.classList.remove("active"));
      tag.classList.add("active");
      state.filters.category = tag.dataset.category;
      renderCars();
    });
  });
  
  // Favorites shortcut toggle
  const favToggle = document.getElementById("favorites-badge-toggle");
  if (favToggle) {
    favToggle.addEventListener("click", () => {
      state.filters.showFavoritesOnly = !state.filters.showFavoritesOnly;
      favToggle.classList.toggle("active", state.filters.showFavoritesOnly);
      if (state.filters.showFavoritesOnly) {
        showToast("Filtering: Favorites Only", "info");
      } else {
        showToast("Showing All Cars", "info");
      }
      renderCars();
    });
  }
}

// 9. Favorites System
function toggleFavorite(id) {
  const car = carsData.find(c => c.id === id);
  if (!car) return;
  
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
    showToast(`${car.brand} ${car.name} removed from favorites`, "info");
  } else {
    state.favorites.add(id);
    showToast(`${car.brand} ${car.name} added to favorites`, "success");
  }
  
  saveStateToLocalStorage();
  updateFavoriteHeaderBadge();
  renderCars();
}

function updateFavoriteHeaderBadge() {
  const badge = document.getElementById("favorites-count");
  if (badge) {
    badge.textContent = state.favorites.size;
    badge.style.display = state.favorites.size > 0 ? "flex" : "none";
  }
}

// 10. Compare Cars Drawer Logic
function toggleCompare(id) {
  const car = carsData.find(c => c.id === id);
  if (!car) return;
  
  const index = state.compareList.findIndex(c => c.id === id);
  
  if (index > -1) {
    // Remove
    state.compareList.splice(index, 1);
    showToast(`${car.brand} ${car.name} removed from comparison`, "info");
  } else {
    // Add (limit to 3)
    if (state.compareList.length >= 3) {
      showToast("You can compare up to 3 cars at a time", "error");
      return;
    }
    state.compareList.push(car);
    showToast(`${car.brand} ${car.name} added for comparison`, "success");
  }
  
  updateCompareDrawer();
  renderCars();
}

function updateCompareDrawer() {
  const drawer = document.getElementById("compare-drawer");
  const wrapper = document.getElementById("compare-items-wrap");
  const tableContainer = document.getElementById("compare-table-container");
  
  if (!drawer || !wrapper || !tableContainer) return;
  
  if (state.compareList.length === 0) {
    drawer.classList.remove("show");
    return;
  }
  
  // Show drawer
  drawer.classList.add("show");
  
  // Draw mini items
  wrapper.innerHTML = "";
  state.compareList.forEach(car => {
    const item = document.createElement("div");
    item.className = "compare-item-mini glass-card";
    item.innerHTML = `
      <img src="${car.image}" alt="${car.name}" />
      <div>
        <h4 style="font-size:0.9rem;">${car.brand} ${car.name}</h4>
        <span style="font-size:0.8rem; color:var(--primary); font-weight:600;">$${car.price}/day</span>
      </div>
      <button class="remove-compare" data-id="${car.id}">&times;</button>
    `;
    
    // Bind remove button
    item.querySelector(".remove-compare").addEventListener("click", () => {
      toggleCompare(car.id);
    });
    
    wrapper.appendChild(item);
  });
  
  // Draw comparison table if > 1 car
  if (state.compareList.length > 1) {
    let headerRow = "<th>Features</th>";
    let priceRow = "<td>Price Per Day</td>";
    let categoryRow = "<td>Category</td>";
    let seatsRow = "<td>Seating Capacity</td>";
    let fuelRow = "<td>Fuel Type</td>";
    let transRow = "<td>Transmission</td>";
    let mileageRow = "<td>Mileage</td>";
    let engineRow = "<td>Engine Specs</td>";
    let actionRow = "<td>Actions</td>";
    
    state.compareList.forEach(car => {
      headerRow += `<th>${car.brand} ${car.name}</th>`;
      priceRow += `<td style="font-weight:700; color:var(--primary);">$${car.price}</td>`;
      categoryRow += `<td>${car.category}</td>`;
      seatsRow += `<td>${car.seats} Seats</td>`;
      fuelRow += `<td>${car.fuel}</td>`;
      transRow += `<td>${car.transmission}</td>`;
      mileageRow += `<td>${car.mileage}</td>`;
      engineRow += `<td style="font-size:0.8rem;">${car.engine}</td>`;
      actionRow += `<td>
        <button class="btn btn-primary book-btn-trigger" data-id="${car.id}" style="padding: 6px 12px; font-size: 0.8rem; border-radius: var(--radius-sm);" ${car.availability ? '' : 'disabled'}>
          ${car.availability ? 'Book' : 'Rented'}
        </button>
      </td>`;
    });
    
    tableContainer.innerHTML = `
      <table class="compare-table">
        <thead><tr>${headerRow}</tr></thead>
        <tbody>
          <tr>${priceRow}</tr>
          <tr>${categoryRow}</tr>
          <tr>${seatsRow}</tr>
          <tr>${fuelRow}</tr>
          <tr>${transRow}</tr>
          <tr>${mileageRow}</tr>
          <tr>${engineRow}</tr>
          <tr>${actionRow}</tr>
        </tbody>
      </table>
    `;
    
    // Bind book buttons in comparison table
    tableContainer.querySelectorAll(".book-btn-trigger").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        openBookingModal(id);
      });
    });
  } else {
    tableContainer.innerHTML = `<p style="color:var(--text-muted); font-size:0.9rem; text-align:center; padding:10px;">Select at least two cars to view a detailed side-by-side comparison matrix.</p>`;
  }
}

// 11. Car Details Modal & Image Gallery
function openDetailsModal(id) {
  const car = carsData.find(c => c.id === id);
  if (!car) return;
  
  const modal = document.getElementById("details-modal");
  if (!modal) return;
  
  // Set data
  modal.querySelector(".modal-title").textContent = `${car.brand} ${car.name}`;
  modal.querySelector(".details-subtitle").textContent = `${car.category} Sedan / Premium Specifications`;
  modal.querySelector("#details-engine").textContent = car.engine;
  modal.querySelector("#details-mileage").textContent = car.mileage;
  modal.querySelector("#details-seats").textContent = `${car.seats} Adult Seats`;
  modal.querySelector("#details-fuel").textContent = car.fuel;
  modal.querySelector("#details-trans").textContent = car.transmission;
  modal.querySelector("#details-price").textContent = car.price;
  
  // Features list
  const featuresWrap = modal.querySelector(".details-features-grid");
  featuresWrap.innerHTML = `
    <div class="details-feature-item"><i class="fa-solid fa-snowflake"></i> Air Conditioning</div>
    <div class="details-feature-item ${car.gps ? '' : 'unavailable'}"><i class="fa-solid ${car.gps ? 'fa-location-dot' : 'fa-xmark'}"></i> GPS Navigation</div>
    <div class="details-feature-item ${car.bluetooth ? '' : 'unavailable'}"><i class="fa-solid ${car.bluetooth ? 'fa-mobile-screen-button' : 'fa-xmark'}"></i> Bluetooth Sync</div>
    <div class="details-feature-item"><i class="fa-solid fa-shield-halved"></i> Comprehensive Insurance</div>
  `;
  
  // Safety List
  const safetyContainer = modal.querySelector("#details-safety-list");
  safetyContainer.innerHTML = car.safety.map(item => `<li>${item}</li>`).join("");
  
  // Booking CTA
  const bookBtn = modal.querySelector(".modal-book-cta");
  bookBtn.dataset.id = car.id;
  bookBtn.disabled = !car.availability;
  bookBtn.innerHTML = car.availability ? 'Book This Car Now <i class="fa-solid fa-arrow-right"></i>' : 'Rented Out';
  bookBtn.style.opacity = car.availability ? '1' : '0.6';
  
  // Gallery Setup
  state.activeGalleryList = car.gallery;
  state.currentGalleryIndex = 0;
  
  const mainImg = modal.querySelector("#details-main-img");
  mainImg.src = car.gallery[0];
  
  const thumbsWrap = modal.querySelector("#details-thumbnails");
  thumbsWrap.innerHTML = "";
  car.gallery.forEach((imgSrc, idx) => {
    const thumb = document.createElement("div");
    thumb.className = `gallery-thumb ${idx === 0 ? 'active' : ''}`;
    thumb.innerHTML = `<img src="${imgSrc}" alt="${car.name} angle ${idx+1}" />`;
    thumb.addEventListener("click", () => {
      // Set active thumb
      modal.querySelectorAll(".gallery-thumb").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      // Change main image
      mainImg.src = imgSrc;
      state.currentGalleryIndex = idx;
    });
    thumbsWrap.appendChild(thumb);
  });
  
  // Bind CTA book click
  bookBtn.onclick = () => {
    closeModal("details-modal");
    openBookingModal(car.id);
  };
  
  // Show Modal
  openModal("details-modal");
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add("show");
    document.body.style.overflow = "hidden"; // Disable scroll behind
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove("show");
    document.body.style.overflow = ""; // Re-enable scroll
  }
}

// 12. Fullscreen Image Lightbox
function setupLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.querySelector(".lightbox-close");
  const prevBtn = document.querySelector(".lightbox-prev");
  const nextBtn = document.querySelector(".lightbox-next");
  const mainImg = document.getElementById("details-main-img");
  
  if (!lightbox || !lightboxImg || !mainImg) return;
  
  // Open lightbox on main details image click
  mainImg.addEventListener("click", () => {
    lightboxImg.src = state.activeGalleryList[state.currentGalleryIndex];
    lightbox.classList.add("show");
  });
  
  // Close
  closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
  });
  
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("show");
  });
  
  // Prev
  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    state.currentGalleryIndex = (state.currentGalleryIndex - 1 + state.activeGalleryList.length) % state.activeGalleryList.length;
    lightboxImg.src = state.activeGalleryList[state.currentGalleryIndex];
    // Sync back to details thumbnail
    syncDetailsModalGallery();
  });
  
  // Next
  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    state.currentGalleryIndex = (state.currentGalleryIndex + 1) % state.activeGalleryList.length;
    lightboxImg.src = state.activeGalleryList[state.currentGalleryIndex];
    // Sync back to details thumbnail
    syncDetailsModalGallery();
  });
}

function syncDetailsModalGallery() {
  const modal = document.getElementById("details-modal");
  const mainImg = document.getElementById("details-main-img");
  const thumbs = modal.querySelectorAll(".gallery-thumb");
  
  if (mainImg && thumbs[state.currentGalleryIndex]) {
    mainImg.src = state.activeGalleryList[state.currentGalleryIndex];
    thumbs.forEach(t => t.classList.remove("active"));
    thumbs[state.currentGalleryIndex].classList.add("active");
  }
}

// 13. Booking Modal & Rental Price Calculator
function openBookingModal(id) {
  const car = carsData.find(c => c.id === id);
  if (!car) return;
  
  state.bookingCar = car;
  
  const modal = document.getElementById("booking-modal");
  if (!modal) return;
  
  // Set car heading
  modal.querySelector("#booking-car-title").textContent = `Rental Booking: ${car.brand} ${car.name}`;
  modal.querySelector("#booking-car-price-meta").textContent = `$${car.price} per day base rate`;
  
  // Auto-populate select car field
  const carSelect = modal.querySelector("#booking-car-select");
  if (carSelect) {
    carSelect.innerHTML = carsData.map(c => `
      <option value="${c.id}" ${c.id === car.id ? 'selected' : ''} ${c.availability ? '' : 'disabled'}>
        ${c.brand} ${c.name} ($${c.price}/day)
      </option>
    `).join("");
    
    // Changing selected car in form
    carSelect.onchange = (e) => {
      const selectedId = parseInt(e.target.value);
      const newCar = carsData.find(c => c.id === selectedId);
      if (newCar) {
        state.bookingCar = newCar;
        modal.querySelector("#booking-car-price-meta").textContent = `$${newCar.price} per day base rate`;
        calculateBookingPrices();
      }
    };
  }
  
  // Set Min/Max dates
  setMinDates();
  
  // Reset calculator layout
  calculateBookingPrices();
  
  // Show Modal
  openModal("booking-modal");
}

function setMinDates() {
  const pickupDateInput = document.getElementById("booking-pickup-date");
  const returnDateInput = document.getElementById("booking-return-date");
  
  if (!pickupDateInput || !returnDateInput) return;
  
  // Today's date in YYYY-MM-DD
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const todayStr = `${yyyy}-${mm}-${dd}`;
  
  pickupDateInput.min = todayStr;
  
  // When pickup date changes, update return date minimum
  pickupDateInput.onchange = () => {
    returnDateInput.min = pickupDateInput.value;
    calculateBookingPrices();
  };
  
  returnDateInput.onchange = () => {
    calculateBookingPrices();
  };
}

function calculateBookingPrices() {
  const pickupDate = document.getElementById("booking-pickup-date").value;
  const returnDate = document.getElementById("booking-return-date").value;
  const insuranceCheckbox = document.getElementById("booking-insurance");
  const promoInput = document.getElementById("booking-promo");
  
  // Calculator display elements
  const daysEl = document.getElementById("calc-days");
  const baseEl = document.getElementById("calc-base");
  const insuranceEl = document.getElementById("calc-insurance");
  const taxEl = document.getElementById("calc-tax");
  const discountEl = document.getElementById("calc-discount");
  const totalEl = document.getElementById("calc-total");
  const promoStatusEl = document.getElementById("promo-status-msg");
  
  if (!state.bookingCar || !daysEl) return;
  
  const dailyRate = state.bookingCar.price;
  let rentalDays = 0;
  
  if (pickupDate && returnDate) {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const timeDiff = end.getTime() - start.getTime();
    
    if (timeDiff >= 0) {
      rentalDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
    }
  }
  
  // Must be at least 1 day if dates are filled
  if (pickupDate && returnDate && rentalDays === 0) {
    rentalDays = 1; // Same day rental
  }
  
  // Calculate items
  const basePrice = rentalDays * dailyRate;
  const insurancePrice = insuranceCheckbox && insuranceCheckbox.checked ? rentalDays * 15 : 0; // $15 per day
  const taxPrice = Math.round(basePrice * 0.10); // 10% tax rate
  
  // Discount logic (long-term duration discount)
  let baseDiscount = 0;
  if (rentalDays >= 7) {
    baseDiscount = 0.15; // 15% off for 7+ days
  } else if (rentalDays >= 3) {
    baseDiscount = 0.10; // 10% off for 3+ days
  }
  
  // Promo code validation
  let promoDiscount = 0;
  const enteredCode = promoInput ? promoInput.value.trim().toUpperCase() : "";
  
  if (enteredCode) {
    if (promoCodes[enteredCode]) {
      promoDiscount = promoCodes[enteredCode].discount;
      if (promoStatusEl) {
        promoStatusEl.textContent = `Promo Applied: ${promoDiscount * 100}% Off!`;
        promoStatusEl.style.color = "var(--success)";
      }
    } else {
      if (promoStatusEl) {
        promoStatusEl.textContent = "Invalid Coupon Code";
        promoStatusEl.style.color = "var(--danger)";
      }
    }
  } else {
    if (promoStatusEl) promoStatusEl.textContent = "";
  }
  
  // Combined discount
  const finalDiscountPercent = Math.max(baseDiscount, promoDiscount);
  const discountAmount = Math.round(basePrice * finalDiscountPercent);
  
  const totalPrice = basePrice + insurancePrice + taxPrice - discountAmount;
  
  // Render layout
  daysEl.textContent = `${rentalDays} Day(s)`;
  baseEl.textContent = `$${basePrice}`;
  insuranceEl.textContent = `$${insurancePrice}`;
  taxEl.textContent = `$${taxPrice}`;
  discountEl.textContent = `-$${discountAmount}`;
  totalEl.textContent = `$${totalPrice}`;
}

// Booking draft local storage persistence
function setupBookingForm() {
  const form = document.getElementById("rental-booking-form");
  const closeBtn = document.getElementById("close-booking-modal");
  const modal = document.getElementById("booking-modal");
  
  if (!form || !closeBtn) return;
  
  // Close triggers
  closeBtn.addEventListener("click", () => closeModal("booking-modal"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal("booking-modal");
  });
  
  // Auto-save draft on form input change
  const draftInputs = ["booking-name", "booking-email", "booking-phone", "booking-pickup-loc"];
  draftInputs.forEach(inputId => {
    const inp = document.getElementById(inputId);
    if (inp) {
      inp.addEventListener("input", () => {
        const draft = {
          name: document.getElementById("booking-name").value,
          email: document.getElementById("booking-email").value,
          phone: document.getElementById("booking-phone").value,
          pickupLoc: document.getElementById("booking-pickup-loc").value
        };
        localStorage.setItem("bookingDraft", JSON.stringify(draft));
      });
    }
  });
  
  // Bind insurance & promo input for live calculation updates
  const ins = document.getElementById("booking-insurance");
  if (ins) ins.addEventListener("change", calculateBookingPrices);
  
  const promo = document.getElementById("booking-promo");
  if (promo) promo.addEventListener("input", calculateBookingPrices);
  
  // Form submission validation & booking confirmation display
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Fields
    const name = document.getElementById("booking-name").value.trim();
    const email = document.getElementById("booking-email").value.trim();
    const phone = document.getElementById("booking-phone").value.trim();
    const pickupLoc = document.getElementById("booking-pickup-loc").value;
    const pickupDate = document.getElementById("booking-pickup-date").value;
    const returnDate = document.getElementById("booking-return-date").value;
    
    // Validation Checks
    if (!name || !email || !phone || !pickupLoc || !pickupDate || !returnDate) {
      showToast("Please fill in all required fields", "error");
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast("Please enter a valid email address", "error");
      return;
    }
    
    const phoneRegex = /^\+?[0-9\s-]{7,15}$/;
    if (!phoneRegex.test(phone)) {
      showToast("Please enter a valid contact phone number", "error");
      return;
    }
    
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    if (end < start) {
      showToast("Return date must be equal or after pickup date", "error");
      return;
    }
    
    // Success Booking flow
    closeModal("booking-modal");
    
    // Build success confirmation summary details
    const totalAmount = document.getElementById("calc-total").textContent;
    const daysText = document.getElementById("calc-days").textContent;
    
    const successPopup = document.getElementById("success-popup");
    const summaryWrap = document.getElementById("booking-success-summary");
    
    if (successPopup && summaryWrap) {
      summaryWrap.innerHTML = `
        <div style="text-align:left; margin-top:16px; font-size:0.9rem;">
          <p><strong>Customer:</strong> ${name}</p>
          <p><strong>Car Rented:</strong> ${state.bookingCar.brand} ${state.bookingCar.name}</p>
          <p><strong>Duration:</strong> ${daysText}</p>
          <p><strong>Pick Up:</strong> ${pickupDate} @ ${document.getElementById("booking-pickup-time").value || '12:00 PM'}</p>
          <p><strong>Return:</strong> ${returnDate} @ ${document.getElementById("booking-return-time").value || '12:00 PM'}</p>
          <p><strong>Location:</strong> ${pickupLoc}</p>
          <h4 style="margin-top:12px; font-size:1.1rem; color:var(--primary);">Paid Total: ${totalAmount}</h4>
        </div>
      `;
      
      // Open success popup
      successPopup.classList.add("show");
      document.body.style.overflow = "hidden";
      
      // Bind success popup close button
      const closeSuccess = document.getElementById("close-success-popup");
      closeSuccess.onclick = () => {
        successPopup.classList.remove("show");
        document.body.style.overflow = "";
        
        // Reset booking draft
        localStorage.removeItem("bookingDraft");
        form.reset();
        
        showToast("Booking recorded successfully!", "success");
      };
    }
  });
}

function populateBookingDraft(draft) {
  if (document.getElementById("booking-name")) document.getElementById("booking-name").value = draft.name || "";
  if (document.getElementById("booking-email")) document.getElementById("booking-email").value = draft.email || "";
  if (document.getElementById("booking-phone")) document.getElementById("booking-phone").value = draft.phone || "";
  if (document.getElementById("booking-pickup-loc")) document.getElementById("booking-pickup-loc").value = draft.pickupLoc || "";
}

// 14. FAQ Accordion Logic
function setupFAQ() {
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const isActive = item.classList.contains("active");
      
      // Close all first
      document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("active"));
      
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

// 15. Branch Locations Selection
function setupBranches() {
  const cards = document.querySelectorAll(".branch-card");
  const mapIframe = document.getElementById("location-map");
  
  if (!mapIframe) return;
  
  cards.forEach(card => {
    card.addEventListener("click", () => {
      cards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      
      // Update iframe source with query coordinates or name
      const locationQuery = encodeURIComponent(card.dataset.query);
      mapIframe.src = `https://maps.google.com/maps?q=${locationQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
      
      showToast(`Switched map to ${card.querySelector("h3").textContent} Branch`, "info");
    });
  });
}

// 16. Contact Form Validation
function setupContactForm() {
  const form = document.getElementById("contact-form-element");
  if (!form) return;
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = form.querySelector("#contact-name").value.trim();
    const email = form.querySelector("#contact-email").value.trim();
    const subject = form.querySelector("#contact-subject").value.trim();
    const message = form.querySelector("#contact-message").value.trim();
    
    if (!name || !email || !subject || !message) {
      showToast("Please fill in all contact form fields", "error");
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast("Please enter a valid email", "error");
      return;
    }
    
    // Simulate submission success
    showToast("Thank you! Your message has been sent successfully.", "success");
    form.reset();
  });
}

// 17. Scroll Intersection Animations
function setupScrollAnimations() {
  const animatedElements = document.querySelectorAll(".scroll-animate");
  
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);
  
  animatedElements.forEach(el => observer.observe(el));
}
