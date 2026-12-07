document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle && navMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "開啟導覽選單");
      navMenu.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute("aria-label", isExpanded ? "開啟導覽選單" : "關閉導覽選單");
      navMenu.classList.toggle("is-open", !isExpanded);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        menuToggle.getAttribute("aria-expanded") === "true" &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  const currentPage = document.body.dataset.page;
  if (currentPage) {
    document.querySelectorAll(".nav-link").forEach((link) => {
      const page = link.getAttribute("href");
      const isCurrent =
        (currentPage === "home" && page === "index.html") ||
        (currentPage === "team" && page === "team.html") ||
        (currentPage === "services" && page === "services.html") ||
        (currentPage === "contact" && page === "contact.html");
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  const filterButtons = document.querySelectorAll(".filter-button");
  const concertCards = document.querySelectorAll(".concert-card");
  const filterStatus = document.querySelector(".filter-status");
  if (filterButtons.length && concertCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;
        let visibleCount = 0;

        filterButtons.forEach((filterButton) => {
          const isActive = filterButton === button;
          filterButton.classList.toggle("is-active", isActive);
          filterButton.setAttribute("aria-pressed", String(isActive));
        });

        concertCards.forEach((card) => {
          const isVisible =
            selectedFilter === "all" || card.dataset.category === selectedFilter;
          card.hidden = !isVisible;
          if (isVisible) visibleCount += 1;
        });

        if (filterStatus) {
          filterStatus.textContent = visibleCount
            ? `顯示 ${visibleCount} 個收藏`
            : "此分類目前沒有收藏。";
        }
      });
    });
  }

  const lightbox = document.querySelector(".lightbox");
  if (lightbox instanceof HTMLDialogElement) {
    const lightboxImage = lightbox.querySelector("img");
    const lightboxCaption = lightbox.querySelector(".lightbox-caption");
    const closeButton = lightbox.querySelector(".lightbox-close");
    let activeTrigger = null;

    document.querySelectorAll(".gallery-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        activeTrigger = trigger;
        if (lightboxImage) {
          lightboxImage.src = trigger.dataset.image || "";
          lightboxImage.alt = trigger.dataset.caption || "舞台圖片";
        }
        if (lightboxCaption) {
          lightboxCaption.textContent = trigger.dataset.caption || "";
        }
        lightbox.showModal();
      });
    });

    closeButton?.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("close", () => {
      if (lightboxImage) lightboxImage.removeAttribute("src");
      activeTrigger?.focus();
    });
  }

  const feedbackForm = document.querySelector("#feedback-form");
  if (feedbackForm instanceof HTMLFormElement) {
    const status = feedbackForm.querySelector(".form-status");
    feedbackForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!feedbackForm.reportValidity()) return;
      if (status) {
        status.textContent =
          "欄位檢查完成。此網站尚未設定資料傳送服務，訊息不會寄出或保存。";
      }
    });
  }
});
