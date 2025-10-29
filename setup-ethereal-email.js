// Run this script to generate FREE test email credentials
// Command: node setup-ethereal-email.js

const nodemailer = require("nodemailer");

async function generateTestAccount() {
  try {
    console.log("🔧 Generating test email account...\n");

    // Generate test SMTP service account from ethereal.email
    const testAccount = await nodemailer.createTestAccount();

    console.log("✅ Test Email Account Created!\n");
    console.log("📧 Email:", testAccount.user);
    console.log("🔑 Password:", testAccount.pass);
    console.log("🌐 SMTP Host:", testAccount.smtp.host);
    console.log("🔌 SMTP Port:", testAccount.smtp.port);
    console.log("\n📝 Copy these credentials to your .env file:\n");
    console.log(`SMTP_SERVICE=ethereal`);
    console.log(`SMTP_HOST=${testAccount.smtp.host}`);
    console.log(`SMTP_PORT=${testAccount.smtp.port}`);
    console.log(`SMTP_USER=${testAccount.user}`);
    console.log(`SMTP_PASSWORD=${testAccount.pass}`);
    console.log("\n⚠️  Note: Emails won't actually be sent, but you can view them at:");
    console.log("🔗 https://ethereal.email/messages\n");

  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

generateTestAccount();
