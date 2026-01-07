// Webinar page functionality

// Data Layer initialization
window.dataLayer = window.dataLayer || [];

// Track page view event
function trackPageView() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            page_title: document.title,
            page_location: window.location.href,
            page_path: window.location.pathname
        });
    }

    if (typeof fbq !== 'undefined') {
        fbq('track', 'PageView');
    }

    console.log('Webinar page view tracked');
}

// Track webinar registration
function trackWebinarRegistration(formData) {
    // Google Analytics - Lead event
    if (typeof gtag !== 'undefined') {
        console.log('📊 Sending Webinar Registration to Google Analytics...');
        gtag('event', 'generate_lead', {
            event_category: 'webinar',
            event_label: 'webinar_registration',
            value: 1
        });
        console.log('✅ Webinar registration sent to Google Analytics');
    }

    // Meta Pixel - Lead event
    if (typeof fbq !== 'undefined') {
        console.log('🎯 Sending Webinar Registration to Meta Pixel...');
        fbq('track', 'Lead', {
            content_name: 'Vibecoding Webinar',
            content_category: 'Webinar Registration'
        });
        console.log('✅ Webinar registration sent to Meta Pixel');
    }

    // Data Layer push
    window.dataLayer.push({
        event: 'webinar_registration',
        form_name: 'webinar_registration',
        user_name: formData.name,
        user_email: formData.email,
        timestamp: new Date().toISOString()
    });

    console.log('Webinar registration tracked:', formData);
}

// FAQ Accordion functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');

                // Track FAQ interaction
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'faq_interaction', {
                        event_category: 'engagement',
                        event_label: question.textContent.trim()
                    });
                }
            }
        });
    });
}

// Smooth scroll to registration
function initSmoothScroll() {
    const ctaButtons = document.querySelectorAll('a[href="#registration"]');

    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const registrationSection = document.getElementById('registration');

            if (registrationSection) {
                registrationSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Track CTA click
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'cta_click', {
                        event_category: 'engagement',
                        event_label: 'scroll_to_registration'
                    });
                }
            }
        });
    });
}

// Form submission handler
async function handleFormSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const submitButton = form.querySelector('.submit-btn');
    const formData = {
        name: form.name.value,
        email: form.email.value,
        consent: form.consent.checked,
        type: 'webinar',
        timestamp: new Date().toISOString()
    };

    // Disable submit button
    submitButton.disabled = true;
    submitButton.innerHTML = '<span>Odesílám...</span>';

    try {
        // Send form data to backend
        const response = await sendFormData(formData);

        if (response.success) {
            // Track successful registration
            trackWebinarRegistration(formData);

            // Hide form and show success message
            form.style.display = 'none';
            document.getElementById('successMessage').style.display = 'block';

            // Track conversion
            if (typeof gtag !== 'undefined') {
                gtag('event', 'conversion', {
                    send_to: 'AW-CONVERSION_ID/CONVERSION_LABEL',
                    value: 1.0,
                    currency: 'CZK'
                });
            }
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        console.error('Form submission error:', error);

        // Track error
        if (typeof gtag !== 'undefined') {
            gtag('event', 'exception', {
                description: 'webinar_form_submission_error',
                fatal: false
            });
        }

        // Show error message
        alert('Omlouváme se, něco se pokazilo. Prosím, zkuste to znovu nebo nás kontaktujte na hello@niftyminds.cz');

        // Re-enable button
        submitButton.disabled = false;
        submitButton.innerHTML = '<span>Zaregistrovat se zdarma</span><span class="arrow">→</span>';
    }
}

// Send form data to backend
async function sendFormData(formData) {
    try {
        // Call Vercel serverless function
        const response = await fetch('/api/subscribe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: formData.name,
                email: formData.email,
                consent: formData.consent,
                type: formData.type
            })
        });

        const result = await response.json();

        if (response.ok && result.success) {
            return { success: true, data: result.data };
        } else {
            console.error('API error:', result);
            return {
                success: false,
                error: result.error || 'Subscription failed'
            };
        }
    } catch (error) {
        console.error('Error sending form data:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

// Track form field interactions
function trackFormFieldInteraction(fieldName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'form_field_interaction', {
            event_category: 'engagement',
            event_label: `webinar_${fieldName}`
        });
    }

    window.dataLayer.push({
        event: 'form_interaction',
        field_name: fieldName,
        form_type: 'webinar',
        timestamp: new Date().toISOString()
    });
}

// Initialize all functionality
document.addEventListener('DOMContentLoaded', function() {
    // Track page view
    trackPageView();

    // Initialize FAQ accordion
    initFAQ();

    // Initialize smooth scroll
    initSmoothScroll();

    // Form submission
    const form = document.getElementById('webinarForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    // Track form field interactions
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    if (nameInput) {
        nameInput.addEventListener('focus', () => trackFormFieldInteraction('name'));
    }

    if (emailInput) {
        emailInput.addEventListener('focus', () => trackFormFieldInteraction('email'));
    }

    // Track scroll depth
    let scrollDepth25 = false;
    let scrollDepth50 = false;
    let scrollDepth75 = false;
    let scrollDepth100 = false;

    window.addEventListener('scroll', function() {
        const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;

        if (scrollPercentage >= 25 && !scrollDepth25) {
            scrollDepth25 = true;
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    event_category: 'engagement',
                    event_label: 'webinar_25%'
                });
            }
        }

        if (scrollPercentage >= 50 && !scrollDepth50) {
            scrollDepth50 = true;
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    event_category: 'engagement',
                    event_label: 'webinar_50%'
                });
            }
        }

        if (scrollPercentage >= 75 && !scrollDepth75) {
            scrollDepth75 = true;
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    event_category: 'engagement',
                    event_label: 'webinar_75%'
                });
            }
        }

        if (scrollPercentage >= 95 && !scrollDepth100) {
            scrollDepth100 = true;
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    event_category: 'engagement',
                    event_label: 'webinar_100%'
                });
            }
        }
    });

    // Track time on page
    let timeOnPage = 0;
    setInterval(() => {
        timeOnPage += 10;

        if (timeOnPage === 30 || timeOnPage === 60 || timeOnPage === 120 || timeOnPage === 300) {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'time_on_page', {
                    event_category: 'engagement',
                    event_label: `webinar_${timeOnPage}_seconds`
                });
            }
        }
    }, 10000);
});

// Track outbound links
document.addEventListener('click', function(event) {
    const link = event.target.closest('a');
    if (link && link.href && (link.hostname !== window.location.hostname || link.target === '_blank')) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'click', {
                event_category: 'outbound',
                event_label: link.href,
                page: 'webinar'
            });
        }
    }
});
