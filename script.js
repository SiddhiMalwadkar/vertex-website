
const slides = document.querySelectorAll(".slide");

let currentIndex = 0;

let isScrolling = false;


function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}


function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}


function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
}


document.addEventListener("wheel", (event) => {
    if (isScrolling) return;

    isScrolling = true;

    if (event.deltaY > 0) {
        nextSlide();   // scroll down
    } else {
        prevSlide();   // scroll up
    }

   
    setTimeout(() => {
        isScrolling = false;
    }, 900);
});


showSlide(currentIndex);
