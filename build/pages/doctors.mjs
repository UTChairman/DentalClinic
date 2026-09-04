import { esc, btn, sectionTitle, shell, CLINIC, SPECIALTIES } from "../lib.mjs";
import { doctorFeature } from "./home.mjs";

const CHECK = "/assets/52i6cxp6iieg1GW5DSUcxIjAezo.svg";

/* Verifiable practice details — no invented statistics. */
const facts = [
  {
    title: "Qualifications",
    amount: "B.Sc, B.D.S, R.D.S",
    desc: "Bachelor of Science, Bachelor of Dental Surgery and Registered Dental Surgeon.",
  },
  {
    title: "International Experience",
    amount: "Saudi Arabia",
    desc: "Formerly a Dental Surgeon with the Ministry of Health, Saudi Arabia.",
  },
  {
    title: "Consultation Days",
    amount: "Mon – Sat",
    desc: "Morning 10:00am–2:00pm and evening 6:00pm–10:00pm, six days a week.",
  },
  {
    title: "For Appointments",
    amount: CLINIC.phone,
    desc: "Call to reserve a slot, or send an appointment request through the contact form.",
  },
];

export function doctorsListPage({ doctors }) {
  const doctor = doctors[0];
  const content = `
  <section style="display:flex;justify-content:center;padding:170px 30px 120px 30px;overflow:hidden" class="docs-pad">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div style="display:flex;flex-direction:column;align-items:flex-start;gap:16px">
          ${sectionTitle("Our Doctor", "dark")}
          <h1 class="h1">Meet Your Dentist</h1>
        </div>

        ${doctorFeature(doctor)}

        <div class="fact01-row">
          ${facts.map((f) => `
          <div class="fact01">
            <span class="t">${esc(f.title)}</span>
            <div class="details">
              <span class="h3">${esc(f.amount)}</span>
              <span class="body-16">${esc(f.desc)}</span>
            </div>
          </div>`).join("")}
        </div>
      </div>
    </div>
  </section>
  `;

  return shell({
    title: "Our Doctor — Lahore Poly Clinic",
    description: `${doctor.name}, ${doctor.designation} at Lahore Poly Clinic, Lahore.`,
    navVariant: "dark",
    content,
    extraCss: `
      @media (max-width: 1359.98px) { .docs-pad { padding: 170px 30px 100px 30px !important; } }
      @media (max-width: 809.98px) { .docs-pad { padding: 140px 20px 80px 20px !important; } }
    `,
  });
}

export function doctorDetailPage(d) {
  const content = `
  <section style="background:var(--white);display:flex;justify-content:center;padding:210px 30px 120px 30px;overflow:hidden" class="docd-pad">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div class="docd-grid">
        <div class="docd-profile">
          <div class="names">
            <h1 class="h1-64">${esc(d.name)}</h1>
            <h4 class="h4">${esc(d.designation)}</h4>
            ${d.credentials ? `<p class="docd-cred">${esc(d.credentials)}</p>` : ""}
          </div>

          <div class="docd-bio">
            <h3 class="h3">Biography</h3>
            <div class="rich-text">${d.content}</div>
          </div>

          <div class="docd-bio">
            <h3 class="h3">Areas of Expertise</h3>
            <div class="docd-specs">
              ${SPECIALTIES.map((s) => `<span class="df-spec"><img src="${CHECK}" alt="">${esc(s)}</span>`).join("")}
            </div>
          </div>

          <div class="docd-actions">
            ${btn("Get Appointment", "/contact")}
            <a class="docd-phone" href="${CLINIC.phoneHref}">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M5 4h4l1.5 4.5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2L20 15v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
              ${esc(CLINIC.phone)}
            </a>
          </div>
        </div>
        <img class="docd-photo" src="${d.image ? d.image.src : ""}" alt="${esc(d.image ? d.image.alt : d.name)}">
      </div>
    </div>
  </section>
  `;

  return shell({
    title: `${d.name} — Lahore Poly Clinic`,
    description: `${d.name}, ${d.designation} (${d.credentials || ""}) at Lahore Poly Clinic, Lahore.`,
    navVariant: "dark",
    content,
    extraCss: `
      .docd-cred { font-size: 18px; letter-spacing: -0.3px; line-height: 170%; color: var(--green); font-weight: 500; }
      .docd-specs { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 24px; }
      .docd-phone {
        display: inline-flex; align-items: center; gap: 10px;
        font-size: 18px; font-weight: 600; letter-spacing: -0.3px;
        color: var(--primary); transition: color 0.3s;
      }
      .docd-phone:hover { color: var(--green); }
      @media (max-width: 1359.98px) { .docd-pad { padding: 170px 30px 100px 30px !important; } }
      @media (max-width: 809.98px) {
        .docd-pad { padding: 140px 20px 80px 20px !important; }
        .docd-profile .h1-64 { font-size: 40px; letter-spacing: -2px; }
        .docd-specs { grid-template-columns: 1fr; }
      }
    `,
  });
}
