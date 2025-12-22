// ==========================================================================
// Vibecoding v praxi - Interactive Guide JavaScript
// ==========================================================================

(function() {
    'use strict';

    // Configuration
    const STORAGE_KEY = 'vibecoding_guide_progress';
    const SECTIONS = ['uvod', 'claude-code', 'github-setup', 'vercel-setup', 'vibecoding', 'upravy', 'deploy', 'kontrola', 'zaver'];

    let currentSectionIndex = 0;
    let checklistState = {};

    // ==========================================================================
    // Initialization
    // ==========================================================================

    document.addEventListener('DOMContentLoaded', function() {
        initializeProgress();
        initializeNavigation();
        initializeScrollProgress();
        initializeCopyButtons();
        initializeChecklistPersistence();
        initializeMobileNavigation();
        initializeScrollSpy();
        initializePdfExport();
    });

    // ==========================================================================
    // Progress Tracking
    // ==========================================================================

    function initializeProgress() {
        // Load progress from localStorage
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                checklistState = JSON.parse(saved);
                restoreChecklistState();
            } catch (e) {
                console.error('Failed to load progress:', e);
                checklistState = {};
            }
        }

        updateProgressIndicator();
    }

    function saveProgress() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checklistState));
        updateProgressIndicator();
    }

    function restoreChecklistState() {
        document.querySelectorAll('.progress-check').forEach(checkbox => {
            const section = checkbox.dataset.section;
            const item = checkbox.dataset.item;
            const key = `${section}-${item}`;

            if (checklistState[key]) {
                checkbox.checked = true;
            }
        });
    }

    function updateProgressIndicator() {
        const totalItems = document.querySelectorAll('.progress-check').length;
        const checkedItems = document.querySelectorAll('.progress-check:checked').length;
        const percentage = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;

        const progressPercentage = document.getElementById('progressPercentage');
        if (progressPercentage) {
            progressPercentage.textContent = `${percentage}%`;
        }

        const progressCircle = document.querySelector('.progress-circle');
        if (progressCircle && percentage === 100) {
            progressCircle.classList.add('complete');
        } else if (progressCircle) {
            progressCircle.classList.remove('complete');
        }
    }

    // ==========================================================================
    // Checklist Persistence
    // ==========================================================================

    function initializeChecklistPersistence() {
        document.querySelectorAll('.progress-check').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const section = this.dataset.section;
                const item = this.dataset.item;
                const key = `${section}-${item}`;

                if (this.checked) {
                    checklistState[key] = true;
                } else {
                    delete checklistState[key];
                }

                saveProgress();
            });
        });

        // Also handle quick checklist items (hero section)
        document.querySelectorAll('#check-claude, #check-github, #check-vercel, #check-idea').forEach(checkbox => {
            const key = checkbox.id;

            // Restore state
            const saved = localStorage.getItem(`quick_${key}`);
            if (saved === 'true') {
                checkbox.checked = true;
            }

            // Save on change
            checkbox.addEventListener('change', function() {
                localStorage.setItem(`quick_${key}`, this.checked);
            });
        });
    }

    // ==========================================================================
    // Navigation
    // ==========================================================================

    function initializeNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    // Smooth scroll to section
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });

                    // Update active state
                    updateActiveNavLink(this);
                }
            });
        });
    }

    function updateActiveNavLink(activeLink) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    // ==========================================================================
    // Scroll Progress Bar
    // ==========================================================================

    function initializeScrollProgress() {
        window.addEventListener('scroll', function() {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;

            const progressBar = document.getElementById('progressBar');
            if (progressBar) {
                progressBar.style.width = Math.min(scrollPercent, 100) + '%';
            }
        });
    }

    // ==========================================================================
    // Scroll Spy
    // ==========================================================================

    function initializeScrollSpy() {
        const sections = document.querySelectorAll('.content-section');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', function() {
            let currentSection = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;

                if (window.pageYOffset >= (sectionTop - 200)) {
                    currentSection = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');

                    // Update current section index for mobile nav
                    const sectionId = link.dataset.section;
                    currentSectionIndex = SECTIONS.indexOf(sectionId);
                    updateMobileProgress();
                }
            });
        });
    }

    // ==========================================================================
    // Mobile Navigation
    // ==========================================================================

    function initializeMobileNavigation() {
        const prevBtn = document.getElementById('mobilePrevBtn');
        const nextBtn = document.getElementById('mobileNextBtn');

        if (prevBtn) {
            prevBtn.addEventListener('click', navigateToPreviousSection);
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', navigateToNextSection);
        }

        updateMobileProgress();
    }

    function navigateToPreviousSection() {
        if (currentSectionIndex > 0) {
            currentSectionIndex--;
            scrollToSection(SECTIONS[currentSectionIndex]);
            updateMobileProgress();
        }
    }

    function navigateToNextSection() {
        if (currentSectionIndex < SECTIONS.length - 1) {
            currentSectionIndex++;
            scrollToSection(SECTIONS[currentSectionIndex]);
            updateMobileProgress();
        }
    }

    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const offsetTop = section.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    function updateMobileProgress() {
        const mobileProgress = document.getElementById('mobileProgress');
        if (mobileProgress) {
            mobileProgress.textContent = `${currentSectionIndex + 1}/${SECTIONS.length}`;
        }

        // Update button states
        const prevBtn = document.getElementById('mobilePrevBtn');
        const nextBtn = document.getElementById('mobileNextBtn');

        if (prevBtn) {
            prevBtn.disabled = currentSectionIndex === 0;
        }

        if (nextBtn) {
            nextBtn.disabled = currentSectionIndex === SECTIONS.length - 1;
        }
    }

    // ==========================================================================
    // Copy Buttons for Code Blocks
    // ==========================================================================

    function initializeCopyButtons() {
        document.querySelectorAll('.copy-btn').forEach(button => {
            button.addEventListener('click', function() {
                const codeId = this.dataset.copy;
                const codeElement = document.getElementById(codeId);

                if (codeElement) {
                    const code = codeElement.textContent;
                    copyToClipboard(code, this);
                }
            });
        });
    }

    function copyToClipboard(text, button) {
        // Modern clipboard API
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
                showCopySuccess(button);
            }).catch(err => {
                console.error('Failed to copy:', err);
                fallbackCopyToClipboard(text, button);
            });
        } else {
            fallbackCopyToClipboard(text, button);
        }
    }

    function fallbackCopyToClipboard(text, button) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.top = '0';
        textArea.style.left = '0';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            document.execCommand('copy');
            showCopySuccess(button);
        } catch (err) {
            console.error('Fallback copy failed:', err);
        }

        document.body.removeChild(textArea);
    }

    function showCopySuccess(button) {
        const originalText = button.textContent;
        button.textContent = 'Zkopírováno!';
        button.classList.add('copied');

        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    }

    // ==========================================================================
    // Keyboard Shortcuts
    // ==========================================================================

    document.addEventListener('keydown', function(e) {
        // Left arrow - previous section
        if (e.key === 'ArrowLeft' && !isInputFocused()) {
            navigateToPreviousSection();
        }

        // Right arrow - next section
        if (e.key === 'ArrowRight' && !isInputFocused()) {
            navigateToNextSection();
        }

        // Escape - scroll to top
        if (e.key === 'Escape') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });

    function isInputFocused() {
        const activeElement = document.activeElement;
        return activeElement && (
            activeElement.tagName === 'INPUT' ||
            activeElement.tagName === 'TEXTAREA' ||
            activeElement.isContentEditable
        );
    }

    // ==========================================================================
    // External Link Handling
    // ==========================================================================

    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        // Add rel="noopener" for security
        if (!link.hasAttribute('rel')) {
            link.setAttribute('rel', 'noopener');
        } else if (!link.getAttribute('rel').includes('noopener')) {
            link.setAttribute('rel', link.getAttribute('rel') + ' noopener');
        }
    });

    // ==========================================================================
    // Progress Reset (for debugging)
    // ==========================================================================

    window.resetProgress = function() {
        if (confirm('Opravdu chcete resetovat veškerý progress?')) {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem('quick_check-claude');
            localStorage.removeItem('quick_check-github');
            localStorage.removeItem('quick_check-vercel');
            localStorage.removeItem('quick_check-idea');
            location.reload();
        }
    };

    // ==========================================================================
    // Analytics Events (if GA is present)
    // ==========================================================================

    function trackEvent(category, action, label) {
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                event_category: category,
                event_label: label
            });
        }
    }

    // Track section views
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                trackEvent('engagement', 'section_view', sectionId);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.content-section').forEach(section => {
        observer.observe(section);
    });

    // Track checklist completions
    document.querySelectorAll('.progress-check').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                trackEvent('checklist', 'item_checked', `${this.dataset.section}-${this.dataset.item}`);
            }
        });
    });

    // Track code copy
    document.querySelectorAll('.copy-btn').forEach(button => {
        button.addEventListener('click', function() {
            trackEvent('code', 'copy', this.dataset.copy);
        });
    });

    // Track 100% completion
    document.querySelectorAll('.progress-check').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const total = document.querySelectorAll('.progress-check').length;
            const checked = document.querySelectorAll('.progress-check:checked').length;

            if (checked === total) {
                trackEvent('milestone', 'guide_completed', '100%');

                // Show celebration
                setTimeout(() => {
                    if (confirm('🎉 Gratulujeme! Dokončili jste celý průvodce. Chcete začít znovu?')) {
                        window.resetProgress();
                    }
                }, 500);
            }
        });
    });

    // ==========================================================================
    // Smooth Scroll Polyfill Check
    // ==========================================================================

    if (!('scrollBehavior' in document.documentElement.style)) {
        // Load polyfill for older browsers if needed
        console.warn('Smooth scroll not supported - consider adding smoothscroll-polyfill');
    }

    // ==========================================================================
    // PDF Export
    // ==========================================================================

    function initializePdfExport() {
        const exportBtn = document.getElementById('exportPdfBtn');
        if (!exportBtn) return;

        exportBtn.addEventListener('click', function() {
            // Track export event
            trackEvent('pdf', 'print_started', 'interactive_guide');

            // Add print class to body for print-specific styling
            document.body.classList.add('printing');

            // Small delay to ensure class is applied
            setTimeout(() => {
                // Trigger browser print dialog
                window.print();

                // Remove print class after printing
                setTimeout(() => {
                    document.body.classList.remove('printing');
                }, 1000);

                // Track completion
                trackEvent('pdf', 'print_dialog_opened', 'interactive_guide');
            }, 100);
        });
    }

    // ==========================================================================
    // Service Worker Registration (for offline support - optional)
    // ==========================================================================

    if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
        // Uncomment to enable service worker
        // window.addEventListener('load', () => {
        //     navigator.serviceWorker.register('/sw.js')
        //         .then(reg => console.log('Service Worker registered'))
        //         .catch(err => console.error('Service Worker registration failed:', err));
        // });
    }

    // ==========================================================================
    // Debug Info
    // ==========================================================================

    console.log('%c📚 Vibecoding v praxi - Interaktivní průvodce', 'font-size: 20px; color: #D5FE9D; font-weight: bold;');
    console.log('%cKlávesové zkratky:', 'font-size: 14px; color: #888;');
    console.log('  ← → : Navigace mezi sekcemi');
    console.log('  Esc : Scroll na začátek');
    console.log('%cFunkce:', 'font-size: 14px; color: #888;');
    console.log('  resetProgress() : Reset celého progressu');

})();
