// RedDent static site generator.
// Usage: node build.mjs  (writes HTML pages into the project root)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { homePage } from "./build/pages/home.mjs";
import { aboutPage, notFoundPage } from "./build/pages/about.mjs";
import { contactPage } from "./build/pages/contact.mjs";
import { serviceListPage, serviceDetailPage } from "./build/pages/services.mjs";
import { doctorsListPage, doctorDetailPage } from "./build/pages/doctors.mjs";
import { blogListPage, blogDetailPage } from "./build/pages/blog.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const data = {
  services: JSON.parse(readFileSync(join(root, "data/services.json"), "utf8")),
  doctors: JSON.parse(readFileSync(join(root, "data/doctors.json"), "utf8")),
  blog: JSON.parse(readFileSync(join(root, "data/blog.json"), "utf8")),
};

const pages = [
  { file: "index.html", html: homePage(data) },
  { file: "about/index.html", html: aboutPage(data) },
  { file: "contact/index.html", html: contactPage(data) },
  { file: "404.html", html: notFoundPage() },
  { file: "service/index.html", html: serviceListPage(data) },
  { file: "doctors/index.html", html: doctorsListPage(data) },
  { file: "blog/index.html", html: blogListPage(data) },
];

for (const s of data.services) {
  pages.push({ file: `service/${s.slug}/index.html`, html: serviceDetailPage(s, data) });
}
for (const d of data.doctors) {
  pages.push({ file: `doctors/${d.slug}/index.html`, html: doctorDetailPage(d, data) });
}
for (const b of data.blog) {
  pages.push({ file: `blog/${b.slug}/index.html`, html: blogDetailPage(b, data) });
}

for (const p of pages) {
  const out = join(root, p.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, p.html);
}
console.log(`wrote ${pages.length} pages`);
