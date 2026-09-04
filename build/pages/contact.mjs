import { esc, btn, sectionTitle, shell } from "../lib.mjs";

export function contactPage() {
  const content = `
  <!-- Booking -->
  <section style="display:flex;justify-content:center;padding:170px 30px 120px 30px;overflow:hidden" class="contact-hero-pad">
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
              <label class="form-label"><span class="lbl">First Name *</span><input class="form-input" type="text" name="name" placeholder="Your full name" required></label>
              <label class="form-label"><span class="lbl">Email *</span><input class="form-input" type="email" name="email" placeholder="you@example.com" required></label>
              <label class="form-label"><span class="lbl">Department *</span>
                <select class="form-input" name="department" required>
                  <option value="General Check-up">General Check-up</option>
                  <option value="Teeth Replacement">Teeth Replacement</option>
                  <option value="Root Canal">Root Canal</option>
                  <option value="Orthodontics">Orthodontics</option>
                  <option value="Emergency">Emergency</option>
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

  `;

  return shell({
    title: "Contact — Lahore Poly Clinic",
    description: "Booking an Appointment — have a question for our dental experts? Get in touch.",
    navVariant: "dark",
    content,
    extraCss: `
      @media (max-width: 809.98px) {
        .contact-hero-pad { padding: 140px 20px 80px 20px !important; }
      }
    `,
  });
}
