const topBarItem = document.querySelector('.top-bar-item');
const overlay = document.querySelector('.body-overlay');

topBarItem.addEventListener('mouseenter', () => {
    overlay.classList.add('active');
});

topBarItem.addEventListener('mouseleave', () => {
    overlay.classList.remove('active');
});