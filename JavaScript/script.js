/* ========================= */
/* MENU MOBILE */
/* ========================= */

const hamburger =
document.getElementById('hamburger');

const navLinks =
document.getElementById('navLinks');

hamburger.addEventListener(
'click',
() => {

  navLinks.classList.toggle(
  'active'
  );

});

/* ========================= */
/* HEADER EFEITO */
/* ========================= */

window.addEventListener(
'scroll',
() => {

  const header =
  document.getElementById('header');

  if(window.scrollY > 50){

    header.style.background =
    'rgba(0,0,0,.92)';

    header.style.boxShadow =
    '0 10px 30px rgba(0,0,0,.4)';

  }

  else{

    header.style.background =
    'rgba(0,0,0,.75)';

    header.style.boxShadow =
    'none';
  }

});

/* ========================= */
/* LOADER */
/* ========================= */

const loader =
document.querySelector('.loader');

window.addEventListener(
'load',
() => {

  setTimeout(() => {

    loader.classList.add(
    'hide'
    );

  },2500);

});

/* ========================= */
/* SCROLL SUAVE */
/* ========================= */

document.querySelectorAll(
'a[href^="#"]'
).forEach((anchor) => {

  anchor.addEventListener(
  'click',
  function(e){

    e.preventDefault();

    const target =
    document.querySelector(
    this.getAttribute('href')
    );

    if(target){

      target.scrollIntoView({

        behavior:'smooth'

      });

    }

    navLinks.classList.remove(
    'active'
    );

  });

});

/* ========================= */
/* REVEAL ANIMATION */
/* ========================= */

const revealItems =
document.querySelectorAll(
'.hero-content, .hero-image, .about-image, .about-content, .menu-card, .experience-card, .game-box, .contact-box'
);

function revealOnScroll(){

  const trigger =
  window.innerHeight * 0.85;

  revealItems.forEach((item,index) => {

    const top =
    item.getBoundingClientRect().top;

    if(top < trigger){

      item.style.opacity = '1';

      item.style.transform =
      'translateY(0)';

      item.style.transition =
      `1s ease ${index * 0.08}s`;

    }

  });

}

revealItems.forEach((item) => {

  item.style.opacity = '0';

  item.style.transform =
  'translateY(100px)';

});

window.addEventListener(
'scroll',
revealOnScroll
);

revealOnScroll();

/* ========================= */
/* CURSOR */
/* ========================= */

const cursor =
document.querySelector('.cursor');

const follower =
document.querySelector(
'.cursor-follower'
);

window.addEventListener(
'mousemove',
(e) => {

  cursor.style.left =
  e.clientX + 'px';

  cursor.style.top =
  e.clientY + 'px';

  follower.style.left =
  e.clientX + 'px';

  follower.style.top =
  e.clientY + 'px';

});

/* HOVER */

const hoverItems =
document.querySelectorAll(
'a, button, .menu-card, .experience-card'
);

hoverItems.forEach((item) => {

  item.addEventListener(
  'mouseenter',
  () => {

    cursor.style.transform =
    'translate(-50%, -50%) scale(1.7)';

    cursor.style.background =
    'rgba(212,175,55,.15)';
  });

  item.addEventListener(
  'mouseleave',
  () => {

    cursor.style.transform =
    'translate(-50%, -50%) scale(1)';

    cursor.style.background =
    'transparent';
  });

});

/* ========================= */
/* PARALLAX HERO */
/* ========================= */

window.addEventListener(
'mousemove',
(e) => {

  const heroImage =
  document.querySelector(
  '.hero-image img'
  );

  const x =
  (window.innerWidth - e.pageX * 2) / 90;

  const y =
  (window.innerHeight - e.pageY * 2) / 90;

  heroImage.style.transform =
  `
  translate(${x}px, ${y}px)
  `;
});

/* ========================= */
/* 3D MENU CARDS */
/* ========================= */

const menuCards =
document.querySelectorAll(
'.menu-card'
);

menuCards.forEach((card) => {

  card.addEventListener(
  'mousemove',
  (e) => {

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    const centerX =
    rect.width / 2;

    const centerY =
    rect.height / 2;

    const rotateX =
    ((y - centerY) / 20);

    const rotateY =
    ((centerX - x) / 20);

    card.style.transform =
    `
    perspective(1000px)
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
    translateY(-10px)
    `;
  });

  card.addEventListener(
  'mouseleave',
  () => {

    card.style.transform =
    `
    perspective(1000px)
    rotateX(0)
    rotateY(0)
    translateY(0)
    `;
  });

});

/* ========================= */
/* MINI GAME */
/* ========================= */

const food =
document.getElementById('food');

const gameArea =
document.getElementById('gameArea');

const scoreText =
document.getElementById('score');

let score = 0;

/* POSIÇÃO ALEATÓRIA */

function moveFood(){

  const maxX =
  gameArea.clientWidth - 80;

  const maxY =
  gameArea.clientHeight - 80;

  const randomX =
  Math.floor(Math.random() * maxX);

  const randomY =
  Math.floor(Math.random() * maxY);

  food.style.left =
  randomX + 'px';

  food.style.top =
  randomY + 'px';
}

/* CLICK */

food.addEventListener(
'click',
() => {

  score++;

  scoreText.innerHTML =
  score;

  food.style.transform =
  'scale(1.3)';

  setTimeout(() => {

    food.style.transform =
    'scale(1)';

  },150);

  moveFood();

});

/* MOVE AUTOMÁTICO */

setInterval(() => {

  moveFood();

},1200);

moveFood();

/* ========================= */
/* FLOATING FOODS */
/* ========================= */

const floatingFoods =
document.querySelectorAll(
'.floating-food'
);

window.addEventListener(
'mousemove',
(e) => {

  const x =
  e.clientX / window.innerWidth;

  const y =
  e.clientY / window.innerHeight;

  floatingFoods.forEach((item,index) => {

    const speed =
    (index + 1) * 20;

    item.style.transform =
    `
    translate(
      ${x * speed}px,
      ${y * speed}px
    )
    `;

  });

});

/* ========================= */
/* EXPERIENCE GLOW */
/* ========================= */

const experienceCards =
document.querySelectorAll(
'.experience-card'
);

experienceCards.forEach((card) => {

  card.addEventListener(
  'mousemove',
  (e) => {

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    card.style.background =
    `
    radial-gradient(
      circle at ${x}px ${y}px,
      rgba(212,175,55,.18),
      #181818
    )
    `;
  });

  card.addEventListener(
  'mouseleave',
  () => {

    card.style.background =
    '#181818';
  });

});