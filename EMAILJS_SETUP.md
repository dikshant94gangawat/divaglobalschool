# 📧 EmailJS Setup Guide for Diva Global School

This guide will help you set up EmailJS to enable real email sending from your school's contact form.

## 📋 Prerequisites

- A Gmail account for your school (recommended: divaglobalschool@gmail.com)
- Internet connection
- 5-10 minutes of setup time

## 🚀 Step-by-Step Setup

### Step 1: Create EmailJS Account

1. Go to [EmailJS Website](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Use your school's email address for registration
4. Verify your email address

### Step 2: Connect Email Service

1. **Login to EmailJS Dashboard**
2. **Go to "Email Services"** in the left sidebar
3. **Click "Add New Service"**
4. **Choose "Gmail"** as your email service
5. **Click "Connect Account"**
6. **Authorize EmailJS** to access your Gmail account
7. **Copy the Service ID** (looks like: `service_xxxxxxx`)

### Step 3: Create Email Template

1. **Go to "Email Templates"** in the left sidebar
2. **Click "Create New Template"**
3. **Use this template content:**

```
Subject: New Admission Inquiry - {{student_name}}

Dear Diva Global School Team,

You have received a new admission inquiry through your website.

Student Details:
- Student Name: {{student_name}}
- Parent Name: {{parent_name}}
- Email: {{from_email}}
- Phone: {{phone}}
- Class Interested: {{class_interested}}

Message:
{{message}}

Please respond to this inquiry within 24 hours.

Best regards,
Diva Global School Website
```

4. **Set the following settings:**
   - **From Email:** Your school email (divaglobalschool@gmail.com)
   - **From Name:** Diva Global School
   - **Subject:** New Admission Inquiry - {{student_name}}
   - **Reply To:** {{reply_to}}

5. **Save the template** and **copy the Template ID** (looks like: `template_xxxxxxx`)

### Step 4: Get Public Key

1. **Go to "Account"** in the left sidebar
2. **Find "Public Key"** section
3. **Copy your Public Key** (looks like: `xxxxxxxxxxxxxxx`)

### Step 5: Configure Your Website

1. **Open `script.js`** in your website files
2. **Find the `EMAILJS_CONFIG` section** (around line 263)
3. **Replace the placeholder values:**

```javascript
const EMAILJS_CONFIG = {
    SERVICE_ID: 'service_xxxxxxx',      // Your Gmail service ID
    TEMPLATE_ID: 'template_xxxxxxx',    // Your template ID
    PUBLIC_KEY: 'xxxxxxxxxxxxxxx'       // Your public key
};
```

### Step 6: Test the Form

1. **Open your website** in a browser
2. **Fill out the inquiry form** with test data
3. **Submit the form**
4. **Check your school email** for the inquiry

## 📧 Email Template Variables

Your template will automatically populate these variables:

- `{{student_name}}` - Student's name from form
- `{{parent_name}}` - Parent's name from form
- `{{from_email}}` - Sender's email address
- `{{phone}}` - Phone number from form
- `{{class_interested}}` - Selected class
- `{{message}}` - Additional message
- `{{reply_to}}` - Automatically set to sender's email

## 🔧 Troubleshooting

### Form Not Sending Emails

1. **Check browser console** for error messages
2. **Verify all IDs** in the configuration match your EmailJS dashboard
3. **Ensure internet connection** is stable
4. **Check EmailJS account limits** (free tier: 200 emails/month)

### Emails Going to Spam

1. **Add your domain** to EmailJS account
2. **Set up SPF records** (ask your hosting provider)
3. **Use school email domain** for better deliverability

### Rate Limiting

- **Free tier:** 200 emails/month
- **Upgrade to paid plan** for more emails
- **Consider using multiple templates** for different purposes

## 💡 Best Practices

1. **Test thoroughly** before going live
2. **Set up email notifications** to multiple school staff
3. **Create auto-reply template** to acknowledge receipt
4. **Monitor usage** to avoid hitting limits
5. **Keep credentials secure** - don't share publicly

## 🆘 Support

If you need help:

1. **EmailJS Documentation:** https://www.emailjs.com/docs/
2. **EmailJS Support:** support@emailjs.com
3. **Check browser console** for error messages

## 🔐 Security Notes

- **Never share your private keys**
- **Use environment variables** for production
- **Monitor your EmailJS dashboard** for unusual activity
- **Set up email filters** to organize inquiries

---

**✅ Once configured, your contact form will automatically send inquiry emails to divaglobalschool@gmail.com!** 