document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  function activateTab(index) {
    tabs.forEach((tab, i) => tab.classList.toggle("active", i === index));
    contents.forEach((content, i) => content.classList.toggle("active", i === index));
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      activateTab(i);
    });
  });

  activateTab(0);


  // 커리큘럼 이미지 확대 기능

  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("imgModalTarget");

  // 커리큘럼 이미지 + (원하면) 탭 이미지들도 같이 확대되도록
  const zoomables = document.querySelectorAll("img.zoomable, .image-box img, .diagnosis img");

  zoomables.forEach((img) => {
    // 커서 통일
    img.style.cursor = "zoom-in";

    img.addEventListener("click", () => {
      if (!modal || !modalImg) return;

      modalImg.src = img.src;
      modalImg.alt = img.alt || "확대 이미지";
      modal.showModal();
    });
  });

  // 닫기 버튼
  if (modal) {
    const closeBtn = modal.querySelector(".close");
    if (closeBtn) closeBtn.addEventListener("click", () => modal.close());

    // 바깥 클릭 닫기 (dialog 자체 클릭이면 닫기)
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });

    // ESC는 dialog 기본 지원이지만 확실히 보강
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.open) modal.close();
    });
  }
});
