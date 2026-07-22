import { esc, btn, sectionTitle, shell } from "../lib.mjs";
import { blogCard } from "./home.mjs";

/* Blog list alternates card sizes by index (large, normal, large, normal, ...) */
function blogCardByIndex(b, i) {
  const large = i % 2 === 0;
  return `
  <a class="blog-card${large ? " large" : ""}" href="/blog/${b.slug}">
    <span class="bc-cat">${esc(b.tag)}</span>
    <span class="bc-imgwrap"><img class="bc-img" src="${b.image ? b.image.src : ""}" alt="${esc(b.title)}"></span>
    <span class="bc-title">${esc(b.title)}</span>
  </a>`;
}

export function blogListPage({ blog }) {
  const content = `
  <section style="display:flex;justify-content:center;padding:170px 30px 120px 30px;overflow:hidden" class="blog-pad anim" data-anim="up" data-delay="0.3">
    <div class="container">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div style="display:flex;align-items:center;gap:16px;width:100%" class="blog-head">
          <div style="flex:1;display:flex;flex-direction:column;align-items:flex-start;gap:16px">
            ${sectionTitle("Blog", "dark")}
            <h1 class="h1">Our Blogs</h1>
          </div>
          <p class="body-16" style="max-width:568px;flex:1;color:var(--black)">Explore our full range of dental care services—from routine checkups and cleanings to advanced cosmetic and restorative treatments, all tailored to your unique smile.</p>
        </div>
        <div data-loadmore-group>
          <div class="blog-grid-home">
            ${blog.map((b, i) => `<div${i >= 8 ? ' class="lm-hidden-wrap"' : ""} style="display:flex">${blogCardByIndex(b, i)}</div>`).join("")}
          </div>
          <div class="load-more-wrap">
            <button class="load-more" data-loadmore>Load More</button>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;

  return shell({
    title: "Our Blogs — Lahore Poly Clinic",
    description: "Dental care tips, guides, and news from the Lahore Poly Clinic team.",
    navVariant: "dark",
    content,
    extraCss: `
      .lm-hidden-wrap { display: none !important; }
      .blog-grid-home > div > .blog-card { width: 100%; }
      @media (max-width: 1359.98px) {
        .blog-pad { padding: 170px 30px 100px 30px !important; }
        .blog-head { flex-direction: column !important; align-items: flex-start !important; gap: 24px !important; }
      }
      @media (max-width: 809.98px) { .blog-pad { padding: 140px 20px 80px 20px !important; } }
    `,
  });
}

export function blogDetailPage(b, { blog }) {
  const related = blog.filter((x) => x.slug !== b.slug).slice(0, 4);
  const content = `
  <section style="display:flex;justify-content:center;padding:140px 30px 60px 30px" class="blogd-pad">
    <div class="container anim" data-anim="up-small" data-delay="0.3">
      <div class="blogd-card">
        <div style="display:flex;flex-direction:column;gap:40px">
          <div style="display:flex;flex-direction:column;gap:48px">
            <h1 class="h1-64" style="text-align:center">${esc(b.title)}</h1>
            ${b.image ? `<img class="hero-img" src="${b.image.src}" alt="${esc(b.title)}">` : ""}
          </div>
          ${b.topContent ? `<div class="rich-text">${b.topContent}</div>` : ""}
        </div>
        ${b.bottomContent ? `<div class="rich-text">${b.bottomContent}</div>` : ""}
      </div>
    </div>
  </section>

  <section style="background:var(--nature-02);display:flex;justify-content:center;padding:60px 30px 120px 30px" class="blogd-rel-pad">
    <div class="container anim" data-anim="up-small" data-delay="0.3">
      <div style="display:flex;flex-direction:column;gap:80px">
        <div class="sec-head" style="align-items:flex-end">
          <div class="bullet-title" style="max-width:670px">
            ${sectionTitle("Blog", "dark")}
            <h2 class="h2">Recent Blogs</h2>
          </div>
          ${btn("See All Blogs", "/blog")}
        </div>
        <div class="blog-grid-home">
          ${related.map((r) => blogCard(r)).join("")}
        </div>
      </div>
    </div>
  </section>
  `;

  return shell({
    title: `${b.title} — Lahore Poly Clinic`,
    description: b.title,
    navVariant: "dark",
    content,
    extraCss: `
      @media (max-width: 809.98px) {
        .blogd-pad { padding: 120px 20px 40px 20px !important; }
        .blogd-rel-pad { padding: 50px 20px 80px 20px !important; }
        .blogd-card .h1-64 { font-size: 36px; letter-spacing: -2px; }
      }
    `,
  });
}
