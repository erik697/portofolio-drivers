// MOBILE MENU

const hamburger = document.getElementById('hamburger');

const menu = document.getElementById('menu');

if(hamburger){

  hamburger.addEventListener('click', () => {

    menu.classList.toggle('active');

  });

}

// SCROLL ANIMATION

const reveals = document.querySelectorAll('.reveal');

function revealOnScroll(){

  reveals.forEach((element) => {

    const windowHeight = window.innerHeight;

    const elementTop = element.getBoundingClientRect().top;

    const visible = 100;

    if(elementTop < windowHeight - visible){

      element.classList.add('active');

    }

  });

}

window.addEventListener('scroll', revealOnScroll);

revealOnScroll();

// SLIDER

const slides = document.querySelectorAll('.slide');

if(slides.length > 0){

  let current = 0;

  function showSlide(index){

    slides.forEach(slide => {

      slide.classList.remove('active');

    });

    slides[index].classList.add('active');

  }

  setInterval(() => {

    current++;

    if(current >= slides.length){

      current = 0;

    }

    showSlide(current);

  }, 5000);

}