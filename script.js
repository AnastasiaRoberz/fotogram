const photosArray = [
  {
    name: "artisticoperations-giraffe-6931714_1920.jpg",
    alt: "eine Giraffe in Nahaufnahme",
  },
  {
    name: "artisticoperations-lane-4677628_1920.jpg",
    alt: "Aufnahme von Hochhäusern",
  },
  {
    name: "artisticoperations-lemur-6830492_1920.jpg",
    alt: "ein Lemur sitzt auf Felsen",
  },
  {
    name: "artisticoperations-ox-6931801_1920.jpg",
    alt: "ein Ochse liegt zwischen Bäumen",
  },
  {
    name: "iemlee-butterfly-5469569_1920.jpg",
    alt: "ein Schmetterling sitzt auf einer Blume",
  },
  {
    name: "iemlee-dragonfly-5406288_1920.jpg",
    alt: "eine Libelle im Flug",
  },
  {
    name: "ralf1403-photography-8486085_1920.jpg",
    alt: "ein Schwarz-Weiß-Bild einer Fotokamera",
  },
  {
    name: "Photo2.jpg",
    alt: "ein schneebedeckter Baum",
  },
  {
    name: "Photo5.jpg",
    alt: "zwei kahle Bäume, im Hintergrund Berge und ein bunter Himmel",
  },
  {
    name: "Photo4.jpg",
    alt: "Hohenzollernbrücke",
  },
  {
    name: "Photo1.jpg",
    alt: "Bergspitzen über Wolken",
  },
  {
    name: "loggawiggler-soap-bubble-522898_1920.jpg",
    alt: "große Seifenblase",
  },
  {
    name: "kalhh-lighthouse-1227177_1920.jpg",
    alt: "ein Leuchtturm umgeben von Wasser",
  },
  {
    name: "iemlee-snail-5371526_1920.jpg",
    alt: "ein Schneckenhaus",
  },
];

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
  numberRef.innerText = `${i + 1} / ${photosArray.length}`;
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
        <img src="./assets/photos/${photosArray[i].name}" id="${i}" alt="">
    `;
}
