var swiper = new Swiper(".card_slider1", {
  slidesPerView: 3,
  spaceBetween: 5,
  loop: true,
  speed: 1000,
  autoplay: {
    delay: 5000,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: "#bedsnext",
    prevEl: "#bedsprev",
  },
  breakpoints: {
    320: {
      slidesPerView: 1,

    },
    480: {
      slidesPerView: 2,

    },
    768: {
      slidesPerView: 3,

    },
    1200: {
      slidesPerView: 4,

    },
  },
});

var swiper = new Swiper(".card_slider2", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
  speed: 1000,
  autoplay: {
    delay: 5000,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: "#sofanext",
    prevEl: "#sofaprev",
  },
  breakpoints: {
    320: {
      slidesPerView: 1,

    },
    480: {
      slidesPerView: 2,

    },
    768: {
      slidesPerView: 3,

    },
    1200: {
      slidesPerView: 4,

    },
  },
});



