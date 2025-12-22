// Vercel Serverless Function for Ecomail Integration
// This function handles form submissions and adds subscribers to Ecomail

export default async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({
            success: false,
            error: 'Method not allowed'
        });
    }

    // CORS headers for security
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    try {
        // Get form data from request
        const { name, email, consent } = req.body;

        // Validate required fields
        if (!name || !email || !consent) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid email address'
            });
        }

        // Ecomail API Configuration
        const ECOMAIL_API_KEY = process.env.ECOMAIL_API_KEY;
        const ECOMAIL_LIST_ID = process.env.ECOMAIL_LIST_ID;

        // Check if API key and list ID are configured
        if (!ECOMAIL_API_KEY || !ECOMAIL_LIST_ID) {
            console.error('Ecomail API key or List ID not configured');
            return res.status(500).json({
                success: false,
                error: 'Server configuration error'
            });
        }

        // Split name into first name and surname
        const nameParts = name.trim().split(' ');
        const firstName = nameParts[0] || '';
        const surname = nameParts.slice(1).join(' ') || '';

        // Prepare data for Ecomail API
        const ecomailData = {
            subscriber_data: {
                name: firstName,
                surname: surname,
                email: email,
                source: 'Landing page - Vibecoding ebook',
                custom_fields: {
                    'EBOOK': 'Vibecoding v praxi',
                    'DATUM_STAZENI': new Date().toISOString().split('T')[0]
                },
                tags: ['ebook', 'vibecoding', 'lead']
            },
            trigger_autoresponders: true,  // Trigger automation for sending ebook
            update_existing: true,          // Update if subscriber already exists
            resubscribe: false,             // Don't resubscribe unsubscribed users
            skip_confirmation: false        // Require double opt-in if configured
        };

        // Call Ecomail API
        const ecomailResponse = await fetch(
            `https://api2.ecomailapp.cz/lists/${ECOMAIL_LIST_ID}/subscribe`,
            {
                method: 'POST',
                headers: {
                    'key': ECOMAIL_API_KEY,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(ecomailData)
            }
        );

        const ecomailResult = await ecomailResponse.json();

        // Check if Ecomail API call was successful
        if (!ecomailResponse.ok) {
            console.error('Ecomail API error:', ecomailResult);

            // Handle specific error cases
            if (ecomailResult.errors) {
                return res.status(400).json({
                    success: false,
                    error: 'Subscription failed',
                    details: ecomailResult.errors
                });
            }

            return res.status(500).json({
                success: false,
                error: 'Failed to subscribe'
            });
        }

        // Success response
        return res.status(200).json({
            success: true,
            message: 'Subscriber added successfully',
            data: {
                email: email,
                already_subscribed: ecomailResult.already_subscribed || false,
                id: ecomailResult.id
            }
        });

    } catch (error) {
        console.error('Server error:', error);

        return res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: error.message
        });
    }
}

// Configuration for Vercel
export const config = {
    api: {
        bodyParser: true,
    },
};