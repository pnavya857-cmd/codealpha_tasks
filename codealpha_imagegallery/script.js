/*const images = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById(lightbox);
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');*/

let currentIndex = 0;
let images = [];

document.addEventListener('DOMContentLoaded', () => {
  images = Array.from(document.querySelectorAll('.gallery-item img'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  images.forEach((img, index) => {
    img.addEventListener('click', () => {
      currentIndex = index;
      lightboxImg.src = img.src;
      lightbox.style.display = 'flex';
    });
  });
});

document.querySelector('.close').onclick = () => {
  lightbox.style.display = 'none';
};

document.querySelector('.next').onclick = () => {
  changeImage(1);
};

document.querySelector('.prev').onclick = () => {
  changeImage(-1);
};

document.querySelectorAll('.filter-buttons button').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    document.querySelectorAll('.gallery-item').forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
      } else {
        item.style.display = 'none';
      }
    });
  });
});

/*images.forEach((img, index) => {
  img.addEventListener('click', () => {
    currentIndex = index;
    showImage();
    lightbox.style.display = 'flex';
  });
});*/

function changeImage(direction) {
  currentIndex += direction;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  document.getElementById('lightbox-img').src = images[currentIndex].src;
}

/*prevBtn.addEventListener('click', () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  showImage();
});

closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});*/
