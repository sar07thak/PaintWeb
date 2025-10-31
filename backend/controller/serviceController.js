const sendEmail = require("../utils/sendEmail");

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

        // Email content for customer
        const customerEmailContent = `
Dear ${name},

Thank you for booking our ${serviceName} service!

We have received your service request with the following details:

Service Type: ${serviceName}
${propertyType ? `Property Type: ${propertyType}` : ''}
${area ? `Area: ${area} sq. ft.` : ''}
${preferredDate ? `Preferred Start Date: ${new Date(preferredDate).toLocaleDateString()}` : ''}
${address ? `Address: ${address}` : ''}
${message ? `Additional Details: ${message}` : ''}

Our team will contact you within 24 hours at ${phone} to discuss your requirements and provide a detailed quotation.

Contact Information:
Phone: ${phone}
Email: ${email}

Thank you for choosing our services!

Best regards,
Tanmay Enterprises
Phone: +7906997598
Email: sarthak75220@gmail.com
        `;

        // Email content for admin/company
        const adminEmailContent = `
New Service Booking Received!

Customer Details:
Name: ${name}
Email: ${email}
Phone: ${phone}
${address ? `Address: ${address}` : ''}

Service Details:
Service Type: ${serviceName}
${propertyType ? `Property Type: ${propertyType}` : ''}
${area ? `Area: ${area} sq. ft.` : ''}
${preferredDate ? `Preferred Start Date: ${new Date(preferredDate).toLocaleDateString()}` : ''}

${message ? `Customer Message:\n${message}` : ''}

Please contact the customer at the earliest to confirm the booking.
        `;

        try {
            // Send email to customer
            await sendEmail({
                email: email,
                subject: `Service Booking Confirmation - ${serviceName}`,
                message: customerEmailContent
            });

            // Send notification to admin/company email
            await sendEmail({
                email: process.env.ADMIN_EMAIL || "sarthak75220@gmail.com",
                subject: `New Service Booking - ${serviceName}`,
                message: adminEmailContent
            });

            return res.status(200).json({
                success: true,
                message: "Service booked successfully! Confirmation email has been sent."
            });

        } catch (emailError) {
            console.error("Email sending error:", emailError);

            // Still return success as the booking was registered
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

        // Email content for customer
        const customerEmailContent = `
Dear ${name},

Thank you for contacting us!

We have received your message and our team will get back to you as soon as possible.

Your Message:
${message}

We typically respond within 24 hours.

Best regards,
Tanmay Enterprises
Phone: +7906997598
Email: sarthak75220@gmail.com
        `;

        // Email content for admin/company
        const adminEmailContent = `
New Contact Form Submission!

Customer Details:
Name: ${name}
Email: ${email}

Message:
${message}

Please respond to the customer at the earliest.
        `;

        try {
            // Send email to customer
            await sendEmail({
                email: email,
                subject: "Thank you for contacting us - Tanmay Enterprises",
                message: customerEmailContent
            });

            // Send notification to admin/company email
            await sendEmail({
                email: process.env.ADMIN_EMAIL || "sarthak75220@gmail.com",
                subject: `New Contact Form Submission from ${name}`,
                message: adminEmailContent
            });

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
