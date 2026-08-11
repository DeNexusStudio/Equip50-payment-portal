# Equip50 Payment Portal

A focused payment portal built with HTML, CSS and vanilla JavaScript.

## Flow
Personal Information → Contribution Amount → Payment Method → Payment Record/Receipt

### Engagement
A dropdown on the first page:
- Sponsorship
- Partnership

### Contribution amount
A dropdown:
- ₦100,000
- ₦200,000
- ₦500,000
- Custom Amount

### Payment methods
- Pay Online with Flutterwave
- Bank Transfer with copyable account number

### Payment record
Includes:
- Equip50 logo
- Contributor/payment details
- Reference
- Amount
- Status
- Print receipt
- Download receipt
- Two compact plain buttons:
  - Complete Sponsorship Form
  - Complete Partnership Form

The two form buttons use Google Form URL placeholders in `js/main.js`.

### Footer
Copyright only. No contact details, social media, address or navigation.

## Configure
Edit `js/main.js` and replace:
- YOUR_FLUTTERWAVE_PUBLIC_KEY
- YOUR_SPONSORSHIP_GOOGLE_FORM_URL
- YOUR_PARTNERSHIP_GOOGLE_FORM_URL
- YOUR BANK NAME
- Account name/number
- Transfer instructions

## Security
This project intentionally has no custom backend. `sessionStorage` is temporary client-side state only. Do not put a Flutterwave secret key in frontend code. Production payment confirmation should be verified server-side before treating a transaction as final.
