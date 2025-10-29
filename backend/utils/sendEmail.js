const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  // Validate environment variables
  if (!process.env.SMTP_GMAIL || !process.env.SMTP_GMAIL_APP_PASSWORD) {
    throw new Error("SMTP configuration is missing. Please check your .env file");
  }

  console.log("📧 Attempting to send email to:", options.email);
  console.log("Using SMTP_GMAIL:", process.env.SMTP_GMAIL);
  console.log("SMTP_GMAIL_APP_PASSWORD length:", process.env.SMTP_GMAIL_APP_PASSWORD?.length);

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SMTP_GMAIL,
      pass: process.env.SMTP_GMAIL_APP_PASSWORD,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });

  // Verify transporter configuration
  try {
    await transporter.verify();
    console.log("✅ SMTP connection verified");
  } catch (verifyError) {
    console.error("❌ SMTP verification failed:", verifyError.message);
    throw new Error(`SMTP Configuration Error: ${verifyError.message}`);
  }

  const mailOptions = {
    from: process.env.SMTP_GMAIL,
    to: options.email,
    subject: options.subject,
    text: options.message,
  };

  // Send email - let errors propagate to caller
  await transporter.sendMail(mailOptions);
  console.log("✅ Email sent successfully to:", options.email);
};

module.exports = sendEmail;