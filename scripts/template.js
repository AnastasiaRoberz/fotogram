function getThumbnailsTemplate(i) {
  return `
        <button class="thumbnail-button" onclick="openDialog(${i})">
            <img class="photo-thumbnail" src="./assets/photos/${photosArray[i].name}" 
            alt="${photosArray[i].alt}" aria-haspopup="dialog" aria-controls="myDialog">
        </button>
    `;
}

function photosTemplate(i) {
  return `
        <img src="./assets/photos/${photosArray[i].name}" id="${i}" alt="${photosArray[i].alt}">
    `;
}
