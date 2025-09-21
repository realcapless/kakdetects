// ===== Part 1: Reveal-on-scroll animation =====

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

// Find all elements with the "hidden" class and make them observed
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));


// ===== Part 2: Header background change on scroll (NEW CODE) =====

const header = document.getElementById('main-header');

// Listen for the scroll event on the window
window.addEventListener('scroll', () => {
    // If user has scrolled more than 50 pixels down
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});