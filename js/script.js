// ===== Gallery Thumbnails =====
const mainImage = document.getElementById("main-image");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach(thumb => {
  thumb.addEventListener("click", () => {
    mainImage.src = thumb.src;
    thumbs.forEach(t => t.classList.remove("active"));
    thumb.classList.add("active");
  });
});

// ===== Tabs =====
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    tabBtns.forEach(b => b.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// ===== Modals =====
function setupModal(btnId, modalId) {
  const btn = document.getElementById(btnId);
  const modal = document.getElementById(modalId);
  const close = modal.querySelector(".close");

  btn.addEventListener("click", () => modal.style.display = "flex");
  close.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", e => {
    if(e.target === modal) modal.style.display = "none";
  });
  window.addEventListener("keydown", e => {
    if(e.key === "Escape") modal.style.display = "none";
  });
}

setupModal("sizeChartBtn", "sizeModal");
setupModal("compareBtn", "compareModal");

// ===== Color Variant Selection =====
const swatches = document.querySelectorAll(".swatch");
swatches.forEach(s => {
  s.addEventListener("click", () => {
    swatches.forEach(w => w.classList.remove("selected"));
    s.classList.add("selected");
    // Optional: update main image based on color
  });
});
