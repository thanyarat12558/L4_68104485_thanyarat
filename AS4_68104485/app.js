const smallImgs = document.querySelectorAll(".gallery img");
const fullImg = document.querySelector(".full-image");
const modal = document.querySelector(".modal");

smallImgs.forEach(img => {
    img.addEventListener("click", () => {
        fullImg.src = img.src;   // ใช้รูปเดียวกัน
        modal.classList.add("open");
    });
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("open");
    }
});
