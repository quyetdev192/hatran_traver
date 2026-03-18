// Parallax effect for hero
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    const scrollValue = window.scrollY;
    if (hero) {
        hero.style.backgroundPositionY = scrollValue * 0.5 + 'px';
    }
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Reveal elements on scroll
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);

// Initial call to reveal elements already in view
document.addEventListener("DOMContentLoaded", function() {
    reveal();
});

// Mobile menu toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

function closeMenu() {
    navLinks.classList.remove('nav-active');
    burger.classList.remove('toggle');
    document.body.classList.remove('nav-open');
}

if (burger) {
    burger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
        document.body.classList.toggle('nav-open', isOpen);
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when tapping outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('nav-active') &&
            !navLinks.contains(e.target) &&
            !burger.contains(e.target)) {
            closeMenu();
        }
    });
}
