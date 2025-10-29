# Gmail SMTP Configuration Guide

## Problem
The forgot password feature is failing because the Gmail App Password is not properly configured.

## Solution

### Option 1: Generate Gmail App Password (Recommended)

1. **Enable 2-Step Verification** (if not already enabled)
   - Go to https://myaccount.google.com/security
   - Under "Signing in to Google", enable "2-Step Verification"
   - Follow the setup wizard

2. **Generate App Password**
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" as the app
   - Select "Other (Custom name)" as the device
   - Enter "PaintWeb" or any name
   - Click "Generate"
   - Google will show you a 16-character password (like: `abcd efgh ijkl mnop`)

3. **Update .env file**
   ```env
   SMTP_GMAIL_APP_PASSWORD="abcdefghijklmnop"
   ```
   Note: Remove spaces when copying the password

4. **Restart your backend server** to pick up the new environment variable

### Option 2: Use Alternative Email Service (If Gmail doesn't work)

If you're having issues with Gmail, you can use alternative services:

#### Using Mailtrap (for testing)
```env
SMTP_SERVICE=smtp.mailtrap.io
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your_mailtrap_username
SMTP_PASSWORD=your_mailtrap_password
```

#### Using SendGrid
```env
SMTP_SERVICE=smtp.sendgrid.net
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your_sendgrid_api_key
```

## Testing

After updating the configuration:

1. Restart your backend server
2. Go to http://localhost:5173/forgotpassword
3. Enter your registered email
4. Check for errors in the backend console
5. Check your email inbox (and spam folder)

## Common Issues

### "Invalid credentials" error
- Make sure you're using the App Password, not your regular Gmail password
- Ensure 2-Step Verification is enabled
- Remove any spaces from the app password

### "Less secure app access" error
- Gmail no longer supports this. You must use App Passwords with 2FA

### Backend not picking up .env changes
- Make sure to restart your backend server after changing .env
- Check for syntax errors in the .env file (no spaces around =)

## Current Configuration

Your `.env` currently has:
```
SMTP_GMAIL=sarthak75220@gmail.com
SMTP_GMAIL_APP_PASSWORD="paint123"
```

The password "paint123" is not a valid Gmail App Password. Please follow Option 1 above to generate a proper app password.
