export const config = {
  matcher: [
    "/rooms",
    "/rooms/kashi-family-suite",
    "/rooms/superior-room-terrace",
    "/rooms/standard-room",
    "/heritage-hotel-in-varanasi",
    "/hotel-near-kashi-vishwanath-temple",
    "/hotel-near-dashashwamedh-ghat",
    "/hotel-near-ganga-aarti-varanasi",
    "/hotel-near-ganga-ghat-varanasi",
    "/hotel-near-godowlia-varanasi",
    "/temple-rituals-and-puja",
    "/location-how-to-reach",
    "/reviews",
  ],
};

const SITE_URL = "https://rmkothi.com";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

const META = {
  "/rooms": {
    title: "Heritage Rooms in Varanasi | Rudreshwar Mahadeo Kothi",
    description:
      "Four heritage rooms in a 300-year-old haveli near Kashi Vishwanath Temple — family suite, terrace room and standard room. Free Wi-Fi, AC, 24-hour front desk.",
  },
  "/rooms/kashi-family-suite": {
    title: "Kashi Family Suite in Varanasi | RM Kothi",
    description:
      "Stay together in the Kashi Family Suite — a heritage family suite in Varanasi, minutes from Kashi Vishwanath Temple. Ideal for families and groups.",
  },
  "/rooms/superior-room-terrace": {
    title: "Superior Room with Terrace in Varanasi | RM Kothi",
    description:
      "Wake up to open sky in our Superior Room with Terrace — a heritage room with terrace in Varanasi, minutes from Kashi Vishwanath Temple.",
  },
  "/rooms/standard-room": {
    title: "Standard Room in Varanasi | Budget Heritage Stay — RM Kothi",
    description:
      "Our most affordable heritage room in Varanasi — king bed, workspace, blackout curtains and sound-insulated walls, minutes from Kashi Vishwanath Temple.",
  },
  "/heritage-hotel-in-varanasi": {
    title: "Heritage Hotel in Varanasi | 300-Year-Old Haveli — RM Kothi",
    description:
      "Stay in a genuine 300-year-old haveli — a heritage hotel in Varanasi near Kashi Vishwanath Temple. Four rooms, old-city lanes, personal service.",
  },
  "/hotel-near-kashi-vishwanath-temple": {
    title: "Hotel Near Kashi Vishwanath Temple | Walk to Darshan",
    description:
      "Stay a few minutes' walk from Kashi Vishwanath Temple at Rudreshwar Mahadeo Kothi, a heritage haveli hotel in Varanasi. Walk to darshan, any time.",
  },
  "/hotel-near-dashashwamedh-ghat": {
    title: "Hotel Near Dashashwamedh Ghat | 10-Min Walk — RM Kothi",
    description:
      "Stay about 10 minutes' walk from Dashashwamedh Ghat at Rudreshwar Mahadeo Kothi — heritage haveli hotel near the Ganga Aarti in Varanasi.",
  },
  "/hotel-near-ganga-aarti-varanasi": {
    title: "Hotel Near Ganga Aarti Varanasi | Walk to the Aarti",
    description:
      "Stay near the Ganga Aarti at Dashashwamedh Ghat — Rudreshwar Mahadeo Kothi is a heritage haveli hotel about 10 minutes' walk from the evening aarti.",
  },
  "/hotel-near-ganga-ghat-varanasi": {
    title: "Hotel Near Ganga Ghat Varanasi | Walk to the River",
    description:
      "Stay near the Ganga ghats at Rudreshwar Mahadeo Kothi — heritage haveli hotel in Varanasi, a short walk to Dashashwamedh Ghat and the riverfront.",
  },
  "/hotel-near-godowlia-varanasi": {
    title: "Hotel Near Godowlia Varanasi | Market & Food Walk",
    description:
      "Stay near Godowlia market at Rudreshwar Mahadeo Kothi — heritage haveli hotel in Varanasi, walkable to street food, shopping and the temple.",
  },
  "/temple-rituals-and-puja": {
    title: "Rudrabhishek & Puja in Varanasi | Temple Rituals — RM Kothi",
    description:
      "Arrange Rudrabhishek or Mahamrityunjaya Path in Varanasi with help from Rudreshwar Mahadeo Kothi — heritage stay near Kashi Vishwanath Temple.",
  },
  "/location-how-to-reach": {
    title: "How to Reach Kashi Vishwanath Temple | Location — RM Kothi",
    description:
      "How to reach Rudreshwar Mahadeo Kothi and Kashi Vishwanath Temple — airport, railway station and the walking route into the lane. Heritage stay in Varanasi.",
  },
  "/reviews": {
    title: "Rudreshwar Mahadeo Kothi Reviews | Guests on RM Kothi",
    description:
      "Read Rudreshwar Mahadeo Kothi reviews — guests rate this heritage haveli hotel in Varanasi highly, including 5.0 on Airbnb. Near Kashi Vishwanath Temple.",
  },
};

const escapeHtml = (str) =>
  str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export default async function middleware(request) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, "") || "/";
  const meta = META[path];

  if (!meta) return;

  const res = await fetch(new URL("/index.html", request.url));
  let html = await res.text();

  const title = escapeHtml(meta.title);
  const desc = escapeHtml(meta.description);
  const pageUrl = `${SITE_URL}${path}`;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);

  const descTag = `<meta name="description" content="${desc}" />`;
  if (/<meta\s+name="description"[^>]*>/i.test(html)) {
    html = html.replace(/<meta\s+name="description"[^>]*>/i, descTag);
  } else {
    html = html.replace("</head>", `  ${descTag}\n  </head>`);
  }

  html = html
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "")
    .replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, "")
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi, "");

  const socialTags = `
  <link rel="canonical" href="${pageUrl}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${pageUrl}" />
  <meta property="og:image" content="${DEFAULT_IMAGE}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${DEFAULT_IMAGE}" />`;

  html = html.replace("</head>", `${socialTags}\n  </head>`);

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
