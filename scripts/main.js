// Renders content from site.config.js and wires page interactions.
import { config } from "./site.config.js";

const $ = (sel) => document.querySelector(sel);
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** "19:00" → "7 PM", "10:30" → "10:30 AM" */
function formatTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${h12} ${ampm}` : `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}

/** Group consecutive open weekdays with identical hours into readable segments. */
function hoursSummary() {
  const { hours } = config;
  const segments = [];
  let seg = null;
  for (let d = 0; d <= 6; d++) {
    const h = hours[d];
    const key = h ? `${h.open}-${h.close}` : null;
    if (key && seg && seg.key === key && seg.end === d - 1) {
      seg.end = d;
    } else if (key) {
      seg = { start: d, end: d, key, h };
      segments.push(seg);
    } else {
      seg = null;
    }
  }
  return segments
    .map((s) => {
      const days =
        s.start === s.end ? DAYS[s.start] : `${DAYS[s.start]}–${DAYS[s.end]}`;
      return `${days} · ${formatTime(s.h.open)} – ${formatTime(s.h.close)}`;
    })
    .join("   •   ");
}

function renderServices() {
  const priced = config.services.filter((s) => s.price != null);
  $("#services-grid").innerHTML = priced
    .map(
      (s) => `
      <article class="service ${s.featured ? "is-featured" : ""}">
        <div class="service__top">
          <h3 class="service__name">${s.name}</h3>
          <span class="service__price">$${s.price}</span>
        </div>
        <p class="service__desc">${s.description}</p>
        <div class="service__meta">
          <button class="service__book" data-book>Book →</button>
        </div>
      </article>`
    )
    .join("");

  // Cursor-follow glow on cards.
  $("#services-grid")
    .querySelectorAll(".service")
    .forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });

  // Included add-ons.
  const addons = config.services.filter((s) => s.price == null);
  $("#addons").innerHTML = addons
    .map(
      (a) => `
      <span class="addon">
        <b>${a.name}</b>
        <span class="addon__tag">Included</span>
      </span>`
    )
    .join("");
}

function renderPromises() {
  $("#promise-grid").innerHTML = config.promises
    .map(
      (p, i) => `
      <div class="promise__card">
        <div class="promise__num">0${i + 1}</div>
        <h3 class="promise__title">${p.title}</h3>
        <p class="promise__detail">${p.detail}</p>
      </div>`
    )
    .join("");
}

function renderBooking() {
  $("#booking-frame").src = config.booking.embedUrl;
  $("#booking-link").href = config.booking.pageUrl;
}

function renderContact() {
  const { contact, location } = config;
  const socials = contact.socials
    .filter((s) => s.href)
    .map(
      (s) => `<a class="btn btn--ghost" href="${s.href}" target="_blank" rel="noopener">${s.label}</a>`
    )
    .join("");

  $("#contact-details").innerHTML = `
    <a class="contact__row" href="${contact.phoneHref}">
      <span class="k">Phone</span>
      <span class="v">${contact.phone}</span>
    </a>
    <a class="contact__row" href="mailto:${contact.email}">
      <span class="k">Email</span>
      <span class="v">${contact.email}</span>
    </a>
    <div class="contact__row">
      <span class="k">Location</span>
      <span class="v">${location.address}</span>
    </div>
    ${socials ? `<div class="contact__socials">${socials}</div>` : ""}
  `;

  $("#map-frame").src = `https://www.google.com/maps?q=${encodeURIComponent(
    location.mapsQuery
  )}&output=embed`;
}

function renderStatic() {
  $("#hero-about").textContent = config.brand.about;
  $("#offer-headline").textContent = config.offer.headline;
  $("#offer-detail").textContent = config.offer.detail;
  $("#footer-hours").textContent = hoursSummary();
  $("#year").textContent = new Date().getFullYear();
}

function wireNav() {
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-stuck", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Any "Book" button that isn't a plain anchor scrolls to the booker.
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-book]");
    if (!btn) return;
    e.preventDefault();
    $("#book").scrollIntoView({ behavior: "smooth" });
  });
}

renderStatic();
renderServices();
renderPromises();
renderBooking();
renderContact();
wireNav();
