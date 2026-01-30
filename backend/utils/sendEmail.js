const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  console.log(`[EMAIL] Sending to: ${options.email}`);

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
    html: options.html || undefined,
  };

  if (options.attachments && options.attachments.length > 0) {
    mailOptions.attachments = options.attachments;
  }

  const info = await transporter.sendMail(mailOptions);
  console.log(`[EMAIL] ✓ Sent successfully to ${options.email}`);
  return info;
};

module.exports = sendEmail;
