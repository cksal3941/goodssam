document.addEventListener("DOMContentLoaded", function () {
  // 탭
  const tabs = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  function activateTab(index) {
    tabs.forEach((tab, i) => tab.classList.toggle("active", i === index));
    contents.forEach((content, i) => content.classList.toggle("active", i === index));
  }

  tabs.forEach((tab, i) => tab.addEventListener("click", () => activateTab(i)));
  activateTab(0);

  // 모달
  const openBtn = document.getElementById("openCurriculum");
  const modal = document.getElementById("curriculumModal");
  const closeBtn = document.getElementById("closeCurriculum");
  const slider = document.getElementById("curriculumSlider");
  const dotsWrap = document.getElementById("curriculumDots");

  // ✅ 모달 요소가 없으면 여기서만 종료(탭은 유지)
  if (!openBtn || !modal || !closeBtn || !slider) {
    console.log("Modal elements missing:", { openBtn, modal, closeBtn, slider });
    return;
  }

  const slides = Array.from(slider.querySelectorAll(".slide"));

  function setActiveDot(activeIndex) {
    if (!dotsWrap) return;
    const btns = dotsWrap.querySelectorAll("button");
    btns.forEach((b, i) => b.classList.toggle("active", i === activeIndex));
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = "";
    slides.forEach((_, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.addEventListener("click", () => {
        slider.scrollTo({ left: idx * slider.clientWidth, behavior: "smooth" });
      });
      dotsWrap.appendChild(b);
    });
    setActiveDot(0);
  }

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    slider.scrollTo({ left: 0, behavior: "instant" });
    setActiveDot(0);
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target && e.target.dataset && e.target.dataset.close === "true") closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });

  slider.addEventListener("scroll", () => {
    const idx = Math.round(slider.scrollLeft / slider.clientWidth);
    setActiveDot(Math.max(0, Math.min(idx, slides.length - 1)));
  });

  buildDots();
});
