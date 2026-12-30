const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const waLink = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
document.documentElement.classList.add("js");

/* ---------- Fill the page from constants.js ---------- */
$$("[data-text]").forEach((el) => {
  el.textContent = el.dataset.text.split(".").reduce((obj, key) => obj[key], SITE);
});
document.title = `${SITE.brand} ${SITE.tagline}`;
$("#heroBg").style.backgroundImage = `url("${SITE.hero.image}")`;
$("#aboutImg").src = SITE.about.image;
$("#aboutText").innerHTML = SITE.about.paragraphs.map((p) => `<p>${p}</p>`).join("");
$("#skills").innerHTML = SITE.about.skills.map((s) => `<li>${s}</li>`).join("");
$("#stats").innerHTML = SITE.stats
  .map((s) => `<div><strong data-count="${s.value}" data-suffix="${s.suffix}">${s.value}${s.suffix}</strong><span>${s.label}</span></div>`)
  .join("");

$("#gallery").innerHTML = SITE.work.map((w, i) => `
  <button class="shot photo" data-index="${i}" data-category="${w.category}">
    <img src="${w.image}" alt="${w.title}, ${w.category} photography" loading="lazy">
    <span class="cap glass">${w.title}<small>${w.category}</small></span>
  </button>`).join("");

const categories = ["All", ...new Set(SITE.work.map((w) => w.category))];
$("#filters").innerHTML = categories
  .map((c, i) => `<button type="button" data-filter="${c}" aria-pressed="${i === 0}">${c}</button>`)
  .join("");

$("#plans").innerHTML = SITE.packages.map((p) => `
  <article class="plan glass card reveal ${p.popular ? "popular" : ""}">
    ${p.popular ? '<span class="badge">Most popular</span>' : ""}
    <h3>${p.name}</h3>
    <p class="muted">${p.note}</p>
    <p class="price">${p.price}</p>
    <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    <a href="#book" class="btn ${p.popular ? "btn-gold" : "btn-glass"}" data-package="${p.name}">Choose ${p.name}</a>
  </article>`).join("");

$("#packageSelect").innerHTML =
  SITE.packages.map((p) => `<option value="${p.name}">${p.name} (${p.price})</option>`).join("") +
  '<option value="Custom">Custom / not sure yet</option>';

$("#contact").innerHTML = [
  ["WhatsApp", SITE.phoneDisplay], ["Email", SITE.email], ["Studio", SITE.location], ["Hours", SITE.hours]
].map(([k, v]) => `<li><small>${k}</small>${v}</li>`).join("");

$("#socials").innerHTML = SITE.socials.map((s) => `<a href="${s.url}">${s.name}</a>`).join("");
$("#year").textContent = new Date().getFullYear();
$("#waFloat").href = waLink(`Hi ${SITE.brand}, I'd like to ask about your photography packages.`);

/* If a photo fails to load, keep the gradient box instead of a broken icon */
$$(".photo img").forEach((im) => im.addEventListener("error", () => (im.style.visibility = "hidden")));

/* ---------- Navigation ---------- */
const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
const setMenu = (open) => {
  menu.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
};
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => e.target.tagName === "A" && setMenu(false));

const onScroll = () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
  let current = "home";
  $$("main section").forEach((s) => { if (s.getBoundingClientRect().top < 200) current = s.id; });
  $$("#menu a").forEach((a) => a.classList.toggle("active", a.hash === `#${current}`));
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Scroll animations and counters ---------- */
function countUp(el) {
  const end = Number(el.dataset.count), start = performance.now();
  const step = (now) => {
    const t = Math.min(Math.max((now - start) / 1500, 0), 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3))) + el.dataset.suffix;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    entry.target.querySelectorAll("[data-count]").forEach(countUp);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => observer.observe(el));

/* ---------- Gallery filter and lightbox ---------- */
const shots = $$(".shot");
$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  $$("#filters button").forEach((b) => b.setAttribute("aria-pressed", b === btn));
  shots.forEach((s) => {
    s.hidden = btn.dataset.filter !== "All" && s.dataset.category !== btn.dataset.filter;
  });
});

const lightbox = $("#lightbox");
let current = 0, lastFocus = null;
function showPhoto(i) {
  current = i;
  const w = SITE.work[i];
  $("#lbImg").src = w.image;
  $("#lbImg").alt = w.title;
  $("#lbCap").textContent = `${w.title} · ${w.category}`;
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  lastFocus?.focus();
}
function move(dir) {
  const visible = shots.filter((s) => !s.hidden).map((s) => Number(s.dataset.index));
  showPhoto(visible[(visible.indexOf(current) + dir + visible.length) % visible.length]);
}
$("#gallery").addEventListener("click", (e) => {
  const shot = e.target.closest(".shot");
  if (!shot) return;
  lastFocus = shot;
  showPhoto(Number(shot.dataset.index));
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  $("#lbClose").focus();
});
$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", () => move(-1));
$("#lbNext").addEventListener("click", () => move(1));
lightbox.addEventListener("click", (e) => e.target === lightbox && closeLightbox());
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") move(-1);
  if (e.key === "ArrowRight") move(1);
});

/* ---------- Booking via WhatsApp ---------- */
$("#plans").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-package]");
  if (btn) $("#packageSelect").value = btn.dataset.package;
});

const form = $("#bookForm");
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
form.elements.date.min = today.toISOString().slice(0, 10);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const message = [
    `Hi ${SITE.brand}, I'd like to book a session.`,
    "",
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Package: ${d.package}`,
    `Date: ${d.date}`,
    `Location: ${d.location || "-"}`,
    `Message: ${d.message || "-"}`
  ].join("\n");
  const url = waLink(message);
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.href = url; // popup blocked
});