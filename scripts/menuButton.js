const openMenuBtn = document.getElementById('openMenuBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const megaMenuOverlay = document.getElementById('megaMenuOverlay');

openMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    megaMenuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeMenuBtn.addEventListener('click', () => {
    megaMenuOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

megaMenuOverlay.addEventListener('click', (e) => {
    if (e.target === megaMenuOverlay) {
        megaMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

document.querySelectorAll('.menu-list-item.has-children').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('open');
        item.querySelector('.sub-menu').classList.toggle('open');
    });
});