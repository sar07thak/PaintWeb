const { Resend } = require("resend");

const sendEmail = async (options) => {
  console.log(`[SEND_EMAIL] Preparing to send email...`);
  console.log(`[SEND_EMAIL] To: ${options.email}`);
  console.log(`[SEND_EMAIL] Subject: ${options.subject}`);

  // Check if Resend API key is configured
  if (!process.env.RESEND_API_KEY) {
    console.error(`[SEND_EMAIL ERROR] RESEND_API_KEY is not set!`);
    throw new Error("Email configuration error: RESEND_API_KEY is not set");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  // Use verified domain email or Resend's default for testing
  const fromEmail = process.env.FROM_EMAIL || "onboarding@resend.dev";
  const fromName = process.env.STORE_NAME || "TanmayEnterprises";

  console.log(`[SEND_EMAIL] From: ${fromName} <${fromEmail}>`);

  try {
    console.log(`[SEND_EMAIL] Sending email via Resend API...`);

    const { data, error } = await resend.emails.send({
      from: `${fromName} <${fromEmail}>`,
      to: [options.email],
      subject: options.subject,
      html: options.html || options.message || "",
      text: options.message || "",
    });

    if (error) {
      console.error(`[SEND_EMAIL ERROR] Resend API error:`, error);
      throw new Error(error.message);
    }

    console.log(`[SEND_EMAIL] ✓ Email sent successfully!`);
    console.log(`[SEND_EMAIL] Email ID: ${data.id}`);
    return data;
  } catch (error) {
    console.error(`[SEND_EMAIL ERROR] Failed to send email!`);
    console.error(`[SEND_EMAIL ERROR] Error message: ${error.message}`);
    throw error;
  }
};

module.exports = sendEmail;
