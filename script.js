
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(item => observer.observe(item));

const slides = document.querySelectorAll('.rooted-slide');
const dots = document.querySelectorAll('.rooted-dot');
let currentSlide = 0;

function showSlide(index){
  slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  currentSlide = index;
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => showSlide(index));
});

setInterval(() => {
  showSlide((currentSlide + 1) % slides.length);
}, 4500);

document.querySelectorAll('.contact-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Thank you. This form can be connected to your email or website system.');
  });
});


// Premium photo slider
document.addEventListener('DOMContentLoaded', () => {
  const premiumSlides = document.querySelectorAll('.premium-photo');
  const premiumDots = document.querySelectorAll('.premium-dot');
  let premiumIndex = 0;

  function showPremiumSlide(index) {
    premiumSlides.forEach((slide, i) => slide.classList.toggle('active', i === index));
    premiumDots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    premiumIndex = index;
  }

  premiumDots.forEach((dot, index) => {
    dot.addEventListener('click', () => showPremiumSlide(index));
  });

  if (premiumSlides.length) {
    setInterval(() => showPremiumSlide((premiumIndex + 1) % premiumSlides.length), 4200);
  }
});

// Smooth section entrance stagger
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.premium-team-card, .belief-card, .event-item, .ministry-card');
  cards.forEach((card, index) => {
    card.style.transitionDelay = `${Math.min(index * 70, 350)}ms`;
  });
});
