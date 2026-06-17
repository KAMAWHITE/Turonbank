const swiper = new Swiper('.cardSwiper', {
    slidesPerView: 1,
    spaceBetween: 50,
    loop: true,
    speed: 600,
    navigation: {
        nextEl: '.swiper-my-next',
        prevEl: '.swiper-my-prev',
    },
});