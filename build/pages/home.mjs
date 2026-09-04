import { esc, btn, sectionTitle, shell, local, ASSET, SPECIALTIES } from "../lib.mjs";

const IMG = {
  hero: "/assets/dwzCtU8c3DjyJ7RQS6JO6qeEM2w.jpg",
  featureIcon: "/assets/IyJUz8Ge9JwYa1QXC6PRvJfHbjU.png",
  featureCardIcon: "/assets/08pXgf9afjeufjNOTYXuaZN3ok.svg",
  checkDark: "/assets/52i6cxp6iieg1GW5DSUcxIjAezo.svg",
  checkLight: "/assets/GZ9l4DnmdSHJu7jUgfCQAabXcrs.svg",
  video: "/assets/N2qesKTbSd8FeUnctOYKIwvIyH4.mp4",
  contactBg: "/assets/SladqiEaS2YMCQOc4wyBV3UyrEA.jpg",
  contactWoman: "/assets/Slw0CUKkbk5FhB0b5puWz6les5I.png",
  process: [
    "/assets/LANM0VqWZQsjitTFUTnHvBdoBP8.jpg",
    "/assets/tbaH5rY3CeleFwUcKycTJ2UYZsw.jpg",
    "/assets/IfoPhC9hU2rZ1Q44Hfo6vHJW23E.jpg",
    "/assets/OvVWxoWaBIlThlLO87A55soYXTA.jpg",
  ],
  testi: {
    photo1: "/assets/R5cUpuy1AKF5YV2KVK4U716wMf8.jpg",
    avatar1: "/assets/tUgHeEbL6AoP201nYqkGgDfasCk.jpg",
    photo2: "/assets/G30pdga3u5tJeV4YZPgACzQJX8.jpg",
    avatar2: "/assets/rgSETZMrJd4q4FFCP8W5Rcs3uU.jpg",
    photo3: "/assets/5egDu2YXpY2hrKg3NJ64jmx6rwU.jpg",
    avatar3: "/assets/nnFa81U6CprAJjla0rC1l9RkU3E.jpg",
    whiteAvatar1: "/assets/SZvfJnzeQN05NLdCSjlafpLGw.png",
    whiteAvatar2: "/assets/G0vBY2lQwAWjbZFjxg6ogsp6NiY.jpg",
  },
  cta: {
    a: "/assets/Wzer0RznSfn0ikSWaTPu6oDQHTk.jpg",
    b: "/assets/cUdtmjtwoV6F3MEmlcs1cWaRdQE.jpg",
    c: "/assets/wSVVZ6CJSZywTATy6kDyUexAs.jpg",
    d: "/assets/O0v51BRGixvXxRzsQwaW3AA5f5A.jpg",
    e: "/assets/KZJKr0WZ96vol5Vo1jxFIpgX0.jpg",
    f: "/assets/noeR5eGDatIuxvSF6tbZa2Se8.jpg",
    g: "/assets/tNvB0NonfpPrKlyyqPw0tnBKGXk.jpg",
    row1: "/assets/ft0Jpf7bha11Uw6ep2jJpsW79Is.jpg",
    row2: "/assets/pyk4ittg01jSTSt3R1JaHv8VwAk.jpg",
  },
};

const playSvg = `<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>`;

function featureCard(title, desc) {
  return `
  <div class="feature-card">
    <span class="icon"><img src="${IMG.featureIcon}" alt=""></span>
    <span class="txt"><span class="t">${esc(title)}</span><span class="d">${esc(desc)}</span></span>
  </div>`;
}

function featureCardIconTop(title, desc) {
  return `
  <div style="display:flex;gap:16px;align-items:flex-start;flex:1">
    <span style="width:48px;height:48px;border-radius:10px;background:var(--white);display:flex;align-items:center;justify-content:center;flex:none">
      <img src="${IMG.featureCardIcon}" alt="" width="32" height="32">
    </span>
    <span style="display:flex;flex-direction:column;gap:14px;flex:1">
      <span class="body-20-semibold-line" style="color:var(--black)">${esc(title)}</span>
      <span class="body-16">${esc(desc)}</span>
    </span>
  </div>`;
}

/* Before/after comparison slider — drag, click or arrow-key the divider.
   Swap the images by overwriting the files in /assets with the same names. */
function beforeAfter({ before, after, label }) {
  return `
  <div class="ba-slider" data-ba>
    <img class="ba-img" src="${before}" alt="${esc(label)} — before treatment" draggable="false">
    <span class="ba-label ba-label-before">Before</span>
    <div class="ba-after">
      <img class="ba-img" src="${after}" alt="${esc(label)} — after treatment" draggable="false">
      <span class="ba-label ba-label-after">After</span>
    </div>
    <button type="button" class="ba-handle" role="slider" aria-orientation="horizontal"
            aria-label="${esc(label)}: drag to compare before and after"
            aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
      <span class="ba-knob" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M10 7.5 5.5 12 10 16.5M14 7.5l4.5 4.5-4.5 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
    </button>
  </div>`;
}

function factCard(count, fact, delay) {
  return `
  <div class="fact-card anim" data-anim="up-small" data-delay="${delay}">
    <span class="h3">${esc(count)}</span>
    <span class="body-16">${esc(fact)}</span>
  </div>`;
}

export function serviceRow(s, index) {
  return `
  <a class="service-row" href="/service/${s.slug}">
    <span class="sr-title">
      <span class="sr-serial">${esc(s.serial || String(index + 1).padStart(2, "0"))}</span>
      <span class="sr-name h4">${esc(s.title)}</span>
    </span>
    <span class="sr-desc">
      <span class="d">${esc(s.description)}</span>
      <span class="sr-points">
        <span class="sr-point"><img class="check-dark" src="${IMG.checkDark}" alt=""><img class="check-light" src="${IMG.checkLight}" alt="">${esc(s.point01)}</span>
        <span class="sr-point"><img class="check-dark" src="${IMG.checkDark}" alt=""><img class="check-light" src="${IMG.checkLight}" alt="">${esc(s.point02)}</span>
      </span>
    </span>
    <img class="sr-image" src="${s.image01 ? s.image01.src : ""}" alt="${esc(s.image01 ? s.image01.alt : "")}">
  </a>`;
}

function processCard(i, data, active) {
  return `
  <div class="process-card${active ? " active" : ""}" data-process-tab>
    <div class="pc-wrap">
      <div class="pc-head" data-process-head>
        <span class="pc-serial">${esc(data.serial)}</span>
        <span class="pc-title h3">${esc(data.title)}</span>
      </div>
      <div class="pc-body">
        <img src="${data.image}" alt="${esc(data.title)}">
        <div class="pc-text">
          <p class="d">${esc(data.desc)}</p>
          <div class="pc-bullets">
            ${data.bullets.map((b) => `<span class="pc-bullet"><span class="dot"></span>${esc(b)}</span>`).join("")}
          </div>
          ${btn("Make an Appointment", "/contact")}
        </div>
      </div>
    </div>
  </div>`;
}

/* Simple doctor card: portrait image with name + designation below (home/about team, doctors list) */
export function doctorCard(d) {
  return `
  <a class="doctor-simple" href="/doctors/${d.slug}">
    <span class="ds-imgwrap"><img src="${d.image ? d.image.src : ""}" alt="${esc(d.name)}"></span>
    <span class="ds-info">
      <span class="ds-name">${esc(d.name)}</span>
      <span class="ds-role">${esc(d.designation)}</span>
    </span>
  </a>`;
}

/* Featured single-doctor block: portrait beside credentials, bio and specialties. */
export function doctorFeature(d, { compact = false } = {}) {
  const summary = (d.content.match(/<p>(.*?)<\/p>/) || [, ""])[1];
  return `
  <div class="doctor-feature">
    <a class="df-photo" href="/doctors/${d.slug}" aria-label="${esc(d.name)} profile">
      <img src="${d.image ? d.image.src : ""}" alt="${esc(d.image ? d.image.alt : d.name)}">
    </a>
    <div class="df-info">
      <div class="df-head">
        <h2 class="h2">${esc(d.name)}</h2>
        <p class="df-role">${esc(d.designation)}${d.credentials ? ` &middot; ${esc(d.credentials)}` : ""}</p>
      </div>
      <p class="body-16 df-bio">${summary}</p>
      <div class="df-specialties">
        ${SPECIALTIES.map((s) => `<span class="df-spec"><img src="${IMG.checkDark}" alt="">${esc(s)}</span>`).join("")}
      </div>
      ${compact ? "" : `<div class="df-actions">${btn("View Full Profile", `/doctors/${d.slug}`)}</div>`}
    </div>
  </div>`;
}

/* Bar doctor card: name bar overlaid inside the image (about hero) */
export function doctorCardBar(d) {
  return `
  <a class="doctor-card" href="/doctors/${d.slug}">
    <img class="dc-img" src="${d.image ? d.image.src : ""}" alt="${esc(d.name)}">
    <span class="dc-bio">
      <span class="dc-bar">
        <span style="display:flex;flex-direction:column;min-width:0">
          <span class="dc-name">${esc(d.name)}</span>
          <span class="dc-role">${esc(d.designation)}</span>
        </span>
        <span class="card-link-circle"><img src="${ASSET.cardArrow}" alt=""></span>
      </span>
    </span>
  </a>`;
}

export function blogCard(b) {
  const large = b.option === "Option 2";
  return `
  <a class="blog-card${large ? " large" : ""}" href="/blog/${b.slug}">
    <span class="bc-cat">${esc(b.tag)}</span>
    <span class="bc-imgwrap"><img class="bc-img" src="${b.image ? b.image.src : ""}" alt="${esc(b.title)}"></span>
    <span class="bc-title">${esc(b.title)}</span>
  </a>`;
}

function testiPhoto(photo, avatar, name, role, quote) {
  return `
  <div class="testi-photo">
    <div class="tp-media">
      <img src="${photo}" alt="${esc(name)}">
      <button class="tp-play" data-video-open="https://www.youtube.com/embed/8AHPXm9Y6mI?autoplay=1&mute=1" aria-label="Play video">${playSvg}</button>
      <span class="tp-bio">
        <img src="${avatar}" alt="">
        <span style="display:flex;flex-direction:column">
          <span class="n">${esc(name)}</span>
          <span class="r">${esc(role)}</span>
        </span>
      </span>
    </div>
    <p class="tp-quote">${esc(quote)}</p>
  </div>`;
}

function testiWhite(avatar, name, role, review) {
  return `
  <div class="testi-white">
    <p class="tw-review">${esc(review)}</p>
    <div class="tw-bio">
      <img src="${avatar}" alt="">
      <span style="display:flex;flex-direction:column;gap:2px">
        <span class="n">${esc(name)}</span>
        <span class="r">${esc(role)}</span>
      </span>
    </div>
  </div>`;
}

const processData = [
  { serial: "01", title: "Schedule Your Appointment", image: IMG.process[0], desc: "Don't wait to give your smile the care it deserves. Whether it’s a routine check-up, cosmetic treatment, or dental emergency — our expert team is here for you. Book your visit in just a few clicks and experience personalized dental care in a comfortable, modern setting.", bullets: ["Easy online booking", "Flexible timings to fit your schedule", "Friendly, expert dental care"] },
  { serial: "02", title: "Consultation & Assessment", image: IMG.process[1], desc: "Your smile deserves the best — and we’re here to make it happen. From preventive care to advanced treatments, our team ensures every visit is comfortable, stress-free, and tailored to you. Take the first step toward a healthier, brighter smile today.", bullets: ["Simple online scheduling", "Convenient appointment options", "Compassionate, dental care"] },
  { serial: "03", title: "Personalized Treatment Plan", image: IMG.process[2], desc: "A confident smile starts with great dental care. Whether you need a routine exam, a smile makeover, or urgent treatment, we’re here to help with expertise and care you can trust. Book your appointment today — it’s quick, easy, and designed around your needs.", bullets: ["Fast and hassle-free booking", "Evening and weekend availability", "Caring professionals"] },
  { serial: "04", title: "Treatment & Follow-Up", image: IMG.process[3], desc: "Healthy teeth. Happy smile. Exceptional care. At our clinic, we combine modern technology with a gentle touch to make every visit a positive experience. From children to adults, we’re here to care for the whole family.", bullets: ["Effortless online booking", "Appointments that work around you", "Experienced dentists, truly listen"] },
];

export function homePage({ services, doctors, blog }) {
  const content = `
  <!-- Hero -->
  <section class="home-hero" style="background-image:url('${IMG.hero}')">
    <div class="overlay"></div>
    <div class="container">
      <div class="hero-content">
        <div class="hero-title">
          <h1 class="h1" style="color:var(--white)">Brighten Your Smile Today</h1>
        </div>
        <div class="hero-bottom">
          <div class="hero-features anim" data-anim="left" data-delay="0.3">
            ${featureCard("Top Dentists & Tech", "Our experienced professionals use the latest tools to deliver precision care.")}
            ${featureCard("Gentle Dental Care", "We focus on comfort while ensuring healthy, confident smiles.")}
          </div>
          <div class="hero-cta anim" data-anim="right" data-delay="0.45">
            <h3 class="h3" style="color:var(--white)">Get ready for treatments that won’t hurt and a smile you’ll totally adore!</h3>
            ${btn("Make an Appointment", "/contact")}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- About -->
  <section style="display:flex;justify-content:center;padding:120px 30px 60px 30px;overflow:hidden">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:96px">
        <div class="sec-head" style="align-items:flex-start">
          ${sectionTitle("Who are we?", "dark")}
          <div style="display:flex;flex-direction:column;align-items:flex-start;gap:32px;max-width:800px">
            <h2 class="h2">At Lahore Poly Clinic, we believe everyone deserves a confident smile. Our skilled team offers personalized care using the latest technology for optimal results.</h2>
            ${btn("About Our Clinic", "/about")}
          </div>
        </div>
        <div class="fact-cards">
          ${factCard("15+", "Years of Clinical Experience", 0.2)}
          ${factCard("5,000+", "Patients Treated", 0.3)}
          ${factCard("1,200+", "Smiles Restored & Aligned", 0.4)}
          ${factCard("6 Days", "Open Monday to Saturday", 0.4)}
        </div>
      </div>
    </div>
  </section>

  <!-- Services -->
  <section style="display:flex;justify-content:center;padding:60px 30px">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:96px">
        <div class="sec-head">
          <div class="bullet-title">
            ${sectionTitle("Our Service", "dark")}
            <h2 class="h2">Our Services</h2>
          </div>
          ${btn("See All Services", "/service")}
        </div>
        <div class="service-rows">
          ${services.slice(0, 4).map((s, i) => serviceRow(s, i)).join("")}
        </div>
      </div>
    </div>
  </section>

  <!-- Process -->
  <section style="display:flex;justify-content:center;padding:60px 0;overflow:hidden">
    <div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:96px" class="anim" data-anim="up" data-delay="0.3">
      <div class="container" style="padding:0 30px">
        <div class="sec-head" style="align-items:flex-end">
          <div style="display:flex;align-items:flex-end;gap:40px;flex-wrap:wrap">
            <div class="bullet-title" style="display:flex;flex-direction:column;gap:16px">
              ${sectionTitle("Our Process", "dark")}
              <h2 class="h2">Working Process</h2>
            </div>
            <p class="body-20" style="color:var(--nature-03);opacity:.75;max-width:478px">From your first visit to your final check-up, we simplify dental care. Our team ensures you achieve the smile you deserve—hassle-free.</p>
          </div>
        </div>
      </div>
      <div class="process-tabs" data-process>
        ${processData.map((d, i) => processCard(i, d, i === 0)).join("")}
      </div>
    </div>
  </section>

  <!-- Choose us / Before & After -->
  <section style="display:flex;flex-direction:column;align-items:center;gap:64px;padding:60px 0;overflow:hidden">
    <div class="container anim" data-anim="up" data-delay="0.3" style="padding:0 30px">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div class="bullet-title" style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
          ${sectionTitle("Why choose us", "dark")}
          <h2 class="h2">Before &amp; After Gallery.</h2>
        </div>
        <div class="choose-cards">
          <div class="choose-col">
            ${beforeAfter({ before: "/assets/ba-replacement-before.jpg", after: "/assets/ba-replacement-after.jpg", label: "Fixed & removable teeth replacement" })}
            ${featureCardIconTop("Fixed & Removable Teeth Replacement", "Expert crowns, bridges, and dentures crafted for comfort and a natural look — restoring full function to your smile.")}
          </div>
          <div class="choose-col">
            ${beforeAfter({ before: "/assets/ba-orthodontic-before.jpg", after: "/assets/ba-orthodontic-after.jpg", label: "Orthodontic treatment" })}
            ${featureCardIconTop("Orthodontic Treatment", "Braces and alignment solutions to straighten your teeth and perfect your bite, tailored to every age.")}
          </div>
          <div class="choose-col">
            ${beforeAfter({ before: "/assets/ba-rootcanal-before.jpg", after: "/assets/ba-rootcanal-after.jpg", label: "Root canal treatment" })}
            ${featureCardIconTop("Root Canal Treatment", "Gentle, precise root canal therapy that saves your natural teeth and relieves pain, performed with modern techniques.")}
          </div>
        </div>
      </div>
    </div>
    <div class="video-band">
      <video src="${IMG.video}" autoplay muted loop playsinline></video>
    </div>
  </section>

  <!-- Team -->
  <section style="display:flex;justify-content:center;padding:60px 30px 120px 30px">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div class="sec-head">
          <div class="bullet-title">
            ${sectionTitle("Your Dentist", "dark")}
            <h2 class="h2">Meet Your Dentist</h2>
          </div>
          ${btn("Book an Appointment", "/contact")}
        </div>
        ${doctorFeature(doctors[0])}
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section class="contact-section" style="background-image:url('${IMG.contactBg}')">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="position:relative;display:flex;justify-content:flex-start">
        <div class="contact-card">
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
    <img class="contact-image anim" data-anim="up-large" data-delay="0.5" src="${IMG.contactWoman}" alt="">
  </section>

  <!-- CTA -->
  <section class="cta-section">
    <div class="cta-content anim" data-anim="up" data-delay="0.3">
      <img class="cta-img" src="${IMG.cta.a}" style="left:268px;top:26px;width:268px;height:238px;border-radius:11px" alt="">
      <img class="cta-img" src="${IMG.cta.b}" style="right:60px;top:150px;width:204px;height:232px" alt="">
      <img class="cta-img" src="${IMG.cta.c}" style="right:20px;bottom:20px;width:210px;height:186px" alt="">
      <img class="cta-img" src="${IMG.cta.d}" style="left:766px;top:40px;width:187px;height:165px" alt="">
      <img class="cta-img" src="${IMG.cta.e}" style="right:174px;bottom:270px;width:164px;height:145px" alt="">
      <img class="cta-img" src="${IMG.cta.f}" style="left:150px;bottom:60px;width:168px;height:165px" alt="">
      <img class="cta-img" src="${IMG.cta.g}" style="left:48px;top:318px;width:204px;height:232px" alt="">
      <div class="cta-img-rows">
        <img src="${IMG.cta.row1}" alt="">
        <img src="${IMG.cta.row2}" alt="">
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

  <!-- Testimonials -->
  <section style="background:var(--primary);display:flex;justify-content:center;padding:120px 30px" class="testimonial-section">
    <div class="container anim" data-anim="up" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div class="sec-head">
          <div class="bullet-title" style="max-width:600px">
            ${sectionTitle("Client Testimonials & Reviews", "light")}
            <h2 class="h2" style="color:var(--white)">See what our amazing clients say about us!</h2>
          </div>
          ${btn("See All Services", "/service")}
        </div>
        <div class="testimonial-grid">
          ${testiPhoto(IMG.testi.photo1, IMG.testi.avatar1, "Mahmud Karim", "Marketing Coordinator", "Lahore Poly Clinic completely transformed my smile and boosted my confidence significantly.")}
          ${testiWhite(IMG.testi.whiteAvatar1, "Adison Dokidis", "Web Designer", "Lahore Poly Clinic turned my dental anxiety into a comfortable, positive experience. The team was incredibly professional and caring, taking the time to explain every step of my treatment. The clinic is modern and welcoming, and they made sure I was happy with the results. I finally love my smile!")}
          ${testiPhoto(IMG.testi.photo2, IMG.testi.avatar2, "Jessika Jimenes", "Founder", "Lahore Poly Clinic helped ease my dental fears and gave me a calm, uplifting experience.")}
          ${testiWhite(IMG.testi.whiteAvatar2, "Marilyn Schleifer", "Marketing Coordinator", "Lahore Poly Clinic helped ease my dental fears and gave me a calm, uplifting experience. The staff was highly skilled and compassionate, carefully walking me through each stage of treatment. The clinic feels fresh and inviting, and they ensured I was pleased with the outcome. I truly enjoy my smile now!")}
          ${testiPhoto(IMG.testi.photo3, IMG.testi.avatar3, "Mary McKee", "Teacher", "Lahore Poly Clinic turned my dental anxiety into a comfortable, positive experience.")}
          ${testiWhite(IMG.testi.whiteAvatar2, "Ashlynn Rhiel Madsen", "Dog Trainer", "The team at Lahore Poly Clinic exceeded my expectations. They didn't just fix my immediate issue; they created a comprehensive care plan that has dramatically improved my overall oral health. Their modern approach and friendly staff make every visit a pleasure. I will vistit again.")}
        </div>
      </div>
    </div>
  </section>

  <!-- Blog -->
  <section style="display:flex;justify-content:center;padding:120px 30px">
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
    title: "Lahore Poly Clinic — Brighten Your Smile Today",
    description: "At Lahore Poly Clinic, we believe everyone deserves a confident smile. Our skilled team offers personalized care using the latest technology for optimal results.",
    navVariant: "light",
    content,
    extraCss: `
      @media (max-width: 1359.98px) {
        .choose-cards { display: grid !important; grid-template-columns: 1fr 1fr; gap: 40px !important; }
        .testimonial-section { padding: 100px 30px !important; }
      }
      @media (max-width: 809.98px) {
        .choose-cards { display: flex !important; flex-direction: column; gap: 32px !important; }
        .testimonial-section { padding: 80px 20px !important; }
      }
    `,
  });
}
