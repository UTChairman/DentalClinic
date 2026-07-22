import { esc, btn, sectionTitle, shell } from "../lib.mjs";

export function contactPage() {
  const content = `
  <!-- Booking -->
  <section style="display:flex;justify-content:center;padding:170px 30px 60px 30px;overflow:hidden" class="contact-hero-pad">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div style="display:flex;flex-direction:column;align-items:flex-start;gap:16px;max-width:648px">
          ${sectionTitle("Contact", "dark")}
          <h1 class="h1">Booking an  Appointment</h1>
        </div>
        <div class="contact-hero-grid">
          <div class="contact-hero-desc">
            <p class="body-18" style="color:var(--black)">Have a question for our dental experts? Fill out the form below to get in touch. If you're looking to schedule a specific service, please describe your needs in the message field for a more personalized booking experience.</p>
            <p class="body-18" style="color:var(--black)"><strong>Consultation (Mon–Sat):</strong><br>Morning 10am–2pm · Evening 6pm–10pm</p>
            ${btn("See All Doctors", "/doctors")}
            <div style="display:flex;align-items:center;gap:32px;flex-wrap:wrap">
              <p class="body-18" style="color:var(--black)">Hate contact forms?</p>
              <a class="body-18" style="color:var(--black);text-decoration:underline" href="tel:+923074364246">0307-4364246</a>
            </div>
          </div>
          <div class="contact-form-card">
            <form class="contact-form" data-demo-form>
              <label class="form-label"><span class="lbl">First Name *</span><input class="form-input" type="text" name="name" placeholder="Jane Smith" required></label>
              <label class="form-label"><span class="lbl">Email *</span><input class="form-input" type="email" name="email" placeholder="jane@framer.com" required></label>
              <label class="form-label"><span class="lbl">Department *</span>
                <select class="form-input" name="department" required>
                  <option value="General">General</option>
                  <option value="Dental">Dental</option>
                  <option value="injury">injury</option>
                </select>
              </label>
              <label class="form-label"><span class="lbl">Date *</span><input class="form-input" type="date" name="date" required></label>
              <label class="form-label span-2"><span class="lbl">Message</span><textarea class="form-input" name="message" placeholder="Write your message"></textarea></label>
              ${btn("Send message", "#", { submit: true })}
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Our Clinics -->
  <section style="display:flex;justify-content:center;padding:60px 30px 120px 30px">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div class="clinics-head">
          <h1 class="h1">Our Clinics</h1>
          <p class="body-16" style="max-width:568px">Check out all our dental services! Whether you need a simple checkup, a cleaning, or something more advanced like cosmetic or restorative treatments, we’ve got you covered for your one-of-a-kind smile.</p>
        </div>
        <div class="address-cards">
          <div class="address-card" style="flex:0 1 calc(50% - 12px)">
            <img src="/assets/XYniVK9ECSAyxfqi2I9Hkw4SQ08.jpg" alt="Lahore Poly Clinic">
            <div class="t">
              <h3 class="h3">Lahore, Pakistan</h3>
              <p class="body-16">Basement, Fazal Din Pharmacy, Azam Garden, Main Gate Multan Road, Lahore</p>
              <p class="body-16">For Appointment: <a href="tel:+923074364246" style="color:var(--green);text-decoration:underline">0307-4364246</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;

  return shell({
    title: "Contact — Lahore Poly Clinic",
    description: "Booking an Appointment — have a question for our dental experts? Get in touch.",
    navVariant: "dark",
    content,
    extraCss: `
      @media (max-width: 809.98px) {
        .contact-hero-pad { padding: 140px 20px 50px 20px !important; }
      }
    `,
  });
}
