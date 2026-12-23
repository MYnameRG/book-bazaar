const carousel = document.querySelector("[data-carousel]");

if (carousel) {
  const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
  const dots = Array.from(carousel.querySelectorAll(".carousel-dots button"));
  // const currentSlide = carousel.querySelector("[data-slide-current]");
  const announcement = carousel.querySelector("[data-slide-announcement]");
  const previousButton = carousel.querySelector(".carousel-arrow-previous");
  const nextButton = carousel.querySelector(".carousel-arrow-next");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeIndex = 0;
  let timer;
  let isHovered = false;
  let hasFocus = false;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.inert = !isActive;
      dots[slideIndex].classList.toggle("is-active", isActive);
      dots[slideIndex].setAttribute("aria-pressed", String(isActive));
    });

    // currentSlide.textContent = String(activeIndex + 1).padStart(2, "0");
    announcement.textContent = `Slide ${activeIndex + 1} of ${slides.length}`;
    scheduleAutoplay();
  }

  function scheduleAutoplay() {
    window.clearTimeout(timer);
    if (!reducedMotion && !isHovered && !hasFocus && !document.hidden) {
      timer = window.setTimeout(() => showSlide(activeIndex + 1), 2000);
    }
  }

  previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
  nextButton.addEventListener("click", () => showSlide(activeIndex + 1));

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1);
    }
  });

  // carousel.addEventListener("pointerenter", () => {
  //   isHovered = true;
  //   window.clearTimeout(timer);
  // });

  // carousel.addEventListener("pointerleave", () => {
  //   isHovered = false;
  //   scheduleAutoplay();
  // });

  // carousel.addEventListener("focusin", () => {
  //   hasFocus = true;
  //   window.clearTimeout(timer);
  // });

  // carousel.addEventListener("focusout", (event) => {
  //   if (!carousel.contains(event.relatedTarget)) {
  //     hasFocus = false;
  //     scheduleAutoplay();
  //   }
  // });

  document.addEventListener("visibilitychange", scheduleAutoplay);
  scheduleAutoplay();
}
