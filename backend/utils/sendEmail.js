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

  // Use explicit SMTP settings for better compatibility with cloud platforms
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true, // use SSL
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
    connectionTimeout: 60000, // 60 seconds
    greetingTimeout: 30000,
    socketTimeout: 60000,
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
    console.log(`[SEND_EMAIL] Sending email via Gmail...`);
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
      console.error(`[SEND_EMAIL ERROR] Make sure you're using an App Password, not your regular Gmail password`);
    }
    throw error;
  }
};

module.exports = sendEmail;
