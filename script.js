/* =========================================================
   AGRIVAULT by OHMIES — Customer Support
   ========================================================= */

/* ---------- EmailJS configuration ----------
   Replace only if you create your own EmailJS account.
   These are already live for AGRIVAULT by OHMIES. */
const EMAILJS_PUBLIC_KEY  = "JyTMuUQz4o9oPYCWo";
const EMAILJS_SERVICE_ID  = "service_7fad1o9";
const EMAILJS_TEMPLATE_ID = "template_19t4u6l";

if (window.emailjs) {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

/* ---------- Mobile nav ---------- */
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});
mainNav.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Guide content (real step-by-step answers) ---------- */
const GUIDES = {
  "getting-started": {
    name: "Getting Started",
    topics: [
      { id: "setup", title: "Setting up AGRIVAULT", keywords: "setup set up install unbox start",
        steps: ["Unbox the AGRIVAULT unit and place it in a shaded, well-ventilated spot.", "Connect it to power, or position the solar panel in direct sunlight to begin charging the battery.", "Download the AGRIVAULT app and create an account.", "Follow the in-app guided setup to power on and register your unit."] },
      { id: "connect", title: "Connecting the system", keywords: "connect connecting pair pairing",
        steps: ["Open the AGRIVAULT app and tap \"Add Device.\"", "Hold the power button on the unit for 3 seconds until the status light blinks blue — this is pairing mode.", "Select your unit from the list in the app.", "Enter your Wi‑Fi network name and password when prompted."] },
      { id: "config", title: "First-time configuration", keywords: "configuration configure first time",
        steps: ["After pairing, name your unit and select its storage type (e.g. leafy greens, root vegetables).", "Set your preferred temperature and humidity range in the app.", "Enable notifications so you receive alerts.", "Let the unit run for 15–20 minutes to stabilize before loading produce."] },
      { id: "basics", title: "Understanding the basic system", keywords: "basics overview how it works",
        steps: ["AGRIVAULT uses IoT sensors to continuously track temperature and humidity inside the unit.", "A solar panel and battery keep it running even without grid power.", "The app shows current conditions and sends alerts if something needs attention.", "The system runs automatically — no manual adjustment is needed under normal use."] },
    ]
  },
  "connectivity": {
    name: "Device & Connectivity",
    topics: [
      { id: "not-connecting", title: "Device not connecting", keywords: "device not connecting pairing fail",
        steps: ["Make sure the unit is powered on and the status light is active.", "Confirm you're entering the correct Wi‑Fi password.", "Move the unit within range of your router during setup.", "Restart the app and retry pairing from the beginning."] },
      { id: "wifi-issues", title: "Wi-Fi connection issues", keywords: "wifi wi-fi network router internet",
        steps: ["Check that your router is online and other devices can connect to it.", "Move the AGRIVAULT unit closer to the router, or add a Wi‑Fi extender nearby.", "Restart your router and the AGRIVAULT unit.", "AGRIVAULT supports 2.4GHz networks — confirm you're not connecting to a 5GHz-only network."] },
      { id: "offline", title: "Device showing offline", keywords: "offline disconnected not online",
        steps: ["Check the unit has power and the status light is on.", "Restart your router, then restart the AGRIVAULT unit.", "Wait 1–2 minutes for it to reconnect automatically.", "If it's still offline, re-run the pairing steps from the app."] },
      { id: "conn-troubleshoot", title: "Connection troubleshooting", keywords: "connection troubleshoot network issue",
        steps: ["Confirm the unit's status light is solid green (connected) rather than blinking red.", "Check for firmware updates in the app's device settings.", "Temporarily disable any VPN on your phone during setup.", "If the issue persists, submit a support request with your unit's serial number."] },
    ]
  },
  "sensors": {
    name: "Sensors & Hardware",
    topics: [
      { id: "sensor-not-responding", title: "Sensor not responding", keywords: "sensor not responding unresponsive",
        steps: ["Power off the unit and unplug it for 30 seconds.", "Open the sensor compartment and check the cable is fully seated.", "Wipe away any condensation or moisture around the connector.", "Power the unit back on and check readings update within 2 minutes."] },
      { id: "incorrect-readings", title: "Incorrect readings", keywords: "incorrect readings wrong temperature humidity",
        steps: ["Restart the unit and wait 5 minutes for readings to stabilize.", "Make sure the sensor isn't touching produce or the storage wall directly.", "Clean the sensor tip gently with a dry cloth.", "If readings are still off by a large margin, note the exact values and contact support."] },
      { id: "hardware-connection", title: "Hardware connection issues", keywords: "hardware wiring cable connection",
        steps: ["Check that all internal cables are firmly plugged in — refer to the quick-start diagram in your box.", "Inspect cables for visible damage or fraying.", "Ensure the compartment lid is fully closed after inspection, as an open lid can trigger a fault state.", "Contact support if a cable appears damaged — do not attempt to repair it yourself."] },
      { id: "sensor-troubleshoot", title: "Basic sensor troubleshooting", keywords: "sensor troubleshooting hardware",
        steps: ["Restart the unit first — this resolves most temporary sensor glitches.", "Check the app for a firmware update.", "Verify the sensor is listed as \"Connected\" in device settings.", "If problems continue after a restart, submit a support request."] },
    ]
  },
  "cooling": {
    name: "Cooling System",
    topics: [
      { id: "cooling-not-working", title: "Cooling system not working", keywords: "cooling not working cold storage temperature",
        steps: ["Check that the unit has steady power (grid or battery).", "Make sure the door/lid seal is closing fully — a gap is the most common cause.", "Allow 10–15 minutes after startup for the target temperature to be reached.", "Avoid overpacking the unit, which can block airflow."] },
      { id: "system-not-responding", title: "System not responding", keywords: "cooling system frozen stuck not responding",
        steps: ["Power the unit off at the switch, wait 30 seconds, and power it back on.", "Check the app shows the unit as \"Online.\"", "Confirm the compressor makes a faint humming sound after startup.", "If there's no sound or response at all, submit a support request."] },
      { id: "auto-operation", title: "Automatic operation issues", keywords: "automatic auto mode cooling issue",
        steps: ["Check that \"Auto Mode\" is enabled in the app's cooling settings.", "Confirm your target temperature range is set correctly — too narrow a range can cause frequent cycling.", "Restart the unit if auto mode appears stuck.", "Contact support if the unit won't exit manual mode."] },
      { id: "cooling-troubleshoot", title: "Basic cooling troubleshooting", keywords: "cooling troubleshoot fix temperature",
        steps: ["Check the seal, power, and airflow first — these solve most issues.", "Clean any dust from the rear ventilation grille.", "Keep the unit out of direct sun for best efficiency.", "If cooling is inconsistent for more than a day, reach out to support."] },
    ]
  },
  "solar": {
    name: "Solar & Power",
    topics: [
      { id: "solar-questions", title: "Solar power questions", keywords: "solar panel power charging",
        steps: ["Place the solar panel in a spot with direct, unshaded sunlight for most of the day.", "Wipe the panel clean of dust or debris weekly.", "Check the app's power tab to confirm charging is active during daylight.", "Full charging typically takes 4–6 hours of strong sunlight."] },
      { id: "battery-questions", title: "Battery backup questions", keywords: "battery backup power storage",
        steps: ["The battery automatically takes over when grid power is unavailable.", "Backup time depends on recent sunlight and how full the unit is.", "Check estimated backup hours in the app's power tab.", "Avoid letting the battery fully drain repeatedly, as this shortens its lifespan."] },
      { id: "power-issues", title: "Power-related issues", keywords: "power outage electricity issue",
        steps: ["Confirm the power cable is firmly connected at both ends.", "Check your outlet works with another device.", "If running on solar only, confirm the panel is unshaded and connected.", "Contact support if the unit won't power on with a known-working outlet."] },
      { id: "power-troubleshoot", title: "System power troubleshooting", keywords: "power troubleshoot solar battery",
        steps: ["Check the app's power tab for the current source (grid, solar, or battery).", "Restart the unit if the power source shown looks incorrect.", "Inspect the solar panel cable for damage.", "Submit a support request if power keeps cutting out unexpectedly."] },
    ]
  },
  "alerts": {
    name: "Alerts & Notifications",
    topics: [
      { id: "not-receiving-alerts", title: "Not receiving alerts", keywords: "alert notification not receiving",
        steps: ["Enable notifications for the AGRIVAULT app in your phone's system settings.", "Confirm the unit is online and connected to Wi‑Fi.", "Check that alert thresholds are configured in the app.", "Log out and back into the app if alerts still don't arrive."] },
      { id: "understanding-warnings", title: "Understanding warning notifications", keywords: "warning alert notification meaning",
        steps: ["Yellow alerts indicate a minor condition, like temperature nearing your set limit.", "Red alerts indicate an issue needing prompt attention, like a door left open.", "Tap any alert in the app to see recommended next steps.", "Alerts clear automatically once the condition returns to normal."] },
      { id: "alert-issues", title: "Alert-related issues", keywords: "alert issue notification problem",
        steps: ["Check your phone isn't in Do Not Disturb mode during alert times.", "Confirm the correct account and phone number are linked to your unit.", "Re-check alert threshold settings for accuracy.", "Contact support if alerts are delayed by more than 15 minutes."] },
    ]
  },
  "general": {
    name: "General Support",
    topics: [
      { id: "general-questions", title: "General product questions", keywords: "general question product info",
        steps: ["Browse the FAQ section below for answers to common questions.", "Check the Getting Started guides for setup and basics.", "Use the search bar above for a specific keyword.", "Submit a support request for anything not covered here."] },
      { id: "feature-questions", title: "Feature-related questions", keywords: "feature question how to use",
        steps: ["Open the app's Settings menu to explore available features.", "Check for an app update, as new features roll out periodically.", "Review the relevant Help Center category above for that feature.", "Ask our support team if a feature isn't behaving as expected."] },
      { id: "feedback", title: "Feedback", keywords: "feedback suggestion idea",
        steps: ["Use the Contact Support form below and select \"Feedback / Suggestion.\"", "Be as specific as possible — it helps our team prioritize improvements.", "We read every submission, though we may not reply to all of them individually.", "Thank you for helping us improve AGRIVAULT!"] },
      { id: "other-issues", title: "Other issues", keywords: "other issue miscellaneous",
        steps: ["If your issue doesn't fit another category, use the Contact Support form below.", "Select \"Other\" as the request type and describe the issue in detail.", "Include your unit's serial number if available.", "Our team will route your request to the right specialist."] },
    ]
  },
};

/* Flattened index used for search */
const HELP_INDEX = [];
Object.entries(GUIDES).forEach(([catKey, cat]) => {
  cat.topics.forEach(topic => {
    HELP_INDEX.push({
      cat: cat.name,
      title: topic.title,
      keywords: topic.keywords,
      target: catKey,
      topicId: topic.id
    });
  });
});

/* ---------- Search ---------- */
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const searchResultsList = document.getElementById("searchResultsList");
const searchResultsCount = document.getElementById("searchResultsCount");
const clearSearchBtn = document.getElementById("clearSearch");

function runSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.hidden = true;
    return;
  }
  const matches = HELP_INDEX.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.cat.toLowerCase().includes(q) ||
    item.keywords.includes(q)
  );

  searchResultsList.innerHTML = "";
  if (matches.length === 0) {
    searchResultsCount.textContent = "No results found";
    searchResultsList.innerHTML = `<li class="no-results">We couldn't find a match for "${escapeHtml(query)}". Try the Contact Support section below.</li>`;
  } else {
    searchResultsCount.textContent = `${matches.length} result${matches.length > 1 ? "s" : ""} found`;
    matches.forEach(item => {
      const li = document.createElement("li");
      li.innerHTML = `<a class="result-link" data-target="${item.target}" data-topic="${item.topicId}">
        <span class="result-cat">${escapeHtml(item.cat)}</span>
        <span class="result-title">${escapeHtml(item.title)}</span>
      </a>`;
      searchResultsList.appendChild(li);
    });
  }
  searchResults.hidden = false;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

searchForm.addEventListener("submit", e => {
  e.preventDefault();
  runSearch(searchInput.value);
});
searchInput.addEventListener("input", () => runSearch(searchInput.value));

searchResultsList.addEventListener("click", e => {
  const link = e.target.closest(".result-link");
  if (!link) return;
  const target = link.getAttribute("data-target");
  const topicId = link.getAttribute("data-topic");
  openGuideModal(target, topicId);
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchResults.hidden = true;
  searchInput.focus();
});

/* Clicking a category card opens its full guide */
document.querySelectorAll(".cat-card").forEach(card => {
  card.addEventListener("click", () => openGuideModal(card.getAttribute("data-cat")));
});

/* ---------- Guide modal ---------- */
const guideOverlay = document.getElementById("guideOverlay");
const guideClose = document.getElementById("guideClose");
const guideModalCat = document.getElementById("guideModalCat");
const guideModalTitle = document.getElementById("guideModalTitle");
const guideTopics = document.getElementById("guideTopics");

function openGuideModal(catKey, openTopicId) {
  const cat = GUIDES[catKey];
  if (!cat) return;

  guideModalCat.textContent = "Help Guide";
  guideModalTitle.textContent = cat.name;

  guideTopics.innerHTML = "";
  cat.topics.forEach(topic => {
    const shouldOpen = openTopicId ? topic.id === openTopicId : false;
    const wrap = document.createElement("div");
    wrap.className = "guide-topic" + (shouldOpen ? " open" : "");
    wrap.innerHTML = `
      <button type="button" class="guide-topic-q" aria-expanded="${shouldOpen}">
        ${escapeHtml(topic.title)}
        <span class="faq-chevron">⌄</span>
      </button>
      <div class="guide-topic-a">
        <ol>${topic.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
      </div>
    `;
    const q = wrap.querySelector(".guide-topic-q");
    const a = wrap.querySelector(".guide-topic-a");
    if (shouldOpen) a.style.maxHeight = "600px";

    q.addEventListener("click", () => {
      const isOpen = wrap.classList.contains("open");
      if (isOpen) {
        wrap.classList.remove("open");
        q.setAttribute("aria-expanded", "false");
        a.style.maxHeight = null;
      } else {
        wrap.classList.add("open");
        q.setAttribute("aria-expanded", "true");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });

    guideTopics.appendChild(wrap);
  });

  guideOverlay.hidden = false;
  document.body.style.overflow = "hidden";

  if (openTopicId) {
    setTimeout(() => {
      const openEl = guideTopics.querySelector(".guide-topic.open");
      if (openEl) openEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  }
}

function closeGuideModal() {
  guideOverlay.hidden = true;
  document.body.style.overflow = "";
}

guideClose.addEventListener("click", closeGuideModal);
guideOverlay.addEventListener("click", e => {
  if (e.target === guideOverlay) closeGuideModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !guideOverlay.hidden) closeGuideModal();
});
document.getElementById("guideContactLink").addEventListener("click", closeGuideModal);

/* ---------- Quick help buttons ---------- */
const QUICK_ANSWERS = {
  offline: {
    title: "My device is offline",
    body: "Check the power connection and make sure your Wi‑Fi router is online. Restart both the router and the AGRIVAULT unit, then wait a minute for it to reconnect. Still offline? Head to <strong>Device &amp; Connectivity</strong> below or submit a support request."
  },
  wifi: {
    title: "I have a Wi-Fi issue",
    body: "Move the AGRIVAULT unit closer to your router and confirm your network password is correct. If the signal is weak, a Wi‑Fi extender near the unit can help. See <strong>Device &amp; Connectivity</strong> below for full steps."
  },
  sensor: {
    title: "My sensor is not responding",
    body: "Power the unit off, check that the sensor cable is fully seated, dry off any condensation, then power back on. If it's still unresponsive, check <strong>Sensors &amp; Hardware</strong> below or contact support."
  },
  cooling: {
    title: "Cooling system is not working",
    body: "Make sure the door seal is closing fully and the unit has steady power. Allow 10–15 minutes after startup for the target temperature to be reached. More steps are in <strong>Cooling System</strong> below."
  },
  solar: {
    title: "I have a solar or battery issue",
    body: "Wipe dust off the solar panel and make sure it isn't shaded during the day. Reduced sunlight naturally shortens battery backup time. Details are in <strong>Solar &amp; Power</strong> below."
  },
  alerts: {
    title: "I am not receiving alerts",
    body: "Enable notifications for the AGRIVAULT app in your phone settings and confirm the unit is connected to Wi‑Fi. See <strong>Alerts &amp; Notifications</strong> below for more."
  }
};

const quickHelpGrid = document.getElementById("quickHelpGrid");
const quickHelpAnswer = document.getElementById("quickHelpAnswer");

quickHelpGrid.addEventListener("click", e => {
  const btn = e.target.closest(".quick-btn");
  if (!btn) return;
  const key = btn.getAttribute("data-quick");
  const answer = QUICK_ANSWERS[key];
  quickHelpAnswer.innerHTML = `<strong>${answer.title}</strong><br>${answer.body}`;
  quickHelpAnswer.hidden = false;
  quickHelpAnswer.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

/* ---------- FAQ accordion ---------- */
document.querySelectorAll(".faq-item").forEach(item => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item.open").forEach(openItem => {
      if (openItem !== item) {
        openItem.classList.remove("open");
        openItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        openItem.querySelector(".faq-answer").style.maxHeight = null;
      }
    });

    if (isOpen) {
      item.classList.remove("open");
      question.setAttribute("aria-expanded", "false");
      answer.style.maxHeight = null;
    } else {
      item.classList.add("open");
      question.setAttribute("aria-expanded", "true");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

/* ---------- Contact / support form ---------- */
const supportForm = document.getElementById("supportForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");
const successCard = document.getElementById("successCard");
const refIdEl = document.getElementById("refId");
const newRequestBtn = document.getElementById("newRequestBtn");

let isSubmitting = false;

function setFieldError(id, msg) {
  const el = document.getElementById(`err-${id}`);
  if (el) el.textContent = msg || "";
}

function validateForm(data) {
  let valid = true;
  ["fullName", "email", "requestType", "subject", "message"].forEach(id => setFieldError(id, ""));

  if (!data.from_name.trim()) {
    setFieldError("fullName", "Please enter your full name.");
    valid = false;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.from_email.trim() || !emailPattern.test(data.from_email.trim())) {
    setFieldError("email", "Please enter a valid email address.");
    valid = false;
  }
  if (!data.request_type) {
    setFieldError("requestType", "Please select a request type.");
    valid = false;
  }
  if (!data.subject.trim()) {
    setFieldError("subject", "Please enter a subject.");
    valid = false;
  }
  if (!data.message.trim()) {
    setFieldError("message", "Please describe your issue.");
    valid = false;
  }
  return valid;
}

function generateReferenceId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `AGR-${code}`;
}

supportForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (isSubmitting) return;

  const data = {
    from_name: document.getElementById("fullName").value,
    from_email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    request_type: document.getElementById("requestType").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
  };

  if (!validateForm(data)) {
    formStatus.textContent = "Please fix the highlighted fields.";
    formStatus.className = "form-status error";
    return;
  }

  isSubmitting = true;
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending your request...";
  formStatus.textContent = "";
  formStatus.className = "form-status info";

  const referenceId = generateReferenceId();

  try {
    if (!window.emailjs) throw new Error("Email service unavailable");

    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name: data.from_name,
      from_email: data.from_email,
      phone: data.phone || "Not provided",
      request_type: data.request_type,
      subject: data.subject,
      message: data.message,
      reference_id: referenceId,
      to_email: "reachohmies@gmail.com"
    });

    refIdEl.textContent = referenceId;
    supportForm.hidden = true;
    successCard.hidden = false;
    formStatus.textContent = "";
    supportForm.reset();
  } catch (err) {
    console.error("EmailJS error:", err);
    formStatus.textContent = "We couldn't send your request right now. Please try again in a moment, or email us directly at reachohmies@gmail.com.";
    formStatus.className = "form-status error";
  } finally {
    isSubmitting = false;
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Support Request";
  }
});

newRequestBtn.addEventListener("click", () => {
  successCard.hidden = true;
  supportForm.hidden = false;
  formStatus.textContent = "";
});
