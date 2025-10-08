const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_GMAIL,
        pass: process.env.SMTP_GMAIL_APP_PASSWORD,
      },
      tls: {
        rejectUnauthorized: false, // useful for dev; remove in production
      },
    });

    const mailOptions = {
      from: process.env.SMTP_GMAIL,
      to: options.email,
      subject: options.subject,
      text: options.message,
    };

    // Send email
    await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully");
  } catch (error) {
    console.error("❌ Error sending email:", error);
  }
};

module.exports = sendEmail;