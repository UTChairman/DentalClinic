import { esc, btn, sectionTitle, shell } from "../lib.mjs";
import { doctorCard } from "./home.mjs";

const facts = [
  { title: "Happy Patients", amount: "10,000+", desc: "We've had the privilege of transforming over 10,000 smiles, building lasting relationships based on trust and exceptional care." },
  { title: "Patient Referrals", amount: "70%", desc: "The greatest compliment is a referral. We're proud that over 70% of our new patients are recommended by their friends and family." },
  { title: "Years of Experience", amount: "75+", desc: "Our team of dentists and hygienists brings together over 75 years of combined clinical experience to ensure you receive the best care." },
  { title: "Cups of Coffee Fueled", amount: "3,285", desc: "Keeping smiles bright requires bright minds. Our team runs on premium coffee and a passion for perfect teeth. (And yes, we always brush afterwards!)" },
];

export function doctorsListPage({ doctors }) {
  const content = `
  <section style="display:flex;justify-content:center;padding:170px 30px 120px 30px;overflow:hidden" class="docs-pad">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div style="display:flex;flex-direction:column;align-items:flex-start;gap:16px">
          ${sectionTitle("Doctor", "dark")}
          <h1 class="h1">Our Specialist</h1>
        </div>
        <div style="display:flex;flex-direction:column;gap:0" data-loadmore-group>
          <div class="doctors-grid">
            ${doctors.map((d, i) => `<div${i >= 6 ? ' class="lm-hidden-wrap"' : ""}>${doctorCard(d)}</div>`).join("")}
          </div>
          <div class="load-more-wrap">
            <button class="load-more" data-loadmore>Load More</button>
          </div>
        </div>
        <div class="fact01-row">
          ${facts.map((f) => `
          <div class="fact01">
            <span class="t">${esc(f.title)}</span>
            <div class="details">
              <span class="h2">${esc(f.amount)}</span>
              <span class="body-16">${esc(f.desc)}</span>
            </div>
          </div>`).join("")}
        </div>
      </div>
    </div>
  </section>
  `;

  return shell({
    title: "Our Specialist — Lahore Poly Clinic",
    description: "Meet the Lahore Poly Clinic team of dental specialists.",
    navVariant: "dark",
    content,
    extraCss: `
      .lm-hidden-wrap { display: none; }
      @media (max-width: 1359.98px) { .docs-pad { padding: 170px 30px 100px 30px !important; } }
      @media (max-width: 809.98px) { .docs-pad { padding: 140px 20px 80px 20px !important; } }
    `,
  });
}

const socialIconsSmall = {
  facebook: `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.2-1.5 1.5-1.5h1.4V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.9V11H8v3h2.5v7h3z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M17.8 3h3l-6.6 7.6L22 21h-6.1l-4.8-6.3L5.6 21h-3l7.1-8.1L2 3h6.3l4.3 5.7L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M6.9 8.6H3.5V21h3.4V8.6zM5.2 7.1a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM21 13.9c0-3.4-1.8-5.5-4.6-5.5-1.6 0-2.7.8-3.2 1.8V8.6h-3.3V21h3.4v-6.5c0-1.5.7-2.5 2.1-2.5 1.3 0 2 .9 2 2.5V21H21v-7.1z"/></svg>`,
  google: `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4z"/><path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/><path d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9l3.3-2.6z"/><path d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.8 9.4 5.9 12 5.9z"/></svg>`,
};

export function doctorDetailPage(d) {
  const socials = [
    ["facebook", d.facebook],
    ["x", d.twitter],
    ["linkedin", d.linkedin],
    ["google", d.google],
  ];
  const content = `
  <section style="background:var(--white);display:flex;justify-content:center;padding:210px 30px 120px 30px;overflow:hidden" class="docd-pad">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div class="docd-grid">
        <div class="docd-profile">
          <div class="names">
            <h1 class="h1-64">${esc(d.name)}</h1>
            <h4 class="h4">${esc(d.designation)}</h4>
          </div>
          <div class="docd-bio">
            <h3 class="h3">Biography</h3>
            <div class="rich-text">${d.content}</div>
          </div>
          <div class="docd-actions">
            <div class="docd-socials">
              ${socials.map(([name, href]) => `<a class="social-btn" href="${esc(href || "#")}" target="_blank" rel="noopener" aria-label="${name}">${socialIconsSmall[name]}</a>`).join("")}
            </div>
            ${btn("Get Appointment", "/contact")}
          </div>
        </div>
        <img class="docd-photo" src="${d.image ? d.image.src : ""}" alt="${esc(d.name)}">
      </div>
    </div>
  </section>
  `;

  return shell({
    title: `${d.name} — Lahore Poly Clinic`,
    description: `${d.name}, ${d.designation} at Lahore Poly Clinic.`,
    navVariant: "dark",
    content,
    extraCss: `
      .docd-socials .social-btn { background: var(--primary); width: 34px; height: 34px; }
      .docd-socials .social-btn svg { fill: var(--white); width: 15px; height: 15px; }
      .docd-socials .social-btn:hover { background: var(--secondary); }
      .docd-socials .social-btn:hover svg { fill: var(--primary); }
      @media (max-width: 1359.98px) { .docd-pad { padding: 170px 30px 100px 30px !important; } }
      @media (max-width: 809.98px) {
        .docd-pad { padding: 140px 20px 80px 20px !important; }
        .docd-profile .h1-64 { font-size: 40px; letter-spacing: -2px; }
      }
    `,
  });
}
