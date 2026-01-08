// Navigation Menu functionality
(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        const navOverlay = document.querySelector('.nav-overlay');
        const mobileClose = document.querySelector('.mobile-menu-close');

        // Open mobile menu
        if (mobileToggle) {
            mobileToggle.addEventListener('click', function() {
                navLinks.classList.add('active');
                navOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }

        // Close mobile menu
        function closeMobileMenu() {
            navLinks.classList.remove('active');
            navOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        if (mobileClose) {
            mobileClose.addEventListener('click', closeMobileMenu);
        }

        if (navOverlay) {
            navOverlay.addEventListener('click', closeMobileMenu);
        }

        // Close menu when clicking on a link
        const allNavLinks = document.querySelectorAll('.nav-links a');
        allNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                // Only close if it's the mobile menu (check if it's visible)
                if (window.innerWidth <= 768) {
                    closeMobileMenu();
                }
            });
        });

        // Set active link based on current page
        const currentPath = window.location.pathname;
        allNavLinks.forEach(link => {
            const linkPath = new URL(link.href).pathname;
            if (linkPath === currentPath) {
                link.classList.add('active');
            }
        });

        // Scroll effect for navigation
        const navigation = document.querySelector('.main-navigation');
        let lastScroll = 0;

        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                navigation.classList.add('scrolled');
            } else {
                navigation.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });
    });
})();
