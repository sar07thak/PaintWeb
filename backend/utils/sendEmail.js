const nodemailer = require("nodemailer");

const sendEmail = async (options) => {
  console.log(`[EMAIL] Sending to: ${options.email}`);
  console.log(`[EMAIL] Subject: ${options.subject}`);

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    throw new Error("GMAIL_USER or GMAIL_APP_PASSWORD is not set");
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Verify connection
    console.log(`[EMAIL] Verifying SMTP connection...`);
    await transporter.verify();
    console.log(`[EMAIL] ✓ SMTP connection verified`);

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
  } catch (error) {
    console.error(`[EMAIL ERROR] Failed to send email:`);
    console.error(`[EMAIL ERROR] Code: ${error.code}`);
    console.error(`[EMAIL ERROR] Message: ${error.message}`);
    console.error(`[EMAIL ERROR] Response: ${error.response}`);
    throw error;
  }
};

module.exports = sendEmail;
