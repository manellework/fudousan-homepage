document.addEventListener("DOMContentLoaded", function () {
  /* Auto Hide Navbar */

  const navbar = document.getElementById("auto-hide-navbar");
  let lastScrollTop = 0;

  window.addEventListener(
    "scroll",
    function () {
      let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > lastScrollTop) {
        // 下にスクロール
        if (scrollTop > navbar.offsetHeight) {
          navbar.classList.add("navbar-hidden");
        }
      } else {
        // 上にスクロール
        navbar.classList.remove("navbar-hidden");
      }

      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    },
    false,
  );

  /* Main Swiper */

  new Swiper(".swiper", {
    // 自動再生の設定
    autoplay: {
      delay: 3000, // 3秒ごとにスライド
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    // ループ設定
    loop: true,

    // 表示するスライドの数（レスポンシブ）
    slidesPerView: 1, // 基本は1枚
    spaceBetween: 20,

    breakpoints: {
      768: { slidesPerView: 2, spaceBetween: 30 },
      992: { slidesPerView: 3, spaceBetween: 30 },
      1200: { slidesPerView: 4, spaceBetween: 30 },
    },

    // ページネーション（点々）の設定
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    //  矢印を有効にする設定
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});

(function () {
  "use strict";

  /* Mobile Nav Dropdown */

  document.querySelectorAll(".navmenu .toggle-dropdown").forEach((navmenu) => {
    navmenu.addEventListener("click", function (e) {
      e.preventDefault();

      this.parentNode.classList.toggle("active");

      this.parentNode.nextElementSibling.classList.toggle("dropdown-active");

      e.stopImmediatePropagation();
    });
  });

  /* Init Swiper Sliders */

  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim(),
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /* Isotope Layout & Filters */

  document.querySelectorAll(".isotope-layout").forEach(function (isotopeItem) {
    let layout = isotopeItem.getAttribute("data-layout") ?? "masonry";

    let filter = isotopeItem.getAttribute("data-default-filter") ?? "*";

    let sort = isotopeItem.getAttribute("data-sort") ?? "original-order";

    let initIsotope;

    imagesLoaded(isotopeItem.querySelector(".isotope-container"), function () {
      initIsotope = new Isotope(
        isotopeItem.querySelector(".isotope-container"),
        {
          itemSelector: ".isotope-item",
          layoutMode: layout,
          filter: filter,
          sortBy: sort,
        },
      );
    });

    isotopeItem
      .querySelectorAll(".isotope-filters li")
      .forEach(function (filters) {
        filters.addEventListener(
          "click",
          function () {
            isotopeItem
              .querySelector(".isotope-filters .filter-active")
              .classList.remove("filter-active");

            this.classList.add("filter-active");

            initIsotope.arrange({
              filter: this.getAttribute("data-filter"),
            });

            if (typeof aosInit === "function") {
              aosInit();
            }
          },
          false,
        );
      });
  });
})();

/* Custom Toggle Active */

function cstmToggleActive(clickedElement) {
  let allButtons = clickedElement.parentNode.querySelectorAll(".btn");

  allButtons.forEach(function (button) {
    button.classList.remove("active");
  });

  clickedElement.classList.add("active");
}
