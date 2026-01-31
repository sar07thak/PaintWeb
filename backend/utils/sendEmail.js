const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  console.log(`[EMAIL] Sending to: ${options.email}`);
  console.log(`[EMAIL] Subject: ${options.subject}`);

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
  console.log(`[EMAIL] ✓ Sent successfully! Message ID: ${info.messageId}`);
  return info;
};

module.exports = sendEmail;
