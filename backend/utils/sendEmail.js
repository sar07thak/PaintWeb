const { Resend } = require("resend");

const sendEmail = async (options) => {
  // Without verified domain, can only send to owner email
  const recipientEmail = process.env.OWNER_EMAIL;

  console.log(`[EMAIL] Sending to: ${recipientEmail}`);
  console.log(`[EMAIL] Original recipient: ${options.email}`);
  console.log(`[EMAIL] Subject: ${options.subject}`);

  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not set");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { data, error } = await resend.emails.send({
    from: `${process.env.STORE_NAME || "Store"} <onboarding@resend.dev>`,
    to: [recipientEmail],
    subject: `[For: ${options.email}] ${options.subject}`,
    html: options.html || options.message,
    text: options.message || "",
  });

  if (error) {
    console.error(`[EMAIL ERROR]`, error);
    throw new Error(error.message);
  }

  console.log(`[EMAIL] ✓ Sent successfully! ID: ${data.id}`);
  return data;
};

module.exports = sendEmail;
