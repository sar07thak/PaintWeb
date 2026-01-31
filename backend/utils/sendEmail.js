const Mailjet = require("node-mailjet");

const sendEmail = async (options) => {
  console.log(`[EMAIL] Sending to: ${options.email}`);
  console.log(`[EMAIL] Subject: ${options.subject}`);

  if (!process.env.MAILJET_API_KEY || !process.env.MAILJET_SECRET_KEY) {
    throw new Error("MAILJET_API_KEY or MAILJET_SECRET_KEY is not set");
  }

  const mailjet = Mailjet.apiConnect(
    process.env.MAILJET_API_KEY,
    process.env.MAILJET_SECRET_KEY
  );

  const result = await mailjet.post("send", { version: "v3.1" }).request({
    Messages: [
      {
        From: {
          Email: process.env.MAILJET_SENDER_EMAIL,
          Name: process.env.STORE_NAME || "Store",
        },
        To: [
          {
            Email: options.email,
          },
        ],
        Subject: options.subject,
        HTMLPart: options.html || options.message,
        TextPart: options.message || "",
      },
    ],
  });

  const status = result.body.Messages[0].Status;
  if (status === "success") {
    console.log(`[EMAIL] ✓ Sent successfully! ID: ${result.body.Messages[0].To[0].MessageID}`);
    return result.body;
  } else {
    throw new Error(`Email failed with status: ${status}`);
  }
};

module.exports = sendEmail;
