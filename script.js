// Sticky Header on Scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update active link
            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// Update Active Link on Scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
});


// ========================================
// MOBILE MENU TOGGLE FUNCTIONALITY
// ========================================

const burgerMenu = document.querySelector('.burger-menu');
const closeMenu = document.querySelector('.close-menu');
const nav = document.querySelector('.nav');
const menuOverlay = document.querySelector('.menu-overlay');
const body = document.body;

// Function to open mobile menu
function openMenu() {
    nav.classList.add('active');
    menuOverlay.classList.add('active');
    body.classList.add('menu-open');
}

// Function to close mobile menu
function closeMenuFunc() {
    nav.classList.remove('active');
    menuOverlay.classList.remove('active');
    body.classList.remove('menu-open');
}

// Open menu when burger icon is clicked
burgerMenu.addEventListener('click', function(e) {
    e.stopPropagation();
    openMenu();
});

// Close menu when X button is clicked
closeMenu.addEventListener('click', function(e) {
    e.stopPropagation();
    closeMenuFunc();
});

// Close menu when clicking on overlay
menuOverlay.addEventListener('click', function() {
    closeMenuFunc();
});

// Close menu when clicking on a navigation link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        closeMenuFunc();
    });
});

// Close menu when pressing ESC key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
        closeMenuFunc();
    }
});
