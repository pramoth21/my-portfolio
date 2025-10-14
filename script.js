document.addEventListener('DOMContentLoaded', () => {

    // =============================
    // Typing Effect for multiple titles
    // =============================
    const typingTextElement = document.querySelector('.typing-effect');
    const titles = [
        "Web Developer",
        "Fullstack Developer",
        "Software Engineer",
        "Web Application Developer",
        "Desktop Application Developer"
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 80;
    const deletingSpeed = 50;
    const pauseAtEnd = 1500;
    const pauseAfterDelete = 500;

    function typeAndDeleteTitles() {
        const currentTitle = titles[titleIndex];

        if (!isDeleting) {
            if (charIndex < currentTitle.length) {
                typingTextElement.textContent = currentTitle.substring(0, charIndex + 1) + "|";
                charIndex++;
                setTimeout(typeAndDeleteTitles, typingSpeed);
            } else {
                isDeleting = true;
                setTimeout(typeAndDeleteTitles, pauseAtEnd);
            }
        } else {
            if (charIndex > 0) {
                typingTextElement.textContent = currentTitle.substring(0, charIndex - 1) + "|";
                charIndex--;
                setTimeout(typeAndDeleteTitles, deletingSpeed);
            } else {
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
                setTimeout(typeAndDeleteTitles, pauseAfterDelete);
            }
        }
    }
    typeAndDeleteTitles();

    // =============================
    // Smooth scrolling for navigation links
    // =============================
    const navLinks = document.querySelectorAll('nav ul li a');
    const sections = document.querySelectorAll('section[id]');
    const navbarHeight = document.querySelector('.navbar').offsetHeight;

    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - navbarHeight;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }

            navLinks.forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Highlight nav item on scroll
    const activateNavLinkOnScroll = () => {
        let currentActiveSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight;
            const sectionBottom = sectionTop + section.clientHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionBottom) {
                currentActiveSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentActiveSectionId)) {
                link.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', activateNavLinkOnScroll);
    activateNavLinkOnScroll();

    // =============================
    // Scroll-triggered Skill & Circle Animation
    // =============================
    const skillItems = document.querySelectorAll(".skill-item");

    const observerOptions = {
        root: null, // viewport
        threshold: 0.3 // trigger when 30% visible
    };

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                const item = entry.target;
                item.style.opacity = 1;
                item.style.animation = "slideInUp 0.8s ease-out forwards";

                // Animate circles inside this skill item
                const circles = item.querySelectorAll(".skill-circle");
                circles.forEach(circle => {
                    const percent = circle.getAttribute("data-percent");
                    const fullFill = circle.querySelector(".mask.full .fill");
                    const halfFill = circle.querySelector(".mask.half .fill");
                    const rotation = (percent / 100) * 360;

                    if(rotation <= 180){
                        fullFill.style.transform = `rotate(${rotation}deg)`;
                        halfFill.style.transform = `rotate(0deg)`;
                    } else {
                        fullFill.style.transform = "rotate(180deg)";
                        halfFill.style.transform = `rotate(${rotation - 180}deg)`;
                    }

                    circle.style.opacity = 1;
                });

                observer.unobserve(item); // animate once
            }
        });
    }, observerOptions);

    skillItems.forEach(item => skillObserver.observe(item));

    
const creativeEduCards = document.querySelectorAll('.edu-card');
const creativeEduObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

creativeEduCards.forEach(card => creativeEduObserver.observe(card));


const projectCards = document.querySelectorAll('.project-card');
const projectObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

projectCards.forEach(card => projectObserver.observe(card));







// =============================
// Project Carousel: auto-slide + pause-on-hover + dots
// =============================
document.querySelectorAll('.project-carousel').forEach((carousel) => {
  const slidesWrap = carousel.querySelector('.slides');
  const slides = carousel.querySelectorAll('.slide');
  const slideCount = slides.length;
  let index = 0;
  const intervalMs = 3000; // change slide every 3s
  let timer = null;

  // optional dots UI
  const dotsEl = document.createElement('div');
  dotsEl.className = 'dots';
  for (let i = 0; i < slideCount; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.dataset.idx = i;
    d.addEventListener('click', () => {
      goToSlide(parseInt(d.dataset.idx, 10));
      restartTimer();
    });
    dotsEl.appendChild(d);
  }
  carousel.appendChild(dotsEl);

  function updateDots() {
    const dots = carousel.querySelectorAll('.dot');
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  }

  function goToSlide(i) {
    index = (i + slideCount) % slideCount;
    slidesWrap.style.transform = `translateX(-${index * 100}%)`;
    updateDots();
  }

  function nextSlide() {
    goToSlide(index + 1);
  }

  function startTimer() {
    if (timer) return;
    timer = setInterval(nextSlide, intervalMs);
  }

  function stopTimer() {
    if (!timer) return;
    clearInterval(timer);
    timer = null;
  }

  function restartTimer() {
    stopTimer();
    startTimer();
  }

  // pause on hover and focus
  carousel.addEventListener('mouseenter', stopTimer);
  carousel.addEventListener('mouseleave', startTimer);
  carousel.addEventListener('focusin', stopTimer);
  carousel.addEventListener('focusout', startTimer);

  // initialize
  goToSlide(0);
  startTimer();
});


const contactElements = document.querySelectorAll('.contact-animation');

const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Stagger the two main wrappers
            if (entry.target.classList.contains('contact-form-wrapper')) {
                entry.target.style.animationDelay = '0.3s'; // Form slides in first
            } else if (entry.target.classList.contains('contact-details-wrapper')) {
                entry.target.style.animationDelay = '0.5s'; // Details slide in second
            }

            // Apply the shared animation class
            entry.target.classList.add('visible');
            contactObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 }); // Trigger when 15% visible

contactElements.forEach(element => contactObserver.observe(element));
});

