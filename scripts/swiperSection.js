document.addEventListener('DOMContentLoaded', function () {
    const kreditSwiper = new Swiper('.kreditSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        speed: 600,
        navigation: {
            nextEl: '.kredit-next-btn',
            prevEl: '.kredit-prev-btn',
        },
    });
});