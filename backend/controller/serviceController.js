const sendEmail = require("../utils/sendEmail");
const {
    customerServiceConfirmation,
    customerServiceConfirmationText,
    ownerServiceNotification,
    ownerServiceNotificationText,
    customerContactConfirmation,
    customerContactConfirmationText,
    ownerContactNotification,
    ownerContactNotificationText
} = require("../utils/emailTemplates");

// Handle service booking
const bookService = async (req, res) => {
    try {
        const { name, email, phone, address, serviceType, propertyType, area, preferredDate, message } = req.body;

        // Validation
        if (!name || !email || !phone || !serviceType) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields: name, email, phone, and service type"
            });
        }

        // Service type names
        const serviceNames = {
            interior: 'Interior Painting',
            exterior: 'Exterior Painting',
            texture: 'Texture & Design',
            waterproofing: 'Waterproofing'
        };

        const serviceName = serviceNames[serviceType] || serviceType;

        // Booking data for templates
        const bookingData = {
            name,
            email,
            phone,
            address,
            serviceType,
            serviceName,
            propertyType,
            area,
            preferredDate,
            message
        };

        try {
            // Send professional HTML email to customer
            await sendEmail({
                email: email,
                subject: `Booking Confirmed! ${serviceName} - ${process.env.STORE_NAME || 'TanmayEnterprises'}`,
                message: customerServiceConfirmationText(bookingData),
                html: customerServiceConfirmation(bookingData)
            });
            console.log(`Service booking confirmation sent to: ${email}`);

            // Send professional HTML email to owner/admin
            await sendEmail({
                email: process.env.OWNER_EMAIL || process.env.GMAIL_USER,
                subject: `New Booking: ${serviceName} - ${name}`,
                message: ownerServiceNotificationText(bookingData),
                html: ownerServiceNotification(bookingData)
            });
            console.log(`Service booking notification sent to owner`);

            return res.status(200).json({
                success: true,
                message: "Service booked successfully! Confirmation email has been sent."
            });

        } catch (emailError) {
            console.error("Email sending error:", emailError);

            return res.status(200).json({
                success: true,
                message: "Service booked successfully! However, we couldn't send the confirmation email. Our team will contact you shortly.",
                emailError: true
            });
        }

    } catch (error) {
        console.error("Service booking error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to process service booking. Please try again later."
        });
    }
};

// Handle contact form submission
const submitContactForm = async (req, res) => {
    const timestamp = new Date().toISOString();
    console.log(`\n${'='.repeat(60)}`);
    console.log(`[${timestamp}] CONTACT FORM SUBMISSION`);
    console.log(`${'='.repeat(60)}`);

    try {
        const { name, email, message } = req.body;

        // Log contact details
        console.log(`[CONTACT] Name: ${name}`);
        console.log(`[CONTACT] Email: ${email}`);
        console.log(`[CONTACT] Message length: ${message?.length || 0} characters`);

        // Validation
        if (!name || !email || !message) {
            console.log(`[CONTACT ERROR] Missing required fields`);
            console.log(`[CONTACT ERROR] Name: ${name ? '✓' : '✗ MISSING'}`);
            console.log(`[CONTACT ERROR] Email: ${email ? '✓' : '✗ MISSING'}`);
            console.log(`[CONTACT ERROR] Message: ${message ? '✓' : '✗ MISSING'}`);
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields: name, email, and message"
            });
        }
        console.log(`[CONTACT] ✓ All required fields present`);

        // Contact data for templates
        const contactData = {
            name,
            email,
            message
        };

        // Check email configuration
        console.log(`\n[EMAIL CONFIG] Checking email configuration...`);
        console.log(`[EMAIL CONFIG] GMAIL_USER: ${process.env.GMAIL_USER ? '✓ Set (' + process.env.GMAIL_USER + ')' : '✗ NOT SET'}`);
        console.log(`[EMAIL CONFIG] GMAIL_APP_PASSWORD: ${process.env.GMAIL_APP_PASSWORD ? '✓ Set (' + process.env.GMAIL_APP_PASSWORD.length + ' chars)' : '✗ NOT SET'}`);
        console.log(`[EMAIL CONFIG] OWNER_EMAIL: ${process.env.OWNER_EMAIL ? '✓ Set (' + process.env.OWNER_EMAIL + ')' : '✗ NOT SET'}`);
        console.log(`[EMAIL CONFIG] STORE_NAME: ${process.env.STORE_NAME || 'NOT SET (using default)'}`);

        try {
            // Send professional HTML email to customer
            console.log(`\n[EMAIL] Sending confirmation email to customer: ${email}...`);
            await sendEmail({
                email: email,
                subject: `Thank You for Contacting Us - ${process.env.STORE_NAME || 'TanmayEnterprises'}`,
                message: customerContactConfirmationText(contactData),
                html: customerContactConfirmation(contactData)
            });
            console.log(`[EMAIL] ✓ Customer confirmation email sent successfully`);

            // Send professional HTML email to owner/admin
            const ownerEmail = process.env.OWNER_EMAIL || process.env.GMAIL_USER;
            console.log(`[EMAIL] Sending notification email to owner: ${ownerEmail}...`);
            await sendEmail({
                email: ownerEmail,
                subject: `New Message from ${name}`,
                message: ownerContactNotificationText(contactData),
                html: ownerContactNotification(contactData)
            });
            console.log(`[EMAIL] ✓ Owner notification email sent successfully`);

            console.log(`\n[CONTACT] ✓ Contact form processed successfully`);
            console.log(`${'='.repeat(60)}\n`);

            return res.status(200).json({
                success: true,
                message: "Message sent successfully! We will get back to you soon."
            });

        } catch (emailError) {
            console.error(`\n[EMAIL ERROR] Failed to send emails:`);
            console.error(`[EMAIL ERROR] Error name: ${emailError.name}`);
            console.error(`[EMAIL ERROR] Error message: ${emailError.message}`);
            console.error(`[EMAIL ERROR] Error code: ${emailError.code || 'N/A'}`);
            console.error(`[EMAIL ERROR] Full error:`, emailError);
            console.log(`${'='.repeat(60)}\n`);

            return res.status(200).json({
                success: true,
                message: "Message received! However, we couldn't send the confirmation email. Our team will contact you shortly.",
                emailError: true
            });
        }

    } catch (error) {
        console.error(`\n[CONTACT ERROR] Failed to process contact form:`);
        console.error(`[CONTACT ERROR] Error message: ${error.message}`);
        console.error(`[CONTACT ERROR] Full error:`, error);
        console.log(`${'='.repeat(60)}\n`);

        return res.status(500).json({
            success: false,
            message: "Failed to submit your message. Please try again later."
        });
    }
};

module.exports = {
    bookService,
    submitContactForm
};
