document.addEventListener("DOMContentLoaded", () => {
  
  new Swiper(".main_visual .swiper", {
    loop: true,
    speed: 700,
    grabCursor: true,
    slidesPerView: 1,
    spaceBetween: 0,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: ".main_visual .swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".main_visual .swiper-button-next",
      prevEl: ".main_visual .swiper-button-prev",
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
  });

  
  const btnTop = document.querySelector(".btn_top");
  if (btnTop) {
    const toggleTopBtn = () => {
      if (window.scrollY > 200) btnTop.classList.remove("hide");
      else btnTop.classList.add("hide");
    };
    toggleTopBtn();
    window.addEventListener("scroll", toggleTopBtn);

    btnTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  
  const gnb = document.querySelector(".gnb");
  const dim = document.querySelector(".nav_dim");
  const openBtn = document.querySelector(".btn_trigger.mo");
  const closeBtn = document.querySelector(".btn_close.mo");

  const openNav = () => {
    if (!gnb || !dim) return;
    gnb.classList.add("on");
    dim.classList.add("on");
    document.body.style.overflow = "hidden";
    document.body.classList.add("nav_open");
  };

  const closeNav = () => {
    if (!gnb || !dim) return;
    gnb.classList.remove("on");
    dim.classList.remove("on");
    document.body.style.overflow = "";
    document.body.classList.remove("nav_open");
  };

  
  if (openBtn) openBtn.addEventListener("click", openNav);
  if (closeBtn) closeBtn.addEventListener("click", closeNav);
  if (dim) dim.addEventListener("click", closeNav);

  
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });

  
  const liftTargets = document.querySelectorAll(".more.more--center, .place_btn, .btn_more");

  liftTargets.forEach((el) => {
    let offTimer = null;

    const on = () => {
      if (offTimer) clearTimeout(offTimer);
      el.classList.add("is-pressed");
    };

    const off = () => {
      if (offTimer) clearTimeout(offTimer);
      
      offTimer = setTimeout(() => {
        el.classList.remove("is-pressed");
      }, 220);
    };

    
    el.addEventListener("pointerdown", on);
    el.addEventListener("pointerup", off);
    el.addEventListener("pointercancel", off);
    el.addEventListener("pointerleave", () => {
      if (offTimer) clearTimeout(offTimer);
      el.classList.remove("is-pressed");
    });

    
    el.addEventListener("click", off);
  });
});