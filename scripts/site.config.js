// AnshuBlends — single source of truth for content.
// Edit this file to update services, prices, hours, contact info, and the
// booking link. Framework-free ES module, imported by the browser.

export const config = {
  brand: {
    name: "AnshuBlends",
    tagline: "Confidence Starts Here",
    subTagline: "Crafted for Your Style",
    about:
      "AnshuBlends is all about clean cuts, sharp fades, and helping you look your best.",
  },

  // ── Booking ─────────────────────────────────────────────────────────────
  // Powered by a Google Calendar Appointment Schedule — Google handles
  // availability and writes bookings straight to the calendar.
  // To change it: copy your scheduling link, strip the "/u/0/" part, and use
  //   embedUrl = "<that link>?gv=true"   (shown inline, in a frame)
  //   pageUrl  = "<that link>"           (the full-page fallback link)
  booking: {
    embedUrl:
      "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2OauPXFeONDM28Aw_Xnq1rwfv4gv9J2Pqr9Kp3no2l3obWPpyDtZ4hPE0dK8v8HXduHw6_Zz5F?gv=true",
    pageUrl:
      "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2OauPXFeONDM28Aw_Xnq1rwfv4gv9J2Pqr9Kp3no2l3obWPpyDtZ4hPE0dK8v8HXduHw6_Zz5F",
  },

  // ── Services ────────────────────────────────────────────────────────────
  // price: null marks an included add-on (shown as a pill, not a priced card).
  services: [
    {
      name: "Fades + Trims",
      price: 20,
      description: "Taper, fades, burst fades, and more.",
      featured: true,
    },
    {
      name: "Premium — Beard + Haircut",
      price: 25,
      description: "The full treatment: haircut paired with a beard service.",
      featured: true,
    },
    {
      name: "Beards",
      price: 10,
      description: "Beard lineup, beard trim, and beard shaping.",
    },
    {
      name: "Trimming",
      price: 15,
      description: "Scissor trim, cleanup, and length reduction.",
    },
    {
      name: "Eyebrow Shape-up + Slits",
      price: null,
      description: "Eyebrow shape-up with optional slits.",
    },
    {
      name: "Enhancements",
      price: null,
      description: "Line-up spray + white pencil detailing.",
    },
  ],

  // ── What I promise you ───────────────────────────────────────────────────
  promises: [
    {
      title: "Non-toxic products",
      detail: "Only clean, skin-safe products on every client.",
    },
    {
      title: "Clean & safe environment",
      detail: "Sanitized tools and a welcoming space, every visit.",
    },
  ],

  // ── Offer ───────────────────────────────────────────────────────────────
  offer: {
    headline: "Every 4th Haircut Free",
    detail: "Loyalty that pays off — your fourth cut is on the house.",
  },

  // ── Contact + location ───────────────────────────────────────────────────
  contact: {
    phone: "(862) 462-5360",
    phoneHref: "tel:+18624625360",
    email: "anshublends@gmail.com",
    // Add real handles to show these buttons; empty ones are hidden.
    socials: [
      { label: "Instagram", href: "" },
      { label: "TikTok", href: "" },
    ],
  },
  location: {
    address: "14 Pfrommer Ave, Budd Lake, NJ",
    mapsQuery: "14 Pfrommer Ave, Budd Lake, NJ 07828",
  },

  // ── Shop hours (display only — Google booking is the real availability) ────
  // 0 = Sunday … 6 = Saturday. Omit a day to mark it closed in the footer.
  hours: {
    2: { open: "10:00", close: "19:00" }, // Tue
    3: { open: "10:00", close: "19:00" }, // Wed
    4: { open: "10:00", close: "19:00" }, // Thu
    5: { open: "10:00", close: "19:00" }, // Fri
    6: { open: "10:00", close: "19:00" }, // Sat
  },
};
