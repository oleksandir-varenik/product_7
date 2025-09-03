document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('headerbtn').addEventListener('click', function () {
        document.querySelector('header').classList.toggle('open'); 
    });
});  
const swiper = new Swiper('.reviews__slider', {
  slidesPerView: 2,
  breakpoints: {
    850: {
          spaceBetween: 22,
    loop: true,
  
  navigation: {
    nextEl: '.reviews__item-prev',
    prevEl: '.priviews__item-next',
  },
    },
    320: {
     slidesPerView: 1, 
       grid: {
    rows: 2,
    fill: 'row'
    }
    }
  },


});
  
let accordeonTatli = document.querySelectorAll('.accordeon__tatli');
accordeonTatli.forEach(item => (
  item.addEventListener('click', () => {
    item.parentNode.classList.toggle('accordeon__item--active')
  })
));