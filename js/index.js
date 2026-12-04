let heroSection = document.querySelector("#hero-section");
let about = document.querySelector("#about");
let portfolio = document.querySelector("#portfolio");
let experience = document.querySelector("#experience");
let testimonials = document.querySelector("#testimonials");
let contact = document.querySelector("#contact");
let heroNav = document.querySelector(".heroNav");
let aboutNav = document.querySelector(".aboutNav");
let portfolioNav = document.querySelector(".portfolioNav");
let experienceNav = document.querySelector(".experienceNav");
let testimonialsNav = document.querySelector(".testimonialsNav");
let contactNav = document.querySelector(".contactNav");
let themeToggleButton = document.querySelector("#theme-toggle-button");
let portfolioItem = document.querySelectorAll(".portfolio-item");
let portfolioTabs = document.querySelectorAll(".portfolio-filter");
let carousel = document.querySelector("#testimonials-carousel");
let nextBtn = document.querySelector("#next-testimonial");
let prevBtn = document.querySelector("#prev-testimonial");
let cards = document.querySelectorAll(".testimonial-card");
let indicators = document.querySelectorAll(".carousel-indicator");
let currentIndex = 0;
let settingsToggle = document.querySelector("#settings-toggle");
let settingsSidebar = document.querySelector("#settings-sidebar");
let closeSettings = document.querySelector("#close-settings");
let fontOptions = document.querySelectorAll(".font-option");
// function to remove the class active from all the navbars
function removeActiveClass() {
  heroNav.classList.remove("active");
  aboutNav.classList.remove("active");
  portfolioNav.classList.remove("active");
  experienceNav.classList.remove("active");
  testimonialsNav.classList.remove("active");
  contactNav.classList.remove("active");
}

window.addEventListener("scroll", function () {
  const scrollPosition = window.scrollY + window.innerHeight / 2;
  if (
    scrollPosition >= heroSection.offsetTop &&
    scrollPosition < heroSection.offsetTop + heroSection.offsetHeight
  ) {
    removeActiveClass();
    heroNav.classList.add("active");
  } else if (
    scrollPosition >= about.offsetTop &&
    scrollPosition < about.offsetTop + about.offsetHeight
  ) {
    removeActiveClass();
    aboutNav.classList.add("active");
  } else if (
    scrollPosition >= portfolio.offsetTop &&
    scrollPosition < portfolio.offsetTop + portfolio.offsetHeight
  ) {
    removeActiveClass();
    portfolioNav.classList.add("active");
  } else if (
    scrollPosition >= experience.offsetTop &&
    scrollPosition < experience.offsetTop + experience.offsetHeight
  ) {
    removeActiveClass();
    experienceNav.classList.add("active");
  } else if (
    scrollPosition >= testimonials.offsetTop &&
    scrollPosition < testimonials.offsetTop + testimonials.offsetHeight
  ) {
    removeActiveClass();
    testimonialsNav.classList.add("active");
  } else if (
    scrollPosition >= contact.offsetTop &&
    scrollPosition < contact.offsetTop + contact.offsetHeight
  ) {
    removeActiveClass();
    contactNav.classList.add("active");
  }
});

themeToggleButton.addEventListener("click", function () {
  document.documentElement.classList.toggle("dark");
});

portfolioTabs.forEach(function (tap) {
  let normalClasses = [
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
    "border",
    "border-slate-300",
    "dark:border-slate-700",
  ];

  let activeClasses = [
    "active",
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
  ];
  tap.addEventListener("click", function () {
    // Remove active from ALL buttons
    portfolioTabs.forEach(function (button) {
      button.classList.remove(...activeClasses);
      button.classList.add(...normalClasses);
    });

    // Add active to clicked button
    tap.classList.add(...activeClasses);

    // Remove normal styles
    tap.classList.remove("bg-white", "text-slate-600");

    let filter = tap.dataset.filter;

    portfolioItem.forEach(function (item) {
      let category = item.dataset.category;

      if (filter === category || filter === "all") {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  });
});

//the indicator
function getCardsPerView() {
  if (window.innerWidth >= 1024) {
    return 3;
  } else if (window.innerWidth >= 640) {
    return 2;
  } else {
    return 1;
  }
}

// the movement
function updateCarousel() {
  let cardsPerView = getCardsPerView();
  let percentage = (100 / cardsPerView) * currentIndex;
  carousel.style.transform = `translateX(${percentage}%)`;
  updateIndicators();
}
function getMaxIndex() {
  return cards.length - getCardsPerView();
}
updateCarousel();
nextBtn.addEventListener("click", function () {
  let maxIndex = getMaxIndex();
  if (currentIndex < maxIndex) {
    currentIndex++;
    updateCarousel();
  }
});
prevBtn.addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex--;
    updateCarousel();
  }
});

indicators.forEach(function (indicator) {
  indicator.addEventListener("click", function () {
    currentIndex = Number(indicator.dataset.index);
    updateCarousel();
  });
});

function updateIndicators() {
  indicators.forEach(function (indicator) {
    indicator.classList.remove("bg-accent");
    indicator.classList.add("bg-slate-400", "dark:bg-slate-600");
    indicator.setAttribute("aria-selected", "false");
  });
  indicators[currentIndex].classList.remove(
    "bg-slate-400",
    "dark:bg-slate-600",
  );
  indicators[currentIndex].classList.add("bg-accent");
  indicators[currentIndex].setAttribute("aria-selected", "true");
}

// the gear button

settingsToggle.addEventListener("click", function () {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.classList.add("translate-x-0");

  settingsToggle.style.right = "320px";

  settingsToggle.setAttribute("aria-expanded", "true");
  settingsSidebar.setAttribute("aria-hidden", "false");
});
closeSettings.addEventListener("click", function () {
  settingsSidebar.classList.remove("translate-x-0");
  settingsSidebar.classList.add("translate-x-full");

  settingsToggle.style.right = "0px";

  settingsToggle.setAttribute("aria-expanded", "false");
  settingsSidebar.setAttribute("aria-hidden", "true");
});
// fonts

fontOptions.forEach(function (font) {
  font.addEventListener("click", function () {
    let selectedFont = font.dataset.font;

    // Remove active from all fonts
    fontOptions.forEach(function (option) {
      option.classList.remove("active");
      option.setAttribute("aria-checked", "false");
    });

    // Add active to selected font
    font.classList.add("active");
    font.setAttribute("aria-checked", "true");

    // Change font
    document.body.classList.remove(
      "font-alexandria",
      "font-tajawal",
      "font-cairo",
    );

    document.body.classList.add(`font-${selectedFont}`);
  });
});

// colors
let themeColorsGrid = document.querySelector("#theme-colors-grid");

let colors = ["#1F9DE4", "#0AA674", "#F25D57", "#7761F3", "#F07E0B", "#F14150"];

colors.forEach(function (color, index) {
  let button = document.createElement("button");

  button.type = "button";

  button.style.backgroundColor = color;
  button.style.width = "56px";
  button.style.height = "56px";
  button.style.borderRadius = "50%";
  button.style.border = "none";
  button.style.cursor = "pointer";

  // Default active
  if (index === 0) {
    button.style.outline = "2px solid white";
    button.style.boxShadow = `0 0 0 4px ${color}`;
  }

  button.addEventListener("click", function () {
    // Remove active from all buttons
    let allColorButtons = themeColorsGrid.querySelectorAll("button");

    allColorButtons.forEach(function (btn) {
      btn.style.outline = "none";
      btn.style.boxShadow = "none";
    });

    // Add active to clicked button
    button.style.outline = "2px solid white";
    button.style.boxShadow = `0 0 0 4px ${color}`;

    // Change primary color
    document.body.style.setProperty("--color-primary", color);
  });

  themeColorsGrid.append(button);
});

let resetSettings = document.querySelector("#reset-settings");

resetSettings.addEventListener("click", function () {
  // Reset Font

  fontOptions.forEach(function (font) {
    font.classList.remove("active");
    font.setAttribute("aria-checked", "false");
  });

  let defaultFont = document.querySelector('[data-font="tajawal"]');

  defaultFont.classList.add("active");
  defaultFont.setAttribute("aria-checked", "true");

  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo",
  );

  document.body.classList.add("font-tajawal");

  // Reset Color

  document.body.style.setProperty("--color-primary", "#1F9DE4");

  let colorButtons = themeColorsGrid.querySelectorAll("button");

  colorButtons.forEach(function (button) {
    button.style.outline = "none";
    button.style.boxShadow = "none";
  });

  colorButtons[0].style.outline = "2px solid white";
  colorButtons[0].style.boxShadow = "0 0 0 4px #1F9DE4";
});

// scroll to top button
let scrollToTop = document.querySelector("#scroll-to-top");
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollToTop.classList.remove("opacity-0", "invisible");
  } else {
    scrollToTop.classList.add("opacity-0", "invisible");
  }
});
scrollToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
