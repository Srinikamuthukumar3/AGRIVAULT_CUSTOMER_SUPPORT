# AGRIVAULT by OHMIES — Customer Support Website

A focused, single-page Help Center / Customer Support site for AGRIVAULT (IoT-enabled, solar-powered smart mini cold storage). Built with plain HTML, CSS, and JavaScript for easy deployment on GitHub Pages.

## Files

```
AGRIVAULT_CUSTOMER_SUPPORT/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## What's included

- Hero section with a **working search bar** (searches help topics by keyword)
- 7 help categories (Getting Started, Device & Connectivity, Sensors & Hardware, Cooling System, Solar & Power, Alerts & Notifications, General Support)
- Accordion **FAQ** section
- **Quick Help** one-click buttons with instant troubleshooting answers
- A fully functional **support request form** that emails you via EmailJS
- Auto-generated reference ID (e.g. `AGR-4F7QX2`) shown after a successful submission
- Mobile / tablet / desktop responsive layout

## EmailJS — already configured

This site ships pre-configured to send support requests to **reachohmies@gmail.com** using an EmailJS account that was already set up (service: "AGRIVAULT Support", template: "Contact Us"). You can deploy it as-is and it will work.

The three values live at the top of `script.js`:

```js
const EMAILJS_PUBLIC_KEY  = "JyTMuUQz4o9oPYCWo";
const EMAILJS_SERVICE_ID  = "service_7fad1o9";
const EMAILJS_TEMPLATE_ID = "template_19t4u6l";
```

The **Public Key** is safe to expose in frontend code — that's how EmailJS is designed to work. Never put your **Private Key** in this file or anywhere in the repo.

### Template variables used

The form sends these variables to your EmailJS template — make sure your template (Contact Us) references them with `{{variable_name}}`:

| Variable | Description |
|---|---|
| `from_name` | Customer's full name |
| `from_email` | Customer's email address |
| `phone` | Phone number (or "Not provided") |
| `request_type` | Selected issue category |
| `subject` | Subject line |
| `message` | Full issue description |
| `reference_id` | Auto-generated reference, e.g. `AGR-4F7QX2` |
| `to_email` | Destination address (reachohmies@gmail.com) |

In the EmailJS template editor, set the **To Email** field to `{{to_email}}` (or hard-code `reachohmies@gmail.com`), and build the email body using the variables above.

## Setting this up from scratch (if you ever need a new EmailJS account)

1. **Create an account** — go to [emailjs.com](https://www.emailjs.com) and sign up.
2. **Add an email service** — in the dashboard, go to **Email Services → Add New Service**, choose Gmail (or your provider), and connect the `reachohmies@gmail.com` inbox. Copy the generated **Service ID**.
3. **Create a template** — go to **Email Templates → Create New Template**. Add the variables listed above using `{{variable_name}}` syntax in the subject/body, and set the recipient to `{{to_email}}`. Copy the **Template ID**.
4. **Get your Public Key** — go to **Account → General**, and copy the **Public Key** (do not use the Private Key).
5. **Paste the three values** into `script.js`:
   ```js
   const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
   const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
   const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
   ```
6. **Test the form** — open `index.html` locally (or after deploying), fill out the Contact Support form, and submit. Check the `reachohmies@gmail.com` inbox for the email. EmailJS's free tier includes a request quota shown on your dashboard.

## Deploying to GitHub Pages

1. Create a new GitHub repository (or reuse an existing one) and push these four files to it.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.
5. GitHub will publish the site at `https://<your-username>.github.io/<repo-name>/` within a minute or two.
6. Revisit the live URL and test the search bar, FAQ accordion, quick help buttons, and the support form end-to-end.

## Notes

- No backend or database is required — the reference ID is generated in the browser for display purposes only.
- All navigation links smooth-scroll to their section on the same page; there are no separate dashboard, analytics, or monitoring pages by design — this is a support/help-center site only.
