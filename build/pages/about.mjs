import { esc, btn, sectionTitle, shell, ASSET } from "../lib.mjs";
import { doctorCard, doctorCardBar, blogCard } from "./home.mjs";

const IMG = {
  hero1: "/assets/oG1ev6dVqDLTkkvVNbpIZlr2BWU.jpg",
  hero2: "/assets/GL12armUBtbk6zloauFl6SWdN8.jpg",
  hero3: "/assets/cXhEVDqAtodRszut0bPskGt7hPs.jpg",
  who1: "/assets/oQY0oGiAcZaHA5TDcuWJcPwdCU.jpg",
  who2: "/assets/ZjY0BTp5DVQ17nw2XW8gePfddGI.jpg",
  av1: "/assets/zNJDeDQJij91qLAYBAMSsnFJjvA.png",
  av2: "/assets/zvl8YAWyQRliBFE8IjrpTmnduFI.png",
  av3: "/assets/lxJoNdwcL43oHfcBzLfB9858jxM.png",
  av4: "/assets/AXPN7Bk6C5cLTCtYfWbd4IxtlA.png",
  ctaTL: "/assets/YtfITJitAoCm3hzlzotoUMQpCrs.jpg",
  ctaTR: "/assets/H2vQUoxNI8M9DXjQ3LFgSOkdiiQ.jpg",
  ctaBL: "/assets/zdQtImwOufZ3r5N4hkOt0ZPHyM.jpg",
  ctaBR: "/assets/ZkkulHrNB0fpTdWaCoLGkG2Khk.jpg",
  ctaRow1: "/assets/QYLWlp1hnwWLseR6IyQKY4CvU8.jpg",
  ctaRow2: "/assets/rgSETZMrJd4q4FFCP8W5Rcs3uU.jpg",
};

export function aboutPage({ doctors, blog }) {
  const drBruno = doctors.find((d) => d.slug === "dr-bruno-fernandes") || doctors[0];
  const content = `
  <!-- About hero -->
  <section style="display:flex;justify-content:center;padding:120px 30px;overflow:hidden" class="about-hero-pad">
    <div class="container">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div class="about-imgs">
          <img class="ai anim" data-anim="fade" data-delay="0.7" src="${IMG.hero3}" alt="Lahore Poly Clinic clinic">
          <img class="ai anim" data-anim="fade" data-delay="0.5" src="${IMG.hero2}" alt="Lahore Poly Clinic team">
          <img class="ai anim" data-anim="fade" data-delay="0.3" src="${IMG.hero1}" alt="Lahore Poly Clinic care">
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:30px;position:relative">
          <div class="about-float-card">
            ${doctorCardBar({ ...drBruno, designation: "Chief Dental Officer" })}
          </div>
          <div class="about-title-row">
            <h1 class="h1">About</h1>
            <div class="right">
              <h3 class="h3">Caring for Smiles, Building Trust</h3>
              <p class="body-16">With years of experience and the latest technology, we ensure your smile stays healthy and beautiful</p>
            </div>
          </div>
          ${btn("Make an Appointment", "/contact")}
        </div>
      </div>
    </div>
  </section>

  <!-- Who are we (dark) -->
  <section style="background:var(--primary);display:flex;justify-content:center;padding:120px 30px;overflow:hidden" class="who-section">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:128px" class="who-inner">
        <div class="who-head">
          ${sectionTitle("Client Testimonials & Reviews", "light")}
          <h2 class="h2" style="color:var(--white);max-width:644px">At Lahore Poly Clinic, we believe everyone deserves a confident smile.</h2>
        </div>
        <div class="who-cols">
          <div class="who-col-1">
            <img src="${IMG.who1}" alt="Lahore Poly Clinic care">
            <p class="body-20-medium" style="color:var(--nature-02)">In our rapidly evolving digital landscape, patients have moved beyond simply calling or visiting clinics to schedule appointments. Now, they are exploring websites on their smartphones, reviewing doctor profiles, and booking appointments online. This transformation highlights the necessity of mobile optimization for every contemporary clinic.</p>
          </div>
          <div class="who-col-2">
            <img src="${IMG.who2}" alt="Lahore Poly Clinic treatment">
            <div class="rating-card">
              <h4 class="h4" style="color:var(--white)">Trusted By 3.5 Million Users</h4>
              <div class="avatar-strip">
                <img src="${IMG.av1}" style="left:0;z-index:4" alt="">
                <img src="${IMG.av2}" style="left:31px;z-index:3" alt="">
                <img src="${IMG.av3}" style="left:62px;z-index:2" alt="">
                <img src="${IMG.av4}" style="left:98px;z-index:1" alt="">
                <span class="more" style="left:134px;z-index:5">10k+</span>
              </div>
              <div style="display:flex;gap:16px">
                <span class="tag-pill">100+ Doctors</span>
                <span class="tag-pill">8+ Years</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Team -->
  <section style="display:flex;justify-content:center;padding:120px 30px 60px 30px">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div class="sec-head">
          <div class="bullet-title">
            ${sectionTitle("Our Team", "dark")}
            <h2 class="h2">Team Members</h2>
          </div>
          ${btn("See All Doctors", "/doctors")}
        </div>
        <div class="doctor-grid">
          ${doctors.slice(0, 3).map(doctorCard).join("")}
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section style="display:flex;justify-content:center;padding:60px 30px;overflow:hidden">
    <div class="cta2-content anim" data-anim="up" data-delay="0.3">
      <img class="cta2-img" src="${IMG.ctaTL}" style="left:0;top:0" alt="">
      <img class="cta2-img" src="${IMG.ctaTR}" style="right:0;top:0;object-position:center top" alt="">
      <img class="cta2-img" src="${IMG.ctaBL}" style="left:0;bottom:0" alt="">
      <img class="cta2-img" src="${IMG.ctaBR}" style="right:0;bottom:0" alt="">
      <div class="cta2-rows">
        <img src="${IMG.ctaRow1}" alt="">
        <img src="${IMG.ctaRow2}" alt="">
      </div>
      <div class="cta-text">
        <div class="tt">
          ${sectionTitle("Appointment", "dark")}
          <h2 class="h2" style="text-align:center">Get the Smile You Deserve Today!</h2>
        </div>
        ${btn("Make An Appointment", "/contact")}
      </div>
    </div>
  </section>

  <!-- Blog -->
  <section style="display:flex;justify-content:center;padding:60px 30px 120px 30px">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div class="sec-head">
          <div class="bullet-title">
            ${sectionTitle("Blog", "dark")}
            <h2 class="h2">Our Blog</h2>
          </div>
          ${btn("Read More Post", "/blog")}
        </div>
        <div class="blog-grid-home">
          ${blog.slice(0, 4).map(blogCard).join("")}
        </div>
      </div>
    </div>
  </section>
  `;

  return shell({
    title: "About — Lahore Poly Clinic",
    description: "Caring for Smiles, Building Trust. With years of experience and the latest technology, we ensure your smile stays healthy and beautiful.",
    navVariant: "dark",
    content,
    extraCss: `
      @media (max-width: 1359.98px) {
        .about-hero-pad { padding: 170px 30px 100px 30px !important; }
        .who-section { padding: 100px 30px !important; }
        .who-inner { gap: 60px !important; }
      }
      @media (max-width: 809.98px) {
        .about-hero-pad { padding: 140px 20px 80px 20px !important; }
        .who-section { padding: 80px 20px !important; }
      }
    `,
  });
}

export function notFoundPage() {
  const content = `
  <section class="nf-section">
    <div class="container">
      <div class="nf-content">
        <div style="display:flex;flex-direction:column;align-items:center;gap:30px">
          <img src="/assets/lPidsTNy1x17OFyluD1WJjDloY.png" alt="404" width="574" height="247">
          <h4 class="h4" style="text-align:center">Looks like here is nothing</h4>
        </div>
        ${btn("Back To Home", "/")}
      </div>
    </div>
  </section>
  `;
  return shell({
    title: "404 — Lahore Poly Clinic",
    description: "Page not found.",
    navVariant: "dark",
    content,
  });
}
