const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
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

  // Add attachments if provided
  if (options.attachments && options.attachments.length > 0) {
    mailOptions.attachments = options.attachments;
  }

  await transporter.sendMail(mailOptions);
  console.log("Email sent to:", options.email);
};

module.exports = sendEmail;
