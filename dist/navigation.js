"use strict";
const chapterMenu = document.querySelector(".chapter-menu");
if (chapterMenu) {
  document.addEventListener("click", event => {
    if (!chapterMenu.contains(event.target) || event.target.closest(".chapter-menu-content a")) {
      chapterMenu.open = false;
    }
  });
  document.addEventListener("keydown", event => {
    if (chapterMenu.open && event.key === "Escape") {
      chapterMenu.open = false;
      chapterMenu.querySelector("summary").focus();
    }
  });
}
