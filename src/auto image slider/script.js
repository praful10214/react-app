let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;

// Make functions global by attaching them to window object
window.changeSlide = function(direction) {
    currentSlide = currentSlide + direction;
    
    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }
    
    showSlide(currentSlide);
}

window.currentSlide = function(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

function showSlide(index) {
    // Remove active class from all slides and dots
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Add active class to current slide and dot
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

// Auto-play
let autoPlayInterval = setInterval(() => {
    changeSlide(1);
}, 3000);

// Pause auto-play on hover
const slider = document.querySelector('.slider');
slider.addEventListener('mouseenter', () => {
    clearInterval(autoPlayInterval);
});

slider.addEventListener('mouseleave', () => {
    autoPlayInterval = setInterval(() => {
        changeSlide(1);
    }, 3000);
});

// Initialize
showSlide(currentSlide);