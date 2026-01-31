const SibApiV3Sdk = require("sib-api-v3-sdk");

const sendEmail = async (options) => {
  console.log(`[EMAIL] Sending to: ${options.email}`);
  console.log(`[EMAIL] Subject: ${options.subject}`);

  if (!process.env.BREVO_API_KEY) {
    throw new Error("BREVO_API_KEY is not set in environment variables");
  }

  // Configure Brevo API
  const defaultClient = SibApiV3Sdk.ApiClient.instance;
  const apiKey = defaultClient.authentications["api-key"];
  apiKey.apiKey = process.env.BREVO_API_KEY;

  const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

  const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
  sendSmtpEmail.subject = options.subject;
  sendSmtpEmail.htmlContent = options.html || options.message;
  sendSmtpEmail.sender = {
    name: process.env.STORE_NAME || "Store",
    email: process.env.BREVO_SENDER_EMAIL || process.env.GMAIL_USER,
  };
  sendSmtpEmail.to = [{ email: options.email }];

  try {
    const data = await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log(`[EMAIL] ✓ Sent successfully! Message ID: ${data.messageId}`);
    return data;
  } catch (error) {
    console.error(`[EMAIL ERROR]`, error.response?.body || error.message);
    throw new Error(error.response?.body?.message || error.message);
  }
};

module.exports = sendEmail;
