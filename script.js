/* ============================================================
   Praveenraj Sivaraja — Freelancing Website
   ------------------------------------------------------------
   IMPORTANT: Set the WhatsApp number below (country code +
   number, digits only, e.g. "9198XXXXXXXX") and every WhatsApp
   button on the site starts working. Until then, WhatsApp
   buttons open the Buddy chatbot to collect the client's
   details instead. No fake number is ever shown.
   ============================================================ */
const WHATSAPP_NUMBER = "";
const CONTACT_EMAIL = "praveenrajsivaraja@gmail.com";

/* ---------- Example website tabs ---------- */
const EXAMPLES = {
  shop: {
    url: "yourshop.com",
    kicker: "Dry fruits & spices · Chennai",
    title: "Fresh dry fruits, delivered to your home",
    text: "See our full price list, order on WhatsApp, and get same-day delivery in your area.",
    chips: ["Almonds ₹—/kg", "Cashews", "Dates", "Spices", "Combo packs"],
    cta: "💬 Order on WhatsApp"
  },
  clinic: {
    url: "yourclinic.com",
    kicker: "Dental clinic · Nerkundram",
    title: "Gentle dental care for your whole family",
    text: "Treatments, doctor timings and fees — everything clear before you visit. Book your appointment in one tap.",
    chips: ["Cleaning", "Braces", "Implants", "Kids dentistry"],
    cta: "📅 Book appointment"
  },
  salon: {
    url: "yoursalon.com",
    kicker: "Hair & beauty salon",
    title: "Look your best, every day",
    text: "Services with prices, latest styles in our gallery, and easy booking on WhatsApp.",
    chips: ["Haircut", "Bridal makeup", "Facial", "Hair spa"],
    cta: "💬 Book on WhatsApp"
  }
};

const mock = document.getElementById("exampleMock");
function renderExample(key) {
  const e = EXAMPLES[key];
  mock.innerHTML =
    '<div class="browser-bar"><i></i><i></i><i></i><span>🔒 ' + e.url + "</span></div>" +
    '<div class="mock-body"><p class="mock-kicker">' + e.kicker + "</p><h3>" + e.title +
    "</h3><p>" + e.text + '</p><div class="mock-chips">' +
    e.chips.map(c => "<span>" + c + "</span>").join("") +
    '</div><span class="mock-cta">' + e.cta + "</span></div>";
  document.querySelectorAll("[data-example]").forEach(b =>
    b.setAttribute("aria-selected", String(b.dataset.example === key)));
}
document.querySelectorAll("[data-example]").forEach(b =>
  b.addEventListener("click", () => renderExample(b.dataset.example)));
renderExample("shop");

/* ---------- WhatsApp helpers ---------- */
function whatsappLink(message) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}
function sendEnquiry(summary) {
  if (WHATSAPP_NUMBER) {
    window.open(whatsappLink(summary), "_blank", "noopener");
  } else {
    window.location.href =
      "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent("Website enquiry") +
      "&body=" + encodeURIComponent(summary);
  }
}

/* ---------- Chatbot ---------- */
const panel = document.getElementById("chatPanel");
const body = document.getElementById("chatBody");
const quick = document.getElementById("chatQuick");
const form = document.getElementById("chatForm");
const input = document.getElementById("chatInput");
const fab = document.getElementById("chatFab");
let greeted = false;
let enquiry = null; // guided flow state

const QUICK_MAIN = ["What do you do?", "How can you help my business?", "Packages & price?", "How long does it take?", "I want a website"];

function addMsg(text, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
  return div;
}
function setQuick(options) {
  quick.innerHTML = "";
  (options || []).forEach(label => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.addEventListener("click", () => handleUser(label));
    quick.appendChild(b);
  });
}
function botSay(text, options) {
  addMsg(text, "bot");
  setQuick(options === undefined ? QUICK_MAIN : options);
}

function openChat(firstMessage) {
  panel.hidden = false;
  fab.hidden = true;
  if (!greeted) {
    greeted = true;
    botSay("Vanakkam! 🙏 I'm Buddy, Praveen's assistant.\n\nPraveen designs websites for shops and small businesses. I can answer basic questions quickly — for detailed discussion, Praveen will talk to you personally.\n\nWhat would you like to know?");
  }
  if (firstMessage) handleUser(firstMessage);
  input.focus();
}
function closeChat() {
  panel.hidden = true;
  fab.hidden = false;
}
fab.addEventListener("click", () => openChat());
document.getElementById("chatClose").addEventListener("click", closeChat);
document.querySelectorAll("[data-open-chat]").forEach(b =>
  b.addEventListener("click", () => openChat(b.dataset.openChat || undefined)));
document.querySelectorAll("[data-package]").forEach(b =>
  b.addEventListener("click", () => openChat("Tell me about the " + b.dataset.package + " package")));
document.querySelectorAll("[data-whatsapp]").forEach(b =>
  b.addEventListener("click", () => {
    if (WHATSAPP_NUMBER) {
      window.open(whatsappLink("Hello Praveen, I saw your website. I want a website for my business."), "_blank", "noopener");
    } else {
      openChat("I want to chat on WhatsApp");
    }
  }));

/* Guided enquiry flow */
const FLOW = [
  { key: "name", ask: "Great, let's start! 😊 What is your name?" },
  { key: "business", ask: "Nice to meet you, {name}. What is your business? (e.g. dry fruits shop in Nerkundram)" },
  { key: "need", ask: "What do you need most?", options: ["A new website", "Improve my existing website", "Domain / hosting help", "Maintenance / fixes", "Complete package — everything", "Not sure, guide me"] },
  { key: "phone", ask: "Your phone / WhatsApp number, so Praveen can contact you?" },
  { key: "time", ask: "Best time for Praveen to contact you?", options: ["Any time", "Morning", "Afternoon", "Evening"] }
];
function startEnquiry(prefillNeed) {
  enquiry = { step: 0, data: {} };
  if (prefillNeed) enquiry.data.need = prefillNeed;
  askFlow();
}
function askFlow() {
  const step = FLOW[enquiry.step];
  if (!step) return finishEnquiry();
  if (step.key === "need" && enquiry.data.need) { enquiry.step++; return askFlow(); }
  botSay(step.ask.replace("{name}", enquiry.data.name || "there"), step.options || []);
}
function finishEnquiry() {
  const d = enquiry.data;
  enquiry = null;
  const summary =
    "Hello Praveen, I saw your website and I am interested.\n" +
    "Name: " + d.name + "\nBusiness: " + d.business + "\nI need: " + d.need +
    "\nMy number: " + d.phone + "\nBest time: " + d.time;
  botSay("Thank you, " + d.name + "! 🙏\n\nHere is your enquiry:\n" + summary +
    "\n\nTap below to send it to Praveen" + (WHATSAPP_NUMBER ? " on WhatsApp" : " by email") +
    " — he will reply personally. The first discussion is free, with no pressure.",
    ["Send my enquiry ✓", "Ask another question"]);
  panel.dataset.pendingSummary = summary;
}

/* Knowledge base — simple layman answers, no invented prices */
function answer(q) {
  const s = q.toLowerCase();
  if (/(whatsapp|chat with|call|phone number|contact)/.test(s))
    return WHATSAPP_NUMBER
      ? "You can chat with Praveen directly on WhatsApp — tap any green WhatsApp button on this page. Or tell me your details here and he will contact you."
      : "Praveen will contact you personally. Share your name, business and number here (tap “I want a website”), or email him at " + CONTACT_EMAIL + ".";
  if (/(package|price|cost|charge|rate|how much|fees|budget)/.test(s))
    return "There are 4 packages:\n• Small Help — one task at a time\n• Starter Website — one beautiful page\n• Business Website — full website with all pages\n• Complete Package — domain, hosting, storage, website and maintenance, everything handled\n\nPrices are not fixed because every business is different. First discussion is free, then Praveen gives one clear quote before any work begins. Domain/hosting yearly charges are at actual cost, in your name — like shop rent.\n\nShall I take your details for a free discussion?";
  if (/(how long|timeline|days|duration|when.*ready|delivery)/.test(s))
    return "A simple website is usually ready within a few days to a couple of weeks, depending on size. Praveen confirms the exact delivery date in your quote before starting — no open-ended waiting.";
  if (/(domain|address|\.com)/.test(s))
    return "A domain is your business address on the internet — like yourshop.com. Praveen registers it in YOUR name, so it always belongs to you. It has a small yearly charge, paid at actual cost.";
  if (/(hosting|server|online 24|always open)/.test(s))
    return "Hosting is the place your website lives — like the space for your shop, but on the internet. Praveen sets it up so your website stays open 24 hours, and the account is in your name.";
  if (/(storage|photos|files|backup)/.test(s))
    return "Storage is safe space for your photos, product pictures and files. Praveen organises it and keeps backups, so nothing is lost.";
  if (/(maintenance|fix|broken|update|support|problem)/.test(s))
    return "With maintenance, updates and fixes are handled for you — price changes, new photos, small problems. One call or message is enough; you don't need to find a new person each time.";
  if (/(own|ownership|belong|my name|transfer)/.test(s))
    return "Everything belongs to you. Domain, hosting and storage accounts are registered in your name from day one. If you ever move to someone else, your website goes with you.";
  if (/(provide|need from me|logo|content|details.*give)/.test(s))
    return "Very little: your business name, what you sell, contact details, and photos if you have them. No logo or photos? No problem — Praveen will guide you.";
  if (/(experience|who are you|who is praveen|about|trust|years)/.test(s))
    return "Praveenraj Sivaraja is a website designer and developer in Chennai with 6+ years of experience building software for companies, including in healthcare — work where accuracy matters every day. You deal directly with him, and he explains everything in simple words.";
  if (/(where|location|chennai|area|remote|visit)/.test(s))
    return "Praveen is based in Chennai and works with businesses nearby and remotely. Most discussion happens on call/WhatsApp, so distance is not a problem.";
  if (/(help my business|benefit|why.*website|customers|google|grow)/.test(s))
    return "A website helps your business in simple ways:\n• Customers find you on Google\n• They message you on WhatsApp in one tap\n• They see your products, services and prices before calling\n• Your business looks established and trustworthy\n• Your shop is open online 24 hours\n\nTell me about your business and Praveen will suggest what fits you best.";
  if (/(what do you do|services|offer|do you do)/.test(s))
    return "Praveen's main work is designing websites for shops and small businesses — beautiful, mobile-friendly, with WhatsApp and call buttons.\n\nHe also handles everything around it: domain (your internet address), hosting (where the website lives), storage (safe space for photos/files) and maintenance (updates and fixes).\n\nYou can take one small service, or the complete package.";
  if (/(technical|don't know|dont know|no knowledge|computer)/.test(s))
    return "That's completely fine — most clients don't know anything technical. Praveen handles all of it and explains in simple words. You only talk about your business.";
  if (/(send my enquiry)/.test(s)) return null; // handled by caller
  return "Good question! For that, Praveen himself is the best person to answer — I only handle basic details.\n\nShare your name, business and number (tap “I want a website”) and he will reply personally. Or email " + CONTACT_EMAIL + ".";
}

function handleUser(text) {
  addMsg(text, "user");
  setQuick([]);
  setTimeout(() => {
    if (enquiry) {
      const step = FLOW[enquiry.step];
      enquiry.data[step.key] = text.trim();
      enquiry.step++;
      askFlow();
      return;
    }
    const s = text.toLowerCase();
    if (s.includes("send my enquiry") && panel.dataset.pendingSummary) {
      sendEnquiry(panel.dataset.pendingSummary);
      botSay("Opening it for you — just press send there. Praveen will reply personally. Thank you! 🙏");
      return;
    }
    if (/(i want a website|start|enquiry|interested|book|free discussion|yes)/.test(s) && !s.includes("?")) {
      startEnquiry();
      return;
    }
    const pkg = ["small help", "starter", "business website", "complete package"].find(p => s.includes(p));
    if (pkg && s.includes("package")) {
      botSay(answer("packages") + "\n\nYou asked about the " + text.replace(/^Tell me about the | package$/g, "") + " — shall I take your details so Praveen can discuss it with you?",
        ["I want a website", "Packages & price?", "Ask another question"]);
      return;
    }
    if (s.includes("ask another question")) {
      botSay("Of course! What would you like to know?");
      return;
    }
    botSay(answer(text));
  }, 350);
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  handleUser(text);
});

/* ---------- Enquiry form ---------- */
document.getElementById("enquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const summary =
    "Hello Praveen, I saw your website and I am interested.\n" +
    "Name: " + f.get("name") + "\nBusiness: " + f.get("business") +
    "\nI need: " + f.get("need") + "\nMy number: " + f.get("phone") +
    "\nBest time: " + f.get("time");
  sendEnquiry(summary);
  document.getElementById("formNote").textContent =
    "Opening " + (WHATSAPP_NUMBER ? "WhatsApp" : "your email") + " with your details filled in — just press send. Praveen will reply personally. 🙏";
});
