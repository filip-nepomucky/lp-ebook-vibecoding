// Data Layer initialization
window.dataLayer = window.dataLayer || [];

// Track page view event
function trackPageView() {
    // Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            page_title: document.title,
            page_location: window.location.href,
            page_path: window.location.pathname
        });
    }

    // Meta Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', 'PageView');
    }

    console.log('Page view tracked');
}

// Track form submission
function trackFormSubmission(formData) {
    // Google Analytics - Lead event
    if (typeof gtag !== 'undefined') {
        console.log('📊 Sending Lead event to Google Analytics...');
        gtag('event', 'generate_lead', {
            event_category: 'engagement',
            event_label: 'ebook_download',
            value: 1
        });
        console.log('✅ Lead event sent to Google Analytics');
    }

    // Meta Pixel - Lead event
    if (typeof fbq !== 'undefined') {
        console.log('🎯 Sending Lead event to Meta Pixel...');
        fbq('track', 'Lead', {
            content_name: 'Vibecoding E-book',
            content_category: 'E-book Download'
        });
        console.log('✅ Lead event sent to Meta Pixel');
    } else {
        console.warn('⚠️ Meta Pixel (fbq) is not defined - Lead event NOT sent');
    }

    // Data Layer push
    window.dataLayer.push({
        event: 'form_submission',
        form_name: 'ebook_download',
        user_name: formData.name,
        user_email: formData.email,
        timestamp: new Date().toISOString()
    });

    console.log('Form submission tracked:', formData);
}

// Track form field interactions
function trackFormFieldInteraction(fieldName) {
    // Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'form_field_interaction', {
            event_category: 'engagement',
            event_label: fieldName
        });
    }

    // Data Layer push
    window.dataLayer.push({
        event: 'form_interaction',
        field_name: fieldName,
        timestamp: new Date().toISOString()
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
        timestamp: new Date().toISOString()
    };

    // Disable submit button
    submitButton.disabled = true;
    submitButton.innerHTML = '<span>Odesílám...</span>';

    try {
        // Send form data to your backend/email service
        const response = await sendFormData(formData);

        if (response.success) {
            // Track successful submission
            trackFormSubmission(formData);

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
                description: 'form_submission_error',
                fatal: false
            });
        }

        // Show error message
        alert('Omlouváme se, něco se pokazilo. Prosím, zkuste to znovu nebo nás kontaktujte na hello@niftyminds.cz');

        // Re-enable button
        submitButton.disabled = false;
        submitButton.innerHTML = '<span>Stáhnout e-book zdarma</span><span class="arrow">→</span>';
    }
}

// Send form data to Ecomail via Vercel serverless function
async function sendFormData(formData) {
    try {
        // Call Vercel serverless function (deployed at /api/subscribe)
        const response = await fetch('/api/subscribe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: formData.name,
                email: formData.email,
                consent: formData.consent
            })
        });

        const result = await response.json();

        if (response.ok && result.success) {
            return { success: true, data: result.data };
        } else {
            console.error('Ecomail API error:', result);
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

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Track page view
    trackPageView();

    // Form submission
    const form = document.getElementById('ebookForm');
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
                    event_label: '25%'
                });
            }
        }

        if (scrollPercentage >= 50 && !scrollDepth50) {
            scrollDepth50 = true;
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    event_category: 'engagement',
                    event_label: '50%'
                });
            }
        }

        if (scrollPercentage >= 75 && !scrollDepth75) {
            scrollDepth75 = true;
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    event_category: 'engagement',
                    event_label: '75%'
                });
            }
        }

        if (scrollPercentage >= 95 && !scrollDepth100) {
            scrollDepth100 = true;
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    event_category: 'engagement',
                    event_label: '100%'
                });
            }
        }
    });

    // Track time on page
    let timeOnPage = 0;
    setInterval(() => {
        timeOnPage += 10;

        // Track at 30 seconds, 1 minute, 2 minutes, 5 minutes
        if (timeOnPage === 30 || timeOnPage === 60 || timeOnPage === 120 || timeOnPage === 300) {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'time_on_page', {
                    event_category: 'engagement',
                    event_label: `${timeOnPage}_seconds`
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
                event_label: link.href
            });
        }
    }
});