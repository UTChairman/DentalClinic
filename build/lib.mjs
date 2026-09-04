// Shared page shell + partials for the RedDent static build.

export const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* Local asset shortcuts */
export const ASSET = {
  logoLight: "/assets/lpc-logo-light.svg",
  logoDark: "/assets/lpc-logo-dark.svg",
  badge: "/assets/lpc-badge.svg",
  btnArrow: "/assets/1Cn8Kz9mFT4ISRD9IVPuheZBhE.png",
  cardArrow: "/assets/EWcBuUCZ9liB1aqmhgRvgdAOw.svg",
};

/* Dr. Habib Ur Rehman's areas of expertise (from the clinic prescription pad) */
export const SPECIALTIES = [
  "Fixed Teeth Replacement",
  "Removable Teeth Replacement",
  "Root Canal Treatment",
  "Orthodontic Treatment",
];

/* Treatments shown in the main navigation dropdown */
export const SERVICES = [
  { name: "Pediatric Dentistry", slug: "pediatric-dentistry" },
  { name: "Cosmetic Dentistry", slug: "cosmetic-dentistry" },
  { name: "Restorative Dentistry", slug: "restorative-dentistry" },
  { name: "Orthodontics Care", slug: "orthodontics-care" },
  { name: "Preventive Dentistry", slug: "preventive-dentistry" },
  { name: "Emergency Dentistry", slug: "emergency-dentistry" },
  { name: "Periodontal Care", slug: "periodontal-care" },
];

/* Clinic details (from the printed prescription pad) */
export const CLINIC = {
  name: "Lahore Poly Clinic",
  urdu: "لاہور پولی کلینک",
  doctor: "Dr. Habib Ur Rehman",
  credentials: "B.Sc, B.D.S, R.D.S",
  role: "Senior Dental Surgeon — Ex. Dental Surgeon, Ministry of Health, Saudi Arabia",
  phone: "0307-4364246",
  phoneHref: "tel:+923074364246",
  hours: "Mon–Sat · 10am–2pm & 6pm–10pm",
  address: "Basement, Fazal Din Pharmacy, Azam Garden, Main Gate Multan Road, Lahore",
  addressShort: "Azam Garden, Multan Road, Lahore",
};

/* Map a framerusercontent URL to the local assets folder */
export function local(url) {
  if (!url) return url;
  const m = /framerusercontent\.com\/(?:images|assets|modules)\/([^/?]+)/.exec(url);
  return m ? "/assets/" + decodeURIComponent(m[1]) : url;
}

/* ---------- Buttons ---------- */
export function btn(text, href, { extraClass = "", submit = false } = {}) {
  const inner = `
    <span class="btn-label">
      <span class="btn-text">${esc(text)}</span>
    </span>
    <span class="btn-icon">
      <span class="arrows">
        <img class="ghost" src="${ASSET.btnArrow}" alt="" aria-hidden="true">
        <img class="main" src="${ASSET.btnArrow}" alt="">
      </span>
    </span>`;
  if (submit) return `<button type="submit" class="btn ${extraClass}">${inner}</button>`;
  return `<a class="btn ${extraClass}" href="${esc(href)}">${inner}</a>`;
}

/* ---------- Section title (dot + label) ---------- */
export function sectionTitle(text, theme = "dark") {
  return `
    <div class="section-title ${theme}">
      <span class="dot"></span>
      <span class="label">${esc(text)}</span>
    </div>`;
}

/* ---------- Navigation ---------- */
export function navHtml(variant = "dark") {
  const logo = variant === "light" ? ASSET.logoLight : ASSET.logoDark;
  const navClass = variant === "light" ? "nav-light" : "nav-dark";
  const caret = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3.5 5.25 7 8.75l3.5-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const link = (text, href) => `<a class="nav-link" href="${href}">${text}</a>`;
  return `
  <header class="site-header ${navClass}">
    <div class="nav-bar">
      <div class="nav-top">
        <a class="logo" href="/" aria-label="Lahore Poly Clinic home">
          <img class="logo-main" src="${logo}" alt="Lahore Poly Clinic" height="39">
          <img class="logo-compact" src="${ASSET.logoDark}" alt="Lahore Poly Clinic" height="39">
        </a>
        <button class="nav-burger" aria-label="Toggle menu"><span class="bar-top"></span><span class="bar-bottom"></span></button>
      </div>
      <div class="nav-menu">
        <nav class="nav-links" aria-label="Main">
          ${link("Home", "/")}
          ${link("About", "/about")}
          <div class="nav-dd">
            <button class="nav-dd-toggle" aria-haspopup="true">Services ${caret}</button>
            <div class="nav-dd-panel">
              <div class="nav-dd-col">
                <div class="nav-dd-group">
                  ${SERVICES.slice(0, 4).map((s) => link(s.name, `/service/${s.slug}`)).join("\n                  ")}
                </div>
              </div>
              <div class="nav-dd-col">
                <div class="nav-dd-group">
                  ${SERVICES.slice(4).map((s) => link(s.name, `/service/${s.slug}`)).join("\n                  ")}
                  <a class="nav-link nav-dd-all" href="/service">View all treatments &rarr;</a>
                </div>
              </div>
            </div>
          </div>
          ${link("Our Doctor", "/doctors")}
          ${link("Blog", "/blog")}
        </nav>
        <div class="nav-cta">${btn("Contact Us", "/contact")}</div>
      </div>
    </div>
  </header>`;
}

/* ---------- Footer ---------- */
const socialIcons = {
  facebook: `<svg viewBox="0 0 24 24"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.2-1.5 1.5-1.5h1.4V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.9V11H8v3h2.5v7h3z"/></svg>`,
  x: `<svg viewBox="0 0 24 24"><path d="M17.8 3h3l-6.6 7.6L22 21h-6.1l-4.8-6.3L5.6 21h-3l7.1-8.1L2 3h6.3l4.3 5.7L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24"><path d="M6.9 8.6H3.5V21h3.4V8.6zM5.2 7.1a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM21 13.9c0-3.4-1.8-5.5-4.6-5.5-1.6 0-2.7.8-3.2 1.8V8.6h-3.3V21h3.4v-6.5c0-1.5.7-2.5 2.1-2.5 1.3 0 2 .9 2 2.5V21H21v-7.1z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12c0 1.6.1 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8zM10 15.5v-7l5.8 3.5-5.8 3.5z"/></svg>`,
};

const contactIcon = {
  location: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11z" stroke="rgb(209,252,113)" stroke-width="1.5"/><circle cx="12" cy="10" r="2.5" stroke="rgb(209,252,113)" stroke-width="1.5"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M5 4h4l1.5 4.5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2L20 15v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="rgb(209,252,113)" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  email: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><rect x="3.5" y="5.5" width="17" height="13" rx="2" stroke="rgb(209,252,113)" stroke-width="1.5"/><path d="m4.5 7 7.5 6 7.5-6" stroke="rgb(209,252,113)" stroke-width="1.5"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="rgb(209,252,113)" stroke-width="1.5"/><path d="M12 7.5V12l3 2" stroke="rgb(209,252,113)" stroke-width="1.5" stroke-linecap="round"/></svg>`,
};

export function footerHtml() {
  const arrowLink = (text, href) => `
    <a class="footer-link" href="${href}">
      <svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="rgba(255,255,255,0.95)"/><path fill="rgb(13,27,21)" d="m10.8 8.4 3.6 3.6-3.6 3.6-1-1 2.5-2.6-2.5-2.6 1-1z"/></svg>
      ${esc(text)}
    </a>`;
  const contact = (name, value, icon, href) => `
    <a class="footer-contact-item" href="${href}">
      ${contactIcon[icon]}
      <span class="meta">
        <span class="name">${esc(name)}</span>
        <span class="value">${esc(value)}</span>
      </span>
    </a>`;
  return `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-cols">
        <div class="footer-about">
          <div class="footer-col">
            <p class="footer-col-title">About Us</p>
            <p class="body-18" style="color:var(--white);opacity:.75">Lahore Poly Clinic is led by ${CLINIC.doctor} (${CLINIC.credentials}), Senior Dental Surgeon and Ex. Dental Surgeon, Ministry of Health, Saudi Arabia.</p>
          </div>
          <form class="footer-form" data-demo-form>
            <label class="form-label">
              <input type="email" name="email" placeholder="you@example.com" autocomplete="email">
            </label>
            ${btn("Subscribe Now", "#", { submit: true })}
          </form>
        </div>
        <div class="footer-col">
          <p class="footer-col-title">Essentials</p>
          <div class="footer-links">
            ${arrowLink("Home", "/")}
            ${arrowLink("About", "/about")}
            ${arrowLink("Contact", "/contact")}
            ${arrowLink("Service", "/service")}
          </div>
        </div>
        <div class="footer-col">
          <p class="footer-col-title">Useful Links</p>
          <div class="footer-links">
            ${arrowLink("Doctors", "/doctors")}
            ${arrowLink("News", "/blog")}
            ${arrowLink("Get In Touch", "/contact")}
            ${arrowLink("Blogs", "/blog")}
          </div>
        </div>
        <div class="footer-address">
          <p class="footer-col-title">Get In Touch</p>
          <div style="display:flex;flex-direction:column;gap:24px">
            ${contact("Location", CLINIC.address, "location", "https://www.google.com/maps/search/?api=1&query=Fazal+Din+Pharmacy+Azam+Garden+Multan+Road+Lahore")}
            ${contact("For Appointment", CLINIC.phone, "phone", CLINIC.phoneHref)}
            ${contact("Consultation Hours", CLINIC.hours, "clock", "/contact")}
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">© 2026 Lahore Poly Clinic — All rights reserved</p>
        <a class="footer-logo" href="/" style="display:flex;flex-direction:column;align-items:center;gap:2px">
          <img src="${ASSET.logoLight}" alt="Lahore Poly Clinic" height="36">
          <span class="footer-urdu">${CLINIC.urdu}</span>
        </a>
        <div class="footer-social">
          <a class="social-btn" href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">${socialIcons.facebook}</a>
          <a class="social-btn" href="https://x.com" target="_blank" rel="noopener" aria-label="X">${socialIcons.x}</a>
          <a class="social-btn" href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn">${socialIcons.linkedin}</a>
          <a class="social-btn" href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube">${socialIcons.youtube}</a>
        </div>
      </div>
    </div>
  </footer>`;
}

/* ---------- Page shell ---------- */
export function shell({ title, description = "", navVariant = "dark", content, extraCss = "" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600&family=Inter:wght@400;500;600&family=Noto+Nastaliq+Urdu:wght@400;600&display=swap" rel="stylesheet">
<link rel="icon" type="image/svg+xml" href="/assets/lpc-badge.svg">
<link rel="stylesheet" href="/css/site.css">
<link rel="stylesheet" href="/css/pages.css">
<link rel="stylesheet" href="/css/inner.css">
${extraCss ? `<style>${extraCss}</style>` : ""}
</head>
<body>
${navHtml(navVariant)}
<main>
${content}
</main>
${footerHtml()}
<script src="/js/site.js" defer></script>
</body>
</html>`;
}
