const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  console.log(`[SEND_EMAIL] Preparing to send email...`);
  console.log(`[SEND_EMAIL] To: ${options.email}`);
  console.log(`[SEND_EMAIL] Subject: ${options.subject}`);

  // Check if email credentials are configured
  if (!process.env.GMAIL_USER) {
    console.error(`[SEND_EMAIL ERROR] GMAIL_USER is not set!`);
    throw new Error("Email configuration error: GMAIL_USER is not set");
  }
  if (!process.env.GMAIL_APP_PASSWORD) {
    console.error(`[SEND_EMAIL ERROR] GMAIL_APP_PASSWORD is not set!`);
    throw new Error("Email configuration error: GMAIL_APP_PASSWORD is not set");
  }

  console.log(`[SEND_EMAIL] Using Gmail account: ${process.env.GMAIL_USER}`);

  // Try port 587 with STARTTLS (sometimes works better on cloud platforms)
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // use STARTTLS
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
    tls: {
      rejectUnauthorized: false
    },
    connectionTimeout: 120000, // 2 minutes
    greetingTimeout: 60000,
    socketTimeout: 120000,
  });

  const mailOptions = {
    from: `${process.env.STORE_NAME || "Store"} <${process.env.GMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    text: options.message || "",
    html: options.html || undefined,
  };

  // Add attachments if provided
  if (options.attachments && options.attachments.length > 0) {
    mailOptions.attachments = options.attachments;
    console.log(`[SEND_EMAIL] Attachments: ${options.attachments.length} file(s)`);
  }

  try {
    console.log(`[SEND_EMAIL] Sending email via Gmail SMTP (port 587)...`);
    const info = await transporter.sendMail(mailOptions);
    console.log(`[SEND_EMAIL] ✓ Email sent successfully!`);
    console.log(`[SEND_EMAIL] Message ID: ${info.messageId}`);
    console.log(`[SEND_EMAIL] Response: ${info.response}`);
    return info;
  } catch (error) {
    console.error(`[SEND_EMAIL ERROR] Failed to send email!`);
    console.error(`[SEND_EMAIL ERROR] Error code: ${error.code || 'N/A'}`);
    console.error(`[SEND_EMAIL ERROR] Error message: ${error.message}`);
    if (error.code === 'EAUTH') {
      console.error(`[SEND_EMAIL ERROR] Authentication failed! Check GMAIL_USER and GMAIL_APP_PASSWORD`);
    }
    if (error.code === 'ETIMEDOUT') {
      console.error(`[SEND_EMAIL ERROR] Connection timeout - Render free tier may block SMTP`);
      console.error(`[SEND_EMAIL ERROR] Consider using Resend, SendGrid, or upgrading Render`);
    }
    throw error;
  }
};

module.exports = sendEmail;
