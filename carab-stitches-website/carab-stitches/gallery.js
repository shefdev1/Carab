const galleryGrid = document.querySelector(".gallery-grid");
const galleryViewer = document.querySelector(".gallery-viewer");
const viewerImage = document.querySelector(".gallery-viewer-image");
const viewerClose = document.querySelector(".gallery-viewer-close");

galleryGrid.querySelectorAll("img").forEach(image => {
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-haspopup", "dialog");
  image.setAttribute("aria-label", `View full-size image: ${image.alt}`);
  image.draggable = false;
});

function openViewer(image) {
  viewerImage.src = image.currentSrc || image.src;
  viewerImage.alt = image.alt;
  galleryViewer.showModal();
  viewerClose.focus();
}

galleryGrid.addEventListener("click", event => {
  const image = event.target.closest("img");
  if (image) openViewer(image);
});

galleryGrid.addEventListener("keydown", event => {
  const image = event.target.closest("img");
  if (image && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openViewer(image);
  }
});

galleryGrid.addEventListener("contextmenu", event => {
  if (event.target.closest("img")) event.preventDefault();
});

viewerImage.addEventListener("contextmenu", event => event.preventDefault());
viewerClose.addEventListener("click", () => galleryViewer.close());

galleryViewer.addEventListener("click", event => {
  if (event.target === galleryViewer) galleryViewer.close();
});

galleryViewer.addEventListener("close", () => {
  viewerImage.removeAttribute("src");
});
