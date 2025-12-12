// Presentation Navigation Script
let currentSlide = 1;
const totalSlides = 10;

// Initialize indicators
function initIndicators() {
    const indicatorsContainer = document.getElementById('indicators');
    for (let i = 1; i <= totalSlides; i++) {
        const indicator = document.createElement('div');
        indicator.className = `indicator ${i === 1 ? 'active' : ''}`;
        indicator.onclick = () => goToSlide(i);
        indicatorsContainer.appendChild(indicator);
    }
}

// Go to specific slide
function goToSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Hide current slide
    slides[currentSlide - 1].classList.remove('active');
    indicators[currentSlide - 1].classList.remove('active');
    
    // Update current slide
    currentSlide = n;
    if (currentSlide > totalSlides) currentSlide = 1;
    if (currentSlide < 1) currentSlide = totalSlides;
    
    // Show new slide
    slides[currentSlide - 1].classList.add('active');
    indicators[currentSlide - 1].classList.add('active');
    
    // Update button states
    updateButtons();
}

// Next slide
function nextSlide() {
    goToSlide(currentSlide + 1);
}

// Previous slide
function prevSlide() {
    goToSlide(currentSlide - 1);
}

// Update button appearance
function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.style.opacity = currentSlide === 1 ? '0.5' : '1';
    nextBtn.style.opacity = currentSlide === totalSlides ? '0.5' : '1';
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'Home') {
        goToSlide(1);
    } else if (e.key === 'End') {
        goToSlide(totalSlides);
    }
});

// Touch/Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initIndicators();
    updateButtons();
    
    // Add entrance animation to first slide
    setTimeout(() => {
        document.querySelector('.slide.active').style.opacity = '1';
    }, 100);
});

// Fullscreen support (press F)
document.addEventListener('keydown', (e) => {
    if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
    // Escape para cerrar el joke
    if (e.key === 'Escape') {
        hideJoke();
    }
});

// Joke functions - Easter egg de preguntas
function showJoke() {
    const jokeElement = document.getElementById('jokeMessage');
    if (jokeElement) {
        jokeElement.classList.add('show');
        // Agregar sonido de risa (opcional)
        playLaughSound();
    }
}

function hideJoke() {
    const jokeElement = document.getElementById('jokeMessage');
    if (jokeElement) {
        jokeElement.classList.remove('show');
    }
}

// Efecto de sonido opcional
function playLaughSound() {
    // Si quieres agregar un sonido, descomenta esto:
    // const audio = new Audio('path/to/laugh.mp3');
    // audio.play();
}
