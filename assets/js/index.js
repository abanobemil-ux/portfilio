// -------------------variables-----------------------------

var htmlTag = document.querySelector("html");
var buttonDarkMode = document.querySelector("#theme-toggle-button");
var links = document.querySelectorAll(".nav-links a");
var buttonSettings = document.querySelector("#settings-toggle");

// ------------------------EVENTS----------------------------

// -----------------nav bar scroll spy-----------------
var navLinks = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section");
var rocket = document.querySelector("#scroll-to-top");
window.addEventListener("scrollend", function () {
  var timeoutScroll = setTimeout(() => {
    for (var i = 0; i < sections.length; i++) {
      var idSection = sections[i].getAttribute("id");
      var sectionHeight = sections[i].offsetTop - 150;
      if (window.scrollY >= sectionHeight) {
        idSection = "#" + idSection;
        for (var n = 0; n < navLinks.length; n++) {
          var href = navLinks[n].getAttribute("href");
          if (idSection == href) {
            navLinks[n].classList.add("active");
          } else {
            navLinks[n].classList.remove("active");
          }
        }
      }
      if (window.scrollY >= sections[1].offsetTop - 150) {
        rocket.classList.replace("invisible", "visible");
        rocket.classList.replace("opacity-0", "opacity-100");
      } else {
        rocket.classList.replace("visible", "invisible");
        rocket.classList.replace("opacity-100", "opacity-0");
      }
    }
  }, 100);
});
rocket.addEventListener("click", function () {
  window.scrollTo({
    top: sections[0].offsetTop,
    behavior: "smooth",
  });
});

// -------------------event for dark mode ----------------
buttonDarkMode.addEventListener("click", function (e) {
  htmlTag.classList.toggle("dark");
});

// ----------------events for toggle sideBar-----------------

// --------close and open sideBar---------
var sideBar = document.querySelector("#settings-sidebar");
var body = document.querySelector("body");
var closeButton = document.querySelector("#close-settings");
sideBar.addEventListener("click", function (e) {
  e.stopPropagation();
});
buttonSettings.addEventListener("click", function (e) {
  e.stopPropagation();
  if (buttonSettings.style.right == "20rem") {
    buttonSettings.style.right = "0";
    sideBar.classList.add("translate-x-full");
  } else {
    buttonSettings.style.right = "20rem";
    sideBar.classList.remove("translate-x-full");
  }
});

closeButton.addEventListener("click", function (e) {
  e.stopPropagation();
  buttonSettings.style.right = "0";
  sideBar.classList.add("translate-x-full");
});

body.addEventListener("click", function (e) {
  buttonSettings.style.right = "0";
  sideBar.classList.add("translate-x-full");
});

// // -----------change fonts-----------
var buttonsFonts = document.querySelectorAll("#buttonsFonts button");
for (var i = 0; i < buttonsFonts.length; i++) {
  buttonsFonts[i].addEventListener("click", function (e) {
    e.stopPropagation();
    for (var n = 0; n < buttonsFonts.length; n++) {
      buttonsFonts[n].classList.add(
        "border-slate-200",
        "dark:border-slate-700",
      );
      buttonsFonts[n].classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
    }
    this.classList.add(
      "active",
      "border-primary",
      "bg-slate-50",
      "dark:bg-slate-800",
    );
    this.classList.remove("border-slate-200", "dark:border-slate-700");
    var fontValue = this.firstElementChild.classList[0];
    body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    body.classList.add(fontValue);
  });
}

// ---------------buttons colors-----------------------
var colorsButton = document.querySelectorAll("#theme-colors-grid button");

for (var i = 0; i < colorsButton.length; i++) {
  colorsButton[i].addEventListener("click", function (e) {
    e.stopPropagation();

    for (var n = 0; n < colorsButton.length; n++) {
      colorsButton[n].classList.remove(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );
    }

    this.classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900",
    );
    var primary = this.getAttribute("data-primary");
    var secondary = this.getAttribute("data-secondary");
    var html = document.querySelector("html");
    html.style.cssText = `--color-primary: ${primary}; --color-secondary: ${secondary};`;
  });
}

// ----------------button reset-----------------
var buttonReset = document.querySelector("#reset-settings");

buttonReset.addEventListener("click", function (e) {
  e.stopPropagation();
  for (var n = 0; n < colorsButton.length; n++) {
    colorsButton[n].classList.remove(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900",
    );
  }
  for (var n = 0; n < buttonsFonts.length; n++) {
    buttonsFonts[n].classList.add("border-slate-200", "dark:border-slate-700");
    buttonsFonts[n].classList.remove(
      "active",
      "border-primary",
      "bg-slate-50",
      "dark:bg-slate-800",
    );
  }
  colorsButton[0].classList.add(
    "ring-2",
    "ring-primary",
    "ring-offset-2",
    "ring-offset-white",
    "dark:ring-offset-slate-900",
  );
  var html = document.querySelector("html");
  var primary = colorsButton[0].getAttribute("data-primary");
  var secondary = colorsButton[0].getAttribute("data-secondary");
  html.style.cssText = `--color-primary: ${primary}; --color-secondary: ${secondary};`;
  buttonsFonts[1].classList.add(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );
  buttonsFonts[1].classList.remove("border-slate-200", "dark:border-slate-700");
  var fontValue = buttonsFonts[1].firstElementChild.classList[0];
  body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  body.classList.add(fontValue);
});
// --------------------------------end toggle sideBar--------------------

// ----------------------------portfolio-filters-------------------------
var buttonsNavTabs = document.querySelectorAll("#portfolio-filters button");

for (var i = 0; i < buttonsNavTabs.length; i++) {
  buttonsNavTabs[i].addEventListener("click", function (e) {
    e.stopPropagation();
    for (var n = 0; n < buttonsNavTabs.length; n++) {
      buttonsNavTabs[n].classList.remove(
        "hover:shadow-lg",
        "hover:shadow-primary/50",
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50",
      );
      buttonsNavTabs[n].classList.add(
        "hover:bg-slate-100",
        "dark:hover:bg-slate-700",
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
      );
    }
    var element = e.target;
    element.classList.remove(
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
    element.classList.add(
      "hover:shadow-lg",
      "hover:shadow-primary/50",
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "shadow-lg",
      "shadow-primary/50",
    );
    filterButton(element);
  });
}

function filterButton(element) {
  var filterValue = element.getAttribute("data-filter");
  var portfolio = document.querySelectorAll("#portfolio-grid .portfolio-item");
  for (var i = 0; i < portfolio.length; i++) {
    if (
      filterValue == portfolio[i].getAttribute("data-category") ||
      filterValue == "all"
    ) {
      portfolio[i].style.cssText =
        `style="transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;"`;
    } else {
      portfolio[i].style.cssText =
        `transition: opacity 0.3s, transform 0.3s; opacity: 0; transform: scale(0.8); display: none;`;
    }
  }
}

// ---------------------testimonials-carousel-------------------------------------

var testimonialsCarousel = document.querySelector("#testimonials-carousel");
var testimonialCardsCount = testimonialsCarousel.children.length;
var nextTestimonial = document.querySelector("#next-testimonial");
var prevTestimonial = document.querySelector("#prev-testimonial");
var step = 0;

function getPageWidth() {
  var screens = {
    sm: 640,
    // => @media (min-width: 640px) { ... }

    md: 768,
    // => @media (min-width: 768px) { ... }

    lg: 1024,
    // => @media (min-width: 1024px) { ... }

    xl: 1280,
    // => @media (min-width: 1280px) { ... }

    "2xl": 1536,
    // => @media (min-width: 1536px) { ... }
  };
  var width = window.innerWidth;
  for (var v in screens) {
    if (width < 640) return "xs";

    if (width <= screens[v]) return v;
  }
  return "2xl";
  // if (width <= screens.sm) return 'sm';
  // else if (width <= screens.md) return 'md';
  // else if (width <= screens.lg) return 'lg';
  // else if (width <= screens.xl) return 'xl';
  // else return '2xl';
}

nextTestimonial.addEventListener("click", function (e) {
  e.stopPropagation();
  var widthCardsMapping = {
    xs: 1,
    sm: 2,
    md: 2,
    lg: 3,
    xl: 3,
    "2xl": 3,
  };
  var visibleCardCount = widthCardsMapping[getPageWidth()];
  if (visibleCardCount >= testimonialCardsCount) return;
  var cardStep = 100 / visibleCardCount;
  var totalCardWidth = cardStep * (testimonialCardsCount - visibleCardCount);
  step += cardStep;
  if (step > totalCardWidth) {
    step = 0;
  }
  testimonialsCarousel.style.cssText = `transform: translateX(${step}%);`;
  console.log(step);
});

prevTestimonial.addEventListener("click", function (e) {
  e.stopPropagation();
  var widthCardsMapping = {
    xs: 1,
    sm: 2,
    md: 2,
    lg: 2,
    xl: 3,
    "2xl": 3,
  };
  var visibleCardCount = widthCardsMapping[getPageWidth()];
  if (visibleCardCount >= testimonialCardsCount) return;
  var cardStep = 100 / visibleCardCount;
  var totalCardWidth = cardStep * (testimonialCardsCount - visibleCardCount);
  step -= cardStep;
  if (step < -1) {
    step = totalCardWidth;
  }
  testimonialsCarousel.style.cssText = `transform: translateX(${step}%);`;
  console.log(step);
});

function calcButtonCarousel() {
  var widthCardsMapping = {
    xs: 1,
    sm: 2,
    md: 2,
    lg: 2,
    xl: 3,
    "2xl": 3,
  };
  var visibleCardCount = widthCardsMapping[getPageWidth()];
  var countButton = testimonialCardsCount - visibleCardCount + 1;
  var displayButtons = document.querySelector('[role="tablist"]');
  var cartona = "";
  for (var i = 0; i < countButton; i++) {
    cartona += `<button
            class="carousel-indicator w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-600 transition-all duration-300 hover:scale-125 cursor-pointer"
            data-index="${i}" role="tab" aria-label="التوصية${i}" aria-selected="false" type="button"></button>`;
  }
  console.log(visibleCardCount);
  console.log(countButton);
  displayButtons.innerHTML = cartona;
}
window.addEventListener("resize", function () {
  calcButtonCarousel();
  test();
  testimonialsCarousel.style.cssText = `transform: translateX(0);`;
});
calcButtonCarousel();
test();

function test() {
  var ButtonCarousel = document.querySelectorAll(".carousel-indicator");
  console.log(ButtonCarousel);
  var widthCardsMapping = {
    xs: 1,
    sm: 2,
    md: 2,
    lg: 2,
    xl: 3,
    "2xl": 3,
  };
  var visibleCardCount = widthCardsMapping[getPageWidth()];
  var cardStep = 100 / visibleCardCount;
  for (var i = 0; i < ButtonCarousel.length; i++) {
    ButtonCarousel[i].addEventListener("click", function () {
      var indexCard = this.getAttribute("data-index");
      step = cardStep * indexCard;
      console.log(step);
      testimonialsCarousel.style.cssText = `transform: translateX(${step}%);`;
    });
  }
}
