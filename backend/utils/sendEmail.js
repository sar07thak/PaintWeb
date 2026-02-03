const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  console.log(`[EMAIL] Sending to: ${options.email}`);
  console.log(`[EMAIL] Subject: ${options.subject}`);

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    throw new Error("GMAIL_USER or GMAIL_APP_PASSWORD is not set");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const mailOptions = {
    from: `${process.env.STORE_NAME || "Store"} <${process.env.GMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    text: options.message || "",
    html: options.html || options.message,
  };

  const info = await transporter.sendMail(mailOptions);

  console.log(`[EMAIL] ✓ Sent successfully! ID: ${info.messageId}`);
  return info;
};

module.exports = sendEmail;
