document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Typing Effect for multiple titles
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
    const typingSpeed = 80; // Speed of typing a character
    const deletingSpeed = 50; // Speed of deleting a character
    const pauseAtEnd = 1500; // Pause after typing a full title
    const pauseAfterDelete = 500; // Pause after deleting a title before typing the next

    function typeAndDeleteTitles() {
        const currentTitle = titles[titleIndex];

        if (!isDeleting) {
            // Typing phase
            if (charIndex < currentTitle.length) {
                typingTextElement.textContent = currentTitle.substring(0, charIndex + 1) + "|"; // Type character by character with cursor
                charIndex++;
                setTimeout(typeAndDeleteTitles, typingSpeed);
            } else {
                // Title fully typed, pause, then start deleting
                isDeleting = true;
                setTimeout(typeAndDeleteTitles, pauseAtEnd);
            }
        } else {
            // Deleting phase
            if (charIndex > 0) {
                typingTextElement.textContent = currentTitle.substring(0, charIndex - 1) + "|"; // Delete character by character with cursor
                charIndex--;
                setTimeout(typeAndDeleteTitles, deletingSpeed);
            } else {
                // Title fully deleted, move to next title
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length; // Cycle to next title
                setTimeout(typeAndDeleteTitles, pauseAfterDelete);
            }
        }
    }

    // Start the typing effect
    typeAndDeleteTitles();


    // Smooth scrolling for navigation links
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            const navbarHeight = document.querySelector('.navbar').offsetHeight;

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - navbarHeight;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            // Update active class immediately on click
            document.querySelectorAll('nav ul li a').forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Add 'active' class to current nav item based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav ul li a');
    const navbarHeight = document.querySelector('.navbar').offsetHeight;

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
    activateNavLinkOnScroll(); // Call once on load to set initial active state
});