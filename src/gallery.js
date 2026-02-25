const gallery = document.getElementById("gallery");
let allImages = [];

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

export function renderImages(images, count = 4) {
  shuffleArray(images);
  const selectedImages = images.slice(0, count);

  selectedImages.forEach((img) => {
    const imageElement = document.createElement("img");
    imageElement.src = img.download_url;
    imageElement.alt = img.author;
    gallery.appendChild(imageElement);
    allImages.push(imageElement);
  });
}

export function clearGallery() {
  gallery.innerHTML = "";
  allImages = [];
}

export function removeLastImage() {
  const lastImage = allImages.pop();
  if (lastImage) gallery.removeChild(lastImage);
}

export function reverseGallery() {
  allImages.reverse();
  gallery.innerHTML = "";
  allImages.forEach((img) => gallery.appendChild(img));
}