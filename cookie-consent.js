// Cookie Consent Management
(function() {
    'use strict';

    const CONSENT_KEY = 'niftyminds_cookie_consent';
    const CONSENT_VERSION = '1.0';

    // Check if consent was already given
    function hasConsent() {
        const consent = localStorage.getItem(CONSENT_KEY);
        if (!consent) return false;

        try {
            const data = JSON.parse(consent);
            return data.version === CONSENT_VERSION && data.accepted === true;
        } catch (e) {
            return false;
        }
    }

    // Save consent
    function saveConsent(accepted) {
        const data = {
            version: CONSENT_VERSION,
            accepted: accepted,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem(CONSENT_KEY, JSON.stringify(data));
    }

    // Initialize tracking scripts
    function initializeTracking() {
        // Initialize Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('consent', 'update', {
                'analytics_storage': 'granted',
                'ad_storage': 'granted'
            });
        }

        // Initialize Meta Pixel
        if (typeof fbq !== 'undefined') {
            fbq('consent', 'grant');
            // Fire PageView event after consent
            fbq('track', 'PageView');
        }

        console.log('Tracking initialized with user consent');

        // Dispatch custom event for other scripts to listen to
        window.dispatchEvent(new CustomEvent('trackingConsented'));
    }

    // Revoke tracking
    function revokeTracking() {
        // Disable Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('consent', 'update', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied'
            });
        }

        // Disable Meta Pixel
        if (typeof fbq !== 'undefined') {
            fbq('consent', 'revoke');
        }

        console.log('Tracking revoked by user');
    }

    // Create and show cookie banner
    function showCookieBanner() {
        const banner = document.createElement('div');
        banner.id = 'cookie-consent-banner';
        banner.innerHTML = `
            <div class="cookie-consent-content">
                <div class="cookie-consent-text">
                    <p><strong>🍪 Používáme cookies</strong></p>
                    <p>Pro zlepšení vašeho zážitku používáme soubory cookies a sledovací technologie (Google Analytics, Meta Pixel). Pomáhají nám pochopit, jak náš web využíváte.</p>
                </div>
                <div class="cookie-consent-buttons">
                    <button id="cookie-accept" class="cookie-btn cookie-btn-accept">
                        Přijmout vše
                    </button>
                    <button id="cookie-reject" class="cookie-btn cookie-btn-reject">
                        Odmítnout
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(banner);

        // Add event listeners
        document.getElementById('cookie-accept').addEventListener('click', function() {
            saveConsent(true);
            initializeTracking();
            banner.remove();
        });

        document.getElementById('cookie-reject').addEventListener('click', function() {
            saveConsent(false);
            revokeTracking();
            banner.remove();
        });
    }

    // Initialize on page load
    window.addEventListener('DOMContentLoaded', function() {
        if (hasConsent()) {
            // User already gave consent
            initializeTracking();
        } else {
            // Show cookie banner
            showCookieBanner();

            // Default: deny tracking until user accepts
            if (typeof gtag !== 'undefined') {
                gtag('consent', 'default', {
                    'analytics_storage': 'denied',
                    'ad_storage': 'denied'
                });
            }
        }
    });
})();