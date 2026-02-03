const Mailjet = require("node-mailjet");

const sendEmail = async (options) => {
  console.log(`[EMAIL] Sending to: ${options.email}`);
  console.log(`[EMAIL] Subject: ${options.subject}`);

  if (!process.env.MAILJET_API_KEY || !process.env.MAILJET_SECRET_KEY) {
    throw new Error("MAILJET_API_KEY or MAILJET_SECRET_KEY is not set");
  }

  if (!process.env.SENDER_EMAIL) {
    throw new Error("SENDER_EMAIL is not set");
  }

  try {
    const mailjet = Mailjet.apiConnect(
      process.env.MAILJET_API_KEY,
      process.env.MAILJET_SECRET_KEY
    );

    const result = await mailjet.post("send", { version: "v3.1" }).request({
      Messages: [
        {
          From: {
            Email: process.env.SENDER_EMAIL,
            Name: process.env.STORE_NAME || "Store",
          },
          To: [
            {
              Email: options.email,
            },
          ],
          Subject: options.subject,
          TextPart: options.message || "",
          HTMLPart: options.html || options.message,
        },
      ],
    });

    console.log(`[EMAIL] ✓ Sent successfully! Status: ${result.body.Messages[0].Status}`);
    return result.body;
  } catch (error) {
    console.error(`[EMAIL ERROR] Failed to send email:`);
    console.error(`[EMAIL ERROR] Status: ${error.statusCode}`);
    console.error(`[EMAIL ERROR] Message: ${error.message}`);
    throw error;
  }
};

module.exports = sendEmail;
