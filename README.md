# Praveenraj Sivaraja — Freelancing Website

Interactive client-facing website for my freelance website design services:
website design for shops and small businesses, with hosting, domain, storage
and maintenance handled end to end — explained in simple, non-technical language.

## What's inside

- `index.html` — the full page: hero with tappable example websites
  (shop / clinic / salon), benefits, services, about, packages, process,
  FAQ and an enquiry form.
- `styles.css` — navy / teal / amber design, mobile-first.
- `script.js` — example tabs, the **Ask Buddy** chatbot, WhatsApp wiring
  and the enquiry form.

## Ask Buddy chatbot

A friendly assistant that answers basic client questions (services, packages,
pricing approach, timeline, ownership, what to provide) with quick-reply
buttons, then runs a guided enquiry flow — name, business, need, phone,
best time — and prepares a ready-to-send message. Detailed discussion is
always handled by me personally.

## Enabling WhatsApp (one line)

In `script.js`, set:

```js
const WHATSAPP_NUMBER = "9198XXXXXXXX"; // country code + number, digits only
```

Every WhatsApp button then opens a direct chat with a pre-filled message,
and enquiries are sent via WhatsApp. Until the number is set, WhatsApp
buttons open the chatbot and enquiries open the visitor's email instead —
no fake number is ever shown.

## Run / deploy

It's a static site — open `index.html` in a browser, or deploy with
GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

## Contact

- Email: praveenrajsivaraja@gmail.com
- Portfolio: https://praveenrajsivaraja.github.io/Portfolio/
- LinkedIn: https://www.linkedin.com/in/praveen-raj-sivaraja-325054119
