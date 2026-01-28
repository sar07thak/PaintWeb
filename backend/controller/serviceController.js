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
    try {
        const { name, email, message } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields: name, email, and message"
            });
        }

        // Contact data for templates
        const contactData = {
            name,
            email,
            message
        };

        try {
            // Send professional HTML email to customer
            await sendEmail({
                email: email,
                subject: `Thank You for Contacting Us - ${process.env.STORE_NAME || 'TanmayEnterprises'}`,
                message: customerContactConfirmationText(contactData),
                html: customerContactConfirmation(contactData)
            });
            console.log(`Contact confirmation sent to: ${email}`);

            // Send professional HTML email to owner/admin
            await sendEmail({
                email: process.env.OWNER_EMAIL || process.env.GMAIL_USER,
                subject: `New Message from ${name}`,
                message: ownerContactNotificationText(contactData),
                html: ownerContactNotification(contactData)
            });
            console.log(`Contact notification sent to owner`);

            return res.status(200).json({
                success: true,
                message: "Message sent successfully! We will get back to you soon."
            });

        } catch (emailError) {
            console.error("Email sending error:", emailError);

            return res.status(200).json({
                success: true,
                message: "Message received! However, we couldn't send the confirmation email. Our team will contact you shortly.",
                emailError: true
            });
        }

    } catch (error) {
        console.error("Contact form error:", error);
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
