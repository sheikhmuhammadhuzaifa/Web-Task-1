// Swiper Initialization
const swiper = new Swiper('.swiper', {
    // Optional parameters
    direction: 'horizontal',
    loop: true,
    speed: 1000, // Transition speed

    // Autoplay settings (Auto-rotate every 5 seconds)
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },

    // If we need pagination (the dots)
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    // Fade Effect
    effect: 'fade',
    fadeEffect: {
        crossFade: true
    },
});