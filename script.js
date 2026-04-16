const menuButton = document.getElementById("menuButton");
const mobileNav = document.getElementById("mobileNav");
const mobileNavOverlay = document.getElementById("mobileNavOverlay");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
const hamburgerIcon = document.querySelector(".hamburger-icon");
const closeIcon = document.querySelector(".close-icon");
const yearNow = document.getElementById("yearNow");

if (yearNow) {
  yearNow.textContent = new Date().getFullYear();
}

if (menuButton && mobileNavOverlay) {
  menuButton.addEventListener("click", () => {
    const isHidden = mobileNavOverlay.classList.toggle("hidden");
    menuButton.setAttribute("aria-expanded", String(!isHidden));
    document.body.classList.toggle("menu-open", !isHidden);
    if (hamburgerIcon && closeIcon) {
      hamburgerIcon.classList.toggle("hidden", !isHidden);
      closeIcon.classList.toggle("hidden", isHidden);
    }
  });
}

if (mobileNavOverlay) {
  mobileNavOverlay.addEventListener("click", (event) => {
    if (event.target === mobileNavOverlay) {
      mobileNavOverlay.classList.add("hidden");
      document.body.classList.remove("menu-open");
      if (menuButton) {
        menuButton.setAttribute("aria-expanded", "false");
      }
      if (hamburgerIcon && closeIcon) {
        hamburgerIcon.classList.remove("hidden");
        closeIcon.classList.add("hidden");
      }
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileNavOverlay && !mobileNavOverlay.classList.contains("hidden")) {
    mobileNavOverlay.classList.add("hidden");
    document.body.classList.remove("menu-open");
    if (menuButton) {
      menuButton.setAttribute("aria-expanded", "false");
    }
    if (hamburgerIcon && closeIcon) {
      hamburgerIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    }
  }
});

mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileNavOverlay) {
      mobileNavOverlay.classList.add("hidden");
    }
    if (menuButton) {
      menuButton.setAttribute("aria-expanded", "false");
    }
    document.body.classList.remove("menu-open");
    if (hamburgerIcon && closeIcon) {
      hamburgerIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    }
  });
});

const filterButtons = document.querySelectorAll(".skill-filter");
const skillItems = document.querySelectorAll(".skill-item");
const timelineToggles = document.querySelectorAll(".timeline-toggle");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active-filter"));
    button.classList.add("active-filter");

    skillItems.forEach((item) => {
      const category = item.dataset.category;
      const showItem = selectedFilter === "all" || category === selectedFilter;
      item.classList.toggle("is-hidden", !showItem);
    });
  });
});

timelineToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const panel = toggle.nextElementSibling;
    if (!panel) return;
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    panel.classList.toggle("hidden", isExpanded);
  });
});

if (window.lucide) {
  window.lucide.createIcons();
}
