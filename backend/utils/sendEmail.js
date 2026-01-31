const sendEmail = async (options) => {
  console.log(`[EMAIL] Sending to: ${options.email}`);
  console.log(`[EMAIL] Subject: ${options.subject}`);

  if (!process.env.ELASTICEMAIL_API_KEY) {
    throw new Error("ELASTICEMAIL_API_KEY is not set");
  }

  const params = new URLSearchParams({
    apikey: process.env.ELASTICEMAIL_API_KEY,
    from: process.env.ELASTICEMAIL_SENDER || process.env.OWNER_EMAIL,
    fromName: process.env.STORE_NAME || "Store",
    to: options.email,
    subject: options.subject,
    bodyHtml: options.html || options.message,
    bodyText: options.message || "",
  });

  const response = await fetch(
    "https://api.elasticemail.com/v2/email/send",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    }
  );

  const data = await response.json();

  if (!data.success) {
    console.error(`[EMAIL ERROR]`, data);
    throw new Error(data.error || "Failed to send email");
  }

  console.log(`[EMAIL] ✓ Sent successfully! Transaction ID: ${data.data.transactionid}`);
  return data;
};

module.exports = sendEmail;
