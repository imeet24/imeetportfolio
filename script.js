/**
 * script.js - Meet Patel Portfolio
 * Handles mobile navigation, smooth scrolling, active link highlighting, and scroll reveal animations.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. MOBILE MENU TOGGLE
    // ==========================================
    const menuToggle = document.getElementById('mobile-menu');
    const navLinksList = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        navLinksList.classList.toggle('active');
        // Simple hamburger to X animation
        menuToggle.classList.toggle('is-active');
        const bars = menuToggle.querySelectorAll('.bar');
        
        if (navLinksList.classList.contains('active')) {
            bars[0].style.transform = 'translateY(7px) rotate(45deg)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksList.classList.contains('active')) {
                navLinksList.classList.remove('active');
                const bars = menuToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    });


    // ==========================================
    // 2. CREATIVE MOUSE EFFECTS
    // ==========================================
    
    // 2a. Custom Cursor Follower
    const cursor = document.createElement('div');
    cursor.className = 'cursor-follower';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
    });

    // 2b. Hero Image Parallax (Mouse Track)
    const heroWrapper = document.querySelector('.hero-image-wrapper');
    const heroImg = document.querySelector('.hero-profile-img');

    if (heroWrapper && heroImg) {
        heroWrapper.addEventListener('mousemove', (e) => {
            const { width, height, left, top } = heroWrapper.getBoundingClientRect();
            const x = (e.clientX - left) / width - 0.5;
            const y = (e.clientY - top) / height - 0.5;

            heroImg.style.transform = `
                translate3d(${x * 30}px, ${y * 30}px, 0) 
                rotateY(${x * 10}deg) 
                rotateX(${y * -10}deg)
            `;
        });

        heroWrapper.addEventListener('mouseleave', () => {
            heroImg.style.transform = 'translate3d(0, 0, 0) rotateY(0) rotateX(0)';
        });
    }

    // ==========================================
    // 3. ENHANCED SCROLL REVEAL (Intersection Observer)
    // ==========================================
    const revealElements = document.querySelectorAll('.fade-up, .scale-in, .split-reveal, .stagger-item');

    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                
                // Handle stagger groups automatically
                if (entry.target.classList.contains('stagger-group')) {
                    const children = entry.target.children;
                    Array.from(children).forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('reveal');
                        }, index * 100);
                    });
                }
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealOnScroll.observe(el));

    // ==========================================
    // 4. ACTIVE NAV LINK HIGHLIGHT
    // ==========================================
    const sections = document.querySelectorAll('section, div#projects');
    const navItems = document.querySelectorAll('.nav-menu .nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = (section.id === 'projects' || section.id.startsWith('projects-')) ? 'projects' : section.id;
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) item.classList.add('active');
        });
    });


    // ==========================================
    // 4. STICKY NAVBAR STYLING ON SCROLL
    // ==========================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
            navbar.style.padding = '1rem 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '1.5rem 0';
        }
    });

});
