let slide = document.getElementById("slide");
let images = slide.querySelectorAll("img");

let index = 0;

function getStep() {
  return images[0].offsetWidth;
}


function getVisibleCount() {
  let containerWidth = document.querySelector(".slider").offsetWidth;
  let imgWidth = getStep();
  return Math.floor(containerWidth / imgWidth);
}

function updateSlide() {
  let step = getStep();
  slide.style.transform = `translateX(-${index * step}px)`;
}

function next() {
  let visible = getVisibleCount();
  let maxIndex = images.length - visible;

  index++;

  if (index > maxIndex) {
    index = maxIndex; //  এখানে থামবে, আর বাড়বে না
  }

  updateSlide();
}

function prev() {
  index--;

  if (index < 0) {
    index = 0;
  }

  updateSlide();
}

setInterval(() => {
  let visible = getVisibleCount();
  let maxIndex = images.length - visible;

  if (index < maxIndex) {
    next();
  } else {
    index = 0; // আবার শুরু
    updateSlide();
  }
}, 3000);

function orderNow(btn) {

  let card = btn.closest(".crad1");

  let img = card.querySelector("").src;
  let name = card.querySelector(".lekhaddddd").innerText;
  let price = card.querySelector(".lekha p").innerText;

  let product = {
    image: img,
    name: name,
    price: price
  };

  localStorage.setItem("orderProduct", JSON.stringify(product));
}