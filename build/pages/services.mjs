import { esc, btn, sectionTitle, shell } from "../lib.mjs";

const CHECK = "/assets/52i6cxp6iieg1GW5DSUcxIjAezo.svg";
const VIDEO = "/assets/NI75xUgGXWZWqTzIFQtT4ct58.mp4";

function serviceCard02(s, index) {
  const secondary = s.option === "Option 2";
  const textCol = `
    <div class="sv-text">
      <div class="sv-title">
        <span class="sv-serial">${esc(s.serial || String(index + 1).padStart(2, "0"))}</span>
        <h2 class="h2">${esc(s.title)}</h2>
      </div>
      <div class="sv-body">
        <div class="sv-desc">
          <p class="body-16">${esc(s.description)}</p>
          <div class="sv-points">
            ${[s.point01, s.point02, s.point03].filter(Boolean).map((p) => `<span class="sv-point"><img src="${CHECK}" alt="">${esc(p)}</span>`).join("")}
          </div>
        </div>
        ${btn("Discover More", `/service/${s.slug}`)}
      </div>
    </div>`;
  const img = `<img src="${s.image01 ? s.image01.src : ""}" alt="${esc(s.title)}">`;
  return `
  <div class="svc2">
    ${secondary ? img + textCol : textCol + img}
  </div>`;
}

export function serviceListPage({ services }) {
  const content = `
  <section style="display:flex;justify-content:center;padding:170px 30px 120px 30px;overflow:clip" class="svc-hero-pad">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div class="svc-hero-head">
          <div class="left">
            ${sectionTitle("Services", "dark")}
            <h1 class="h1">Our Services</h1>
          </div>
          <p class="body-16 desc">Explore our full range of dental care services—from routine checkups and cleanings to advanced cosmetic and restorative treatments, all tailored to your unique smile.</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:150px" class="svc-list-wrap">
          <div style="display:flex;flex-direction:column;gap:32px">
            <div class="svc-video">
              <video src="${VIDEO}" autoplay muted loop playsinline></video>
            </div>
            <div class="svc-stats">
              <span class="body-20-semibold-line" style="color:var(--black)">10 yers of  Experince</span>
              <span class="body-20-semibold-line" style="color:var(--black)">5,000+ Smiles Transformed</span>
              <span class="body-20-semibold-line" style="color:var(--black)">98% Patient Satisfaction</span>
              <span class="body-20-semibold-line" style="color:var(--black)">1,200+ Pediatric Patients Treated</span>
            </div>
          </div>
          <div class="service-stack" data-loadmore-group>
            ${services.map((s, i) => `<div${i >= 6 ? ' class="lm-hidden-wrap"' : ""}>${serviceCard02(s, i)}</div>`).join("")}
          </div>
          <div class="load-more-wrap" style="padding-top:0">
            <button class="load-more" data-loadmore>Load More</button>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;

  return shell({
    title: "Our Services — Lahore Poly Clinic",
    description: "Explore our full range of dental care services—from routine checkups and cleanings to advanced cosmetic and restorative treatments.",
    navVariant: "dark",
    content,
    extraCss: `
      .lm-hidden-wrap { display: none; }
      .service-stack > div { display: contents; }
      .service-stack > div.lm-hidden-wrap { display: none; }
      @media (max-width: 1359.98px) {
        .svc-hero-pad { padding: 170px 30px 100px 30px !important; }
        .svc-list-wrap { gap: 60px !important; }
      }
      @media (max-width: 809.98px) {
        .svc-hero-pad { padding: 140px 20px 80px 20px !important; }
      }
    `,
  });
}

export function serviceDetailPage(s, { services }) {
  const form = `
  <div style="background:var(--white);border-radius:16px;padding:40px 20px;max-width:378px;width:100%;display:flex;flex-direction:column;gap:30px;flex:none" class="svcd-form">
    <h4 class="h4">Book Your Appointment Today</h4>
    <form style="display:flex;flex-direction:column;gap:20px" data-demo-form>
      <label class="form-label"><span class="lbl">First Name *</span><input class="form-input" type="text" name="name" placeholder="Jane Smith" required></label>
      <label class="form-label"><span class="lbl">Email *</span><input class="form-input" type="email" name="email" placeholder="jane@framer.com" required></label>
      <label class="form-label"><span class="lbl">Department *</span>
        <select class="form-input" name="department" required>
          <option value="General">General</option>
          <option value="Dental">Dental</option>
          <option value="injury">injury</option>
        </select>
      </label>
      ${btn("Send Message", "#", { submit: true })}
    </form>
  </div>`;

  const content = `
  <section style="background:var(--light-bg);display:flex;justify-content:center;padding:170px 30px 120px 30px" class="svcd-pad">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;align-items:flex-start;gap:20px" class="svcd-grid">
        <div style="background:var(--white);border-radius:16px;padding:64px 32px;display:flex;flex-direction:column;align-items:flex-start;gap:48px;flex:1;min-width:0" class="svcd-main">
          <h1 class="h1-64">${esc(s.title)}</h1>
          ${s.image01 ? `<img src="${s.image01.src}" alt="${esc(s.image01.alt)}" style="width:100%;aspect-ratio:1.6;height:auto;border-radius:16px;object-fit:cover" class="svcd-img">` : ""}
          <div style="display:flex;flex-direction:column;align-items:center;gap:40px;max-width:900px;width:100%;margin:0 auto">
            ${s.topContent ? `<div class="rich-text" style="width:100%">${s.topContent}</div>` : ""}
            ${s.image02 ? `<img src="${s.image02.src}" alt="${esc(s.image02.alt)}" style="width:100%;aspect-ratio:1.6;height:auto;border-radius:16px;object-fit:cover" class="svcd-img">` : ""}
            ${s.bottomContent ? `<div class="rich-text" style="width:100%">${s.bottomContent}</div>` : ""}
          </div>
        </div>
        ${form}
      </div>
    </div>
  </section>
  `;

  return shell({
    title: `${s.title} — Lahore Poly Clinic`,
    description: s.description,
    navVariant: "dark",
    content,
    extraCss: `
      @media (max-width: 1359.98px) {
        .svcd-pad { padding: 100px 30px 50px 30px !important; }
        .svcd-grid { flex-direction: column !important; }
        .svcd-form { max-width: none !important; }
      }
      @media (max-width: 809.98px) {
        .svcd-pad { padding: 120px 20px 50px 20px !important; }
        .svcd-main { padding: 32px 20px !important; }
        .svcd-main .h1-64 { font-size: 40px; letter-spacing: -2px; }
      }
    `,
  });
}
