const tabs = document.querySelectorAll('.tab-item');
const track = document.querySelector('.carousel-track');

const slideDuration = 5000;
let currentSlide = 0;
let timerInterval = null;
let startTime = null;

function startTimer() {
    clearInterval(timerInterval);

    tabs.forEach(tab => {
        tab.querySelector('.timer-line').style.width = '0%';
    });

    startTime = Date.now();
    const activeLine = tabs[currentSlide].querySelector('.timer-line');

    timerInterval = setInterval(() => {
        const elapsedTime = Date.now() - startTime;
        const progress = (elapsedTime / slideDuration) * 100;

        if (progress >= 100) {
            activeLine.style.width = '100%';
            clearInterval(timerInterval);
            nextSlide();
        } else {
            activeLine.style.width = `${progress}%`;
        }
    }, 30);
}

function updateCarousel() {
    track.style.transform = `translateX(-${currentSlide * 25}%)`;
    tabs.forEach(tab => tab.classList.remove('active'));
    tabs[currentSlide].classList.add('active');
    startTimer();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % tabs.length;
    updateCarousel();
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        currentSlide = parseInt(tab.getAttribute('data-index'));
        updateCarousel();
    });
});

window.addEventListener('DOMContentLoaded', () => {
    startTimer();
});