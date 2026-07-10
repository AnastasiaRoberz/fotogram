const dialogRef = document.getElementById("myDialog");

function renderPhotos() {
  const photoContainerRef = document.getElementById("photo-container");

  for (let i = 0; i < photosArray.length; i++) {
    photoContainerRef.innerHTML += getThumbnailsTemplate(i);
  }
}

function showName(i) {
  const titleRef = document.getElementById("dialog-title");
  const name = photosArray[i].name.replace(/\..*$/, "");
  titleRef.innerText = `${name}`;
}

function showPhoto(i) {
  const photoRef = document.getElementById("photo");
  photoRef.innerHTML = photosTemplate(i);
}

function countPhoto(i) {
  const numberRef = document.getElementById("photo-number");
  const btnPrevious = document.getElementById("arrow-previous");
  const btnNext = document.getElementById("arrow-next");
  const index = i + 1;

  numberRef.innerText = `${i + 1} / ${photosArray.length}`;

  console.log(index);

  if (index === photosArray.length) {
    btnNext.classList.add("hidden");
  } else {
    btnNext.classList.remove("hidden");
  }

  if (index === 1) {
    btnPrevious.classList.add("hidden");
  } else {
    btnPrevious.classList.remove("hidden");
  }
}

function previousPhoto() {
  const id = document.querySelector("#photo img").id;

  if (id > 0) {
    openDialog(id - 1);
  }
}

function nextPhoto() {
  const index = document.querySelector("#photo img").id;
  const id = Number(index);

  if (id < photosArray.length - 1) {
    openDialog(id + 1);
  }
}

function openDialog(i) {
  dialogRef.showModal();
  dialogRef.classList.add("opened");
  showName(i);
  showPhoto(i);
  countPhoto(i);
}

function closeDialog() {
  dialogRef.close();
  dialogRef.classList.remove("opened");
}

function keyboardNavigation(event) {
  if (event.key === "ArrowLeft") {
    const btnPrevious = document.getElementById("arrow-previous");
    btnPrevious.classList.add("taste-aktiv");
    setTimeout(function () {
      btnPrevious.classList.remove("taste-aktiv");
    }, 150);

    previousPhoto();
  } else if (event.key === "ArrowRight") {
    const btnNext = document.getElementById("arrow-next");
    btnNext.classList.add("taste-aktiv");
    setTimeout(function () {
      btnNext.classList.remove("taste-aktiv");
    }, 150);

    nextPhoto();
  }
}

function bubblingProtection(event) {
  event.stopPropagation();
}

renderPhotos();
