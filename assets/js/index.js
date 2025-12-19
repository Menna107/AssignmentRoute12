// scroll position Active Links
var sectionElements = document.querySelectorAll("section");
var navLinksElements = document.querySelectorAll(".nav-links a");

// Portfolio Filter:
var portfolio_filter_btn_element =
  document.querySelectorAll(".portfolio-filter");
var portfolio_item_element = document.querySelectorAll(".portfolio-item");

// Setting Sidebar:
var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var resetSettings = document.getElementById("reset-settings");

// Scroll to Top Button:
var scrollToTop = document.getElementById("scroll-to-top");

// theme-toggle-button:
var themeToggleBtn = document.getElementById("theme-toggle-button");

// Testimonial Carousel Indicators:
var testimonialCardElement = document.querySelectorAll(".testimonial-card");
var carouselIndicatorsBtn = document.querySelectorAll(".carousel-indicator");

var testimonialCarouselElement = document.getElementById(
  "testimonials-carousel"
);
var nextTestimonialBtn = document.getElementById("next-testimonial");
var prevTestimonialBtn = document.getElementById("prev-testimonial");

var currentCardIndex = 0;
var visibleCards = 3;
var maxIndex = testimonialCardElement.length - visibleCards;


// ^======================Scrolling and Update navbar======================

// scroll position Active Links
window.addEventListener("scroll", function () {
  var scrollPosition = this.window.scrollY;

  for (var i = 0; i < sectionElements.length; i++) {
    var section = sectionElements[i];
    if (
      scrollPosition >= section.offsetTop &&
      scrollPosition < section.offsetTop + section.offsetHeight
    ) {
      for (var j = 0; j < navLinksElements.length; j++) {
        var navLink = navLinksElements[j];
        navLink.classList.remove("active");

        if (navLink.getAttribute("href") === `#${section.id}`) {
          navLink.classList.add("active");
        }
      }
    }
  }
});

// ^======================Portfolio Filter nav and tabs======================

// Portfolio Filter display:
function displayItemsCategory(filter) {
  for (var i = 0; i < portfolio_item_element.length; i++) {
    var itemCategory = portfolio_item_element[i].dataset.category;

    if (filter === "all" || filter === itemCategory) {
      portfolio_item_element[i].style.display = "block";
    } else {
      portfolio_item_element[i].style.display = "none";
    }
  }
}
// Portfolio Filter behavior:
for (var i = 0; i < portfolio_filter_btn_element.length; i++) {
  portfolio_filter_btn_element[i].addEventListener("click", function (e) {
    var data_filter = this.dataset.filter;

    var activeElement = document.querySelector(".portfolio-filter.active");

    if (activeElement) {
      activeElement.classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white"
      );
      activeElement.classList.add(
        "text-white",
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300"
      );
    }
    this.classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary"
    );

    displayItemsCategory(data_filter);
  });
}

// ^======================Sidebar and Toggle Icon======================

// Setting Sidebar Click:
settingsToggle.addEventListener("click", function (e) {
  settingsSidebar.classList.remove("translate-x-full");

  var sidebarWidth = settingsSidebar.offsetWidth;
  settingsToggle.style.transform = `translateY(-50%) translateX(-${sidebarWidth}px)`;
});

var fontOptions = document.querySelectorAll(".font-option");
var fontTypes = {
  alexandria: '"Alexandria", sans-serif',
  tajawal: '"Tajawal", sans-serif',
  cairo: '"Cairo", sans-serif',
};

// Update Page font with the first font:
var firstFont = fontOptions[1];
firstFont.classList.remove("border-slate-200", "dark:border-slate-700");
firstFont.classList.add(
  "active",
  "border-primary",
  "border-primary/50",
  "bg-slate-100",
  "dark:bg-slate-800/50"
);
firstFont.setAttribute("aria-checked", "true");
document.body.style.fontFamily = fontTypes[firstFont.dataset.font];

// Update Page font:
for (var i = 0; i < fontOptions.length; i++) {
  var fontOption = fontOptions[i];

  fontOption.addEventListener("click", function () {
    for (var j = 0; j < fontOptions.length; j++) {
      fontOptions[j].classList.remove(
        "active",
        "border-primary",
        "border-primary/50",
        "bg-slate-100",
        "dark:bg-slate-800/50"
      );
      fontOptions[j].setAttribute("aria-checked", "false");
      fontOptions[j].classList.add("border-slate-200", "dark:border-slate-700");
    }

    this.classList.remove("border-slate-200", "dark:border-slate-700");
    this.classList.add(
      "active",
      "border-primary",
      "border-primary/50",
      "bg-slate-100",
      "dark:bg-slate-800/50"
    );
    this.setAttribute("aria-checked", "true");

    var selectedFont = this.dataset.font;
    document.body.style.fontFamily = fontTypes[selectedFont];
  });
}

// Update Page theme Color:
var themeColors = [
  {
    name: "purple",
    bg: "#6E63F2",
    gradient:
      "linear-gradient(90deg, rgba(110, 99, 242, 1) 30%, rgba(128, 94, 244, 1) 99%)",
  },
  {
    name: "pink",
    bg: "#EF5180",
    gradient:
      "linear-gradient(90deg,rgba(239, 81, 128, 1) 26%, rgba(245, 101, 64, 1) 57%)",
  },
  {
    name: "green",
    bg: "#0DB07B",
    gradient:
      "linear-gradient(90deg, rgba(13, 176, 123, 1) 30%, rgba(8, 159, 111, 1) 94%)",
  },
  {
    name: "blue",
    bg: "#2C91EC",
    gradient:
      "linear-gradient(90deg, rgba(44, 145, 236, 1) 30%, rgba(22, 166, 222, 1) 94%)",
  },
  {
    name: "red",
    bg: "#F0434A",
    gradient:
      "linear-gradient(90deg, rgba(240, 67, 74, 1) 30%, rgba(243, 65, 87, 1) 94%)",
  },
  {
    name: "orange",
    bg: "#F28B0B",
    gradient:
      "linear-gradient(90deg, rgba(242, 139, 11, 1) 30%, rgba(238, 109, 12, 1) 94%)",
  },
];
var colorsGrid = document.getElementById("theme-colors-grid");
for (var i = 0; i < themeColors.length; i++) {
  var theme = themeColors[i];

  var btn = document.createElement("button");
  btn.className =
    "w-12 h-12 rounded-full border-2 border-dark transition-all duration-300 relative " +
    "hover:scale-110 hover:border-primary hover:ring-2 hover:ring-primary hover:ring-offset-2";

  btn.dataset.color = themeColors[i].bg;
  btn.setAttribute("aria-checked", "false");
  btn.style.background = theme.gradient;

  colorsGrid.appendChild(btn);

  if (i === 0) {
    btn.classList.remove("border-dark");
    btn.classList.add(
      "border-primary",
      "scale-110",
      "ring-2",
      "ring-primary",
      "ring-offset-2"
    );
    btn.setAttribute("aria-checked", "true");
  }

  colorsGrid.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;

    const buttons = colorsGrid.querySelectorAll("button");
    buttons.forEach((b) => {
      b.classList.remove(
        "border-primary",
        "scale-110",
        "ring-2",
        "ring-primary",
        "ring-offset-2"
      );
      b.classList.add("border-black");
      b.setAttribute("aria-checked", "false");
    });

    btn.classList.remove("border-black");
    btn.classList.add(
      "border-primary",
      "scale-110",
      "ring-2",
      "ring-primary",
      "ring-offset-2"
    );
    btn.setAttribute("aria-checked", "true");

    const color = btn.dataset.color;
    document.documentElement.style.setProperty("--color-primary", color);
    document.documentElement.style.setProperty("--color-secondary", color);
    document.documentElement.style.setProperty("--color-accent", color);

      updateTestimonialCards();

  });
}

// Reset Button:
resetSettings.addEventListener("click", function () {
  for (var i = 0; i < fontOptions.length; i++) {
    fontOptions[i].classList.remove(
      "active",
      "border-primary",
      "border-primary/50",
      "bg-slate-100",
      "dark:bg-slate-800/50"
    );
    fontOptions[i].classList.add("border-slate-200", "dark:border-slate-700");
    fontOptions[i].setAttribute("aria-checked", "false");
  }

  var defaultFont = fontOptions[1];
  defaultFont.classList.remove("border-slate-200", "dark:border-slate-700");
  defaultFont.classList.add(
    "active",
    "border-primary",
    "border-primary/50",
    "bg-slate-100",
    "dark:bg-slate-800/50"
  );
  defaultFont.setAttribute("aria-checked", "true");
  document.body.style.fontFamily = fontTypes[defaultFont.dataset.font];

  var colorButtons = colorsGrid.getElementsByTagName("button");
  for (var i = 0; i < colorButtons.length; i++) {
    colorButtons[i].classList.remove(
      "border-primary",
      "scale-110",
      "ring-2",
      "ring-primary",
      "ring-offset-2"
    );
    colorButtons[i].classList.add("border-black");
    colorButtons[i].setAttribute("aria-checked", "false");
  }

  var defaultColor = colorButtons[0];
  defaultColor.classList.remove("border-black");
  defaultColor.classList.add(
    "border-primary",
    "scale-110",
    "ring-2",
    "ring-primary",
    "ring-offset-2"
  );
  defaultColor.setAttribute("aria-checked", "true");

  document.documentElement.style.setProperty(
    "--color-primary",
    themeColors[0].bg
  );
  document.documentElement.style.setProperty(
    "--color-secondary",
    themeColors[0].bg
  );
  document.documentElement.style.setProperty(
    "--color-accent",
    themeColors[0].bg
  );

  settingsSidebar.classList.add("translate-x-full");
  settingsToggle.style.transform = `translateY(-50%) translateX(0)`;

  updateTestimonialCards();
});

document.addEventListener("click", function (e) {
  var isClickInsideSidebar = settingsSidebar.contains(e.target);
  var isClickOnToggle = settingsToggle.contains(e.target);
  var isClickOnClose = closeSettings.contains(e.target);

  // If the click is outside the sidebar and not on the toggle button or on the close button
  if ((!isClickInsideSidebar && !isClickOnToggle) || isClickOnClose) {
    settingsSidebar.classList.add("translate-x-full");
    settingsToggle.style.transform = `translateY(-50%) translateX(0)`;
  }
});

// ^======================Scroll to Top Icon======================
// Scroll to top Icon Display:
window.addEventListener("scroll", function () {
  if (this.window.scrollY >= 400) {
    scrollToTop.classList.remove("opacity-0", "invisible");
  } else {
    scrollToTop.classList.add("opacity-0", "invisible");
  }
});

// Scroll to Top Button Behavior:
scrollToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ^======================HTML Theme======================
// theme-toggle-button:
themeToggleBtn.addEventListener("click", function (e) {
  var HTML_tag = document.documentElement;
  HTML_tag.classList.toggle("dark");
});

// ^======================Testimonial Carousel Indicators Behavior======================

function updateTestimonialCards() {
  var primaryColor = getComputedStyle(document.documentElement)
    .getPropertyValue("--color-primary")
    .trim();
  var defaultColor = "#45556C";

  var cardWidth = testimonialCardElement[0].offsetWidth;
  testimonialCarouselElement.style.transform = `translateX(${
    cardWidth * currentCardIndex
  }px)`;

  for (var i = 0; i < carouselIndicatorsBtn.length; i++) {
    if (i === currentCardIndex) {
      carouselIndicatorsBtn[i].setAttribute("aria-selected", "true");
      carouselIndicatorsBtn[i].style.backgroundColor = primaryColor;
      carouselIndicatorsBtn[i].style.transform = "scale(1.2)";
    } else {
      carouselIndicatorsBtn[i].setAttribute("aria-selected", "false");
      carouselIndicatorsBtn[i].style.backgroundColor = defaultColor;
      carouselIndicatorsBtn[i].style.transform = "scale(1)";
    }
  }
}
nextTestimonialBtn.onclick = function () {
  currentCardIndex = currentCardIndex < maxIndex ? currentCardIndex + 1 : 0;
  updateTestimonialCards();
};
prevTestimonialBtn.onclick = function () {
  currentCardIndex = currentCardIndex > 0 ? currentCardIndex - 1 : maxIndex;
  updateTestimonialCards();
};
for (var i = 0; i < carouselIndicatorsBtn.length; i++) {
  carouselIndicatorsBtn[i].addEventListener("click", function (e) {
    var clickedIndex = parseInt(e.currentTarget.dataset.index);
    currentCardIndex = clickedIndex;
    updateTestimonialCards();
  });
}
updateTestimonialCards();
