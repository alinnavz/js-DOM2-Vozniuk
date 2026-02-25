import { fetchImages, resetPage } from './api.js';
import { renderImages, clearGallery, removeLastImage, reverseGallery } from './gallery.js';

const loadMoreBtn = document.getElementById("btnLoad");
const clearBtn = document.getElementById("btnClear");
const removeLastBtn = document.getElementById("btnDeleteLast");
const reverseBtn = document.getElementById("btnReverse");

fetchImages().then((data) => renderImages(data));

loadMoreBtn.addEventListener("click", async () => {
  const data = await fetchImages();
  renderImages(data);
});

clearBtn.addEventListener("click", () => {
  clearGallery();
  resetPage();
});

removeLastBtn.addEventListener("click", () => {
  removeLastImage();
});

reverseBtn.addEventListener("click", () => {
  reverseGallery();
});