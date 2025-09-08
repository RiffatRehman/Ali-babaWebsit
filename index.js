 function toggleForm() {
      document.getElementById("formOverlay").classList.toggle("active");
    }

//place holder start
const input = document.getElementById('animatedInput');
const placeholders = [
  "15 pro max",
  "Haier Refrigurater",
  "Apple Watches",
  "Cofee Vinding machine",
  "Business Ideas"
];

let index = 0;

function changePlaceholder() {
  input.placeholder = placeholders[index];
  index = (index + 1) % placeholders.length;
}

// Change placeholder every 2 seconds
setInterval(changePlaceholder, 2000);

//place holder end

// Grab main image and thumbnails
var mainImage = document.querySelector(".main-img");
var thumbs = document.querySelectorAll(".slider-thumb");
var thumbContainer = document.getElementById("thumbContainer");
var currentIndex = 0;

// Click functionality for thumbnails
thumbs.forEach(function(thumb, index) {
  thumb.addEventListener("click", function() {
    mainImage.src = this.src;
    thumbs.forEach(t => t.classList.remove("active"));
    this.classList.add("active");
    currentIndex = index;

    // Scroll on click
    thumbs[currentIndex].scrollIntoView({ behavior: 'smooth', inline: 'center' });
  });
});

// Auto-scroll thumbnails every 2 seconds
setInterval(function() {
  currentIndex++;
  if (currentIndex >= thumbs.length) currentIndex = 0;
  mainImage.src = thumbs[currentIndex].src;
  thumbs.forEach(t => t.classList.remove("active"));
  thumbs[currentIndex].classList.add("active");
}, 2000);

// Manual scroll buttons
document.querySelector(".next").addEventListener("click", function() {
  currentIndex++;
  if (currentIndex >= thumbs.length) currentIndex = 0;
  mainImage.src = thumbs[currentIndex].src;
  thumbs.forEach(t => t.classList.remove("active"));
  thumbs[currentIndex].classList.add("active");
  thumbs[currentIndex].scrollIntoView({ behavior: 'smooth', inline: 'center' });
});

document.querySelector(".prev").addEventListener("click", function() {
  currentIndex--;
  if (currentIndex < 0) currentIndex = thumbs.length - 1;
  mainImage.src = thumbs[currentIndex].src;
  thumbs.forEach(t => t.classList.remove("active"));
  thumbs[currentIndex].classList.add("active");
  thumbs[currentIndex].scrollIntoView({ behavior: 'smooth', inline: 'center' });
});
