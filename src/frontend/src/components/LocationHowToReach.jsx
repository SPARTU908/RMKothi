import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  Car,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Footprints,
  Mail,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Plane,
  Train,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "@tanstack/react-router";

const LOCATION_IMAGES = [
  "/assets/generated/hero-temple-shrine.dim_1200x700.jpg",
  "/assets/generated/rmk_entry/kothi_1.jpg",
  "/assets/generated/rmk_entry/kothi_2.jpg",
  "/assets/generated/rmk_entry/kothi_8.png",
  "/assets/generated/rmk_entry/kothi_9.png",
];

const LOCATION_FAQS = [
  {
    question: "How far is the hotel from the airport?",
    answerText:
      "Varanasi Airport is about 25 km away, around 50 minutes by car. Take a prepaid taxi or app cab to Godowlia or Bansphatak, then walk the last stretch.",
    renderAnswer: () => (
      <>
        Varanasi Airport is about 25 km away, around 50 minutes by car. Take a
        prepaid taxi or app cab to Godowlia or Bansphatak, then walk the last
        stretch.
      </>
    ),
  },
  {
    question: "Can a car reach the hotel door?",
    answerText:
      "No — cars stop at the edge of the old city. The last stretch is a short walk. Call us on +91 6390130639 if you need help with the final turn.",
    renderAnswer: () => (
      <>
        No — cars stop at the edge of the old city. The last stretch is a short
        walk. Call us on{" "}
        <a
          href="tel:+916390130639"
          className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
        >
          +91 6390130639
        </a>{" "}
        if you need help with the final turn.
      </>
    ),
  },
  {
    question: "Where can I park?",
    answerText:
      "There is no on-site parking. Ask us before you arrive for drop-off and nearby parking advice.",
    renderAnswer: (handleNavClick) => (
      <>
        There is no on-site parking.{" "}
        <a
          href="/#contact"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/#contact");
          }}
          className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
        >
          Ask us
        </a>{" "}
        before you arrive for drop-off and nearby parking advice.
      </>
    ),
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

function ImageLightbox({
  isOpen,
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
  title = "Rudreshwar Mahadeo Kothi",
}) {
  const [touchStart, setTouchStart] = useState(null);

  if (!isOpen || images.length === 0) return null;
  const currentImage = images[currentIndex];

  const handleTouchStart = (e) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchEnd = (e) => {
    if (!touchStart) return;
    const distance = touchStart - e.changedTouches[0].clientX;
    if (distance > 50) onNext();
    else if (distance < -50) onPrev();
    setTouchStart(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/95 z-50"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-50"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="absolute top-6 left-6 text-white text-sm font-medium">
              {title} - {currentIndex + 1} / {images.length}
            </div>

            <div
              className="relative w-full h-full flex items-center justify-center max-w-7xl"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <motion.img
                key={currentIndex}
                src={currentImage}
                alt={`${title} - Image ${currentIndex + 1}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="max-w-full max-h-[80vh] object-contain cursor-grab active:cursor-grabbing"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors group"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors group"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function LocationHowToReach() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis();
    window.lenis = lenis;
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.lenis = null;
    };
  }, []);

  const navLinks = [
    { href: "/#about", label: "About" },
    { href: "/rooms", label: "Rooms" },
    { href: "/#amenities", label: "Amenities" },
    { href: "/#gallery", label: "Gallery" },
    { href: "/reviews", label: "Reviews" },
    { href: "/#contact", label: "Contact" },
    { href: "/blog", label: "Blog" },
  ];

  const handleNavClick = (href) => {
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) {
        if (window.lenis) window.lenis.scrollTo(el, { offset: -120 });
        else el.scrollIntoView({ behavior: "smooth" });
      }
    } else if (href.startsWith("/#")) {
      navigate({ to: "/", hash: href.slice(2) });
    } else if (href.includes("#")) {
      const [path, hash] = href.split("#");
      navigate({ to: path, hash });
    } else {
      navigate({ to: href });
      window.scrollTo(0, 0);
    }
    setMobileMenuOpen(false);
  };

  const prevPhoto = () =>
    setActiveImgIdx(
      (i) => (i - 1 + LOCATION_IMAGES.length) % LOCATION_IMAGES.length
    );
  const nextPhoto = () =>
    setActiveImgIdx((i) => (i + 1) % LOCATION_IMAGES.length);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft") prevPhoto();
      else if (e.key === "ArrowRight") nextPhoto();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="relative min-h-screen font-body bg-background text-foreground">
      <Helmet>
        <title>
          How to Reach Kashi Vishwanath Temple | Location — RM Kothi
        </title>
        <meta
          name="description"
          content="How to reach Rudreshwar Mahadeo Kothi and Kashi Vishwanath Temple — airport, railway station and the walking route into the lane. Heritage stay in Varanasi."
        />
        <meta
          property="og:title"
          content="How to Reach Kashi Vishwanath Temple | Location — RM Kothi"
        />
        <meta
          property="og:description"
          content="How to reach Rudreshwar Mahadeo Kothi and Kashi Vishwanath Temple — airport, railway station and the walking route into the lane. Heritage stay in Varanasi."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://rmkothi.com/location-how-to-reach"
        />
        <meta
          property="og:image"
          content="https://rmkothi.com/assets/generated/hero-temple-shrine.dim_1200x700.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="How to Reach Kashi Vishwanath Temple | Location — RM Kothi"
        />
        <meta
          name="twitter:description"
          content="How to reach Rudreshwar Mahadeo Kothi and Kashi Vishwanath Temple — airport, railway station and the walking route into the lane. Heritage stay in Varanasi."
        />
        <meta
          name="twitter:image"
          content="https://rmkothi.com/assets/generated/hero-temple-shrine.dim_1200x700.jpg"
        />
        <link
          rel="canonical"
          href="https://rmkothi.com/location-how-to-reach"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Hotel",
                name: "Rudreshwar Mahadeo Kothi",
                description:
                  "Heritage stay in Varanasi at CK 37/29, Bansphatak, a few minutes' walk from Kashi Vishwanath Temple.",
                url: "https://rmkothi.com/location-how-to-reach",
                image:
                  "https://rmkothi.com/assets/generated/hero-temple-shrine.dim_1200x700.jpg",
                telephone: "+91 6390130639",
                numberOfRooms: 4,
                checkinTime: "12:00",
                checkoutTime: "11:00",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "CK 37/29, Bansphatak",
                  addressLocality: "Varanasi",
                  addressRegion: "Uttar Pradesh",
                  postalCode: "221001",
                  addressCountry: "IN",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: "25.311310",
                  longitude: "83.011680",
                },
              },
              {
                "@type": "FAQPage",
                mainEntity: LOCATION_FAQS.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answerText,
                  },
                })),
              },
            ],
          })}
        </script>
      </Helmet>

      {/* Navigation Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] border-b border-black/5">
        <nav className="max-w-[100rem] mx-auto px-6 sm:px-12 lg:px-20 h-[6.5rem] lg:h-[8.5rem] flex items-center justify-between">
          <div className="flex-1 flex justify-start">
            <button
              type="button"
              onClick={() => handleNavClick("/")}
              className="relative shrink-0 block overflow-hidden"
            >
              <img
                src="/Rudreshwar%20Mahadeo%20Kothi.png"
                alt="Rudreshwar Mahadeo Kothi Logo"
                className="h-20 lg:h-[7.5rem] w-auto object-contain origin-left"
              />
            </button>
          </div>

          <ul className="hidden lg:flex flex-1 items-center justify-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold text-zinc-600 hover:text-black transition-colors py-2 group"
                >
                  {link.label}
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary transition-all duration-400 ease-out group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex-1 flex justify-end items-center gap-4">
            <Button
              onClick={() =>
                window.open(
                  "https://live.ipms247.com/booking/book-rooms-rudreshwarmahadeokothibyvns",
                  "_blank"
                )
              }
              className="hidden sm:flex bg-primary text-white hover:bg-black hover:text-white transition-colors duration-500 text-xs sm:text-sm tracking-[0.15em] uppercase px-8 sm:px-10 py-6 sm:py-7 rounded-none font-semibold shadow-none"
            >
              Book Now
            </Button>
            <button
              type="button"
              className="lg:hidden p-3 bg-zinc-50 hover:bg-zinc-100 transition-colors text-black border border-zinc-200"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t border-zinc-100 overflow-hidden shadow-2xl absolute w-full left-0 top-full"
            >
              <div className="px-6 py-8 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="py-2 text-sm uppercase tracking-widest font-medium text-zinc-600 hover:text-black transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-6 mt-2 border-t border-zinc-100">
                  <Button
                    onClick={() =>
                      window.open(
                        "https://live.ipms247.com/booking/book-rooms-rudreshwarmahadeokothibyvns",
                        "_blank"
                      )
                    }
                    className="bg-primary text-white w-full rounded-none py-7 font-semibold tracking-[0.1em] uppercase text-sm"
                  >
                    Book Your Stay
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pt-[6.5rem] lg:pt-[8.5rem]">
        {/* Hero & Location Overview */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-secondary/30 border-b border-border">
          <div className="max-w-6xl mx-auto">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-8"
            >
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("/");
                }}
                className="hover:text-primary transition-colors"
              >
                Home
              </a>
              <span>/</span>
              <span className="text-foreground font-medium">
                Location: How to Reach Us
              </span>
            </nav>

            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              {/* Intro Copy */}
              <div className="lg:col-span-6 space-y-5">
                <motion.div variants={fadeUp}>
                  <div className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-1.5 shadow-2xs">
                    <Navigation className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                      CK 37/29, Bansphatak, Varanasi 221001
                    </span>
                  </div>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="font-display text-4xl sm:text-5xl font-semibold text-foreground leading-[1.12] tracking-tight"
                >
                  Location: How to Reach Us and Kashi Vishwanath Temple
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="text-muted-foreground text-base sm:text-lg leading-relaxed"
                >
                  Rudreshwar Mahadeo Kothi stands at CK 37/29, Bansphatak,
                  Varanasi, Uttar Pradesh 221001 — in the old city, a few
                  minutes&apos; walk from Kashi Vishwanath Temple. The address
                  is simple; the last part of the journey is on foot, because
                  the lanes of the old city are for walking. This page explains
                  every way in, so you arrive without stress. Staying here puts
                  you in one of the best hotels in Varanasi for walking access
                  to the temple, the ghats and the old city.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="flex flex-wrap gap-1.5 pt-1"
                >
                  {[
                    "25 km from VNS Airport",
                    "Drop-off at Godowlia / Bansphatak",
                    "24-Hour Front Desk",
                    "Luggage Storage Available",
                  ].map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs font-normal rounded-full bg-card border border-border text-foreground"
                    >
                      {tag}
                    </Badge>
                  ))}
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  className="flex flex-wrap gap-3 pt-3"
                >
                  <a
                    href="tel:+916390130639"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-7 py-3.5 text-sm sm:text-base font-medium shadow-sm transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call +91 6390130639
                  </a>
                  <Button
                    onClick={() =>
                      window.open(
                        "https://live.ipms247.com/booking/book-rooms-rudreshwarmahadeokothibyvns",
                        "_blank"
                      )
                    }
                    size="lg"
                    variant="outline"
                    className="border-border bg-card rounded-full px-7 py-6 text-base"
                  >
                    Book Direct
                  </Button>
                </motion.div>
              </div>

              {/* Interactive Photo Viewer */}
              <motion.div variants={fadeUp} className="lg:col-span-6 space-y-3">
                <div
                  onClick={() => setLightboxOpen(true)}
                  className="relative h-72 sm:h-96 rounded-3xl overflow-hidden bg-muted border border-border shadow-md cursor-zoom-in group"
                >
                  <img
                    src={LOCATION_IMAGES[activeImgIdx]}
                    alt={`Rudreshwar Mahadeo Kothi Bansphatak entrance ${
                      activeImgIdx + 1
                    }`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prevPhoto();
                    }}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/75 text-white rounded-full p-2 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      nextPhoto();
                    }}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/75 text-white rounded-full p-2 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                    {activeImgIdx + 1} / {LOCATION_IMAGES.length} • Click to
                    zoom
                  </span>
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-5 gap-2">
                  {LOCATION_IMAGES.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      className={`h-14 sm:h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        idx === activeImgIdx
                          ? "border-primary scale-105"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Three Arrival Modes: Airport, Rail & Road */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 bg-background">
          <div className="max-w-5xl mx-auto space-y-10">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid gap-8"
            >
              {/* From Varanasi Airport (VNS) */}
              <motion.div
                variants={fadeUp}
                className="bg-card rounded-3xl border border-border p-7 sm:p-10 shadow-xs space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Plane className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-primary">
                      By Air • ~25 km / ~50 Mins
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                      From Varanasi Airport (VNS)
                    </h2>
                  </div>
                </div>

                <p className="text-muted-foreground text-base leading-relaxed">
                  Varanasi Airport is about 25 km from the haveli, around 50
                  minutes by car in normal traffic. Take a prepaid taxi or an
                  app cab from the airport to Godowlia or Bansphatak — the car
                  will drop you at the nearest point the lanes allow, and the
                  last stretch is a short walk. Tell the driver{" "}
                  <strong className="text-foreground">
                    &apos;Bansphatak, near Kashi Vishwanath Temple&apos;
                  </strong>{" "}
                  and call us on{" "}
                  <a
                    href="tel:+916390130639"
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    +91 6390130639
                  </a>{" "}
                  if you need help with the final turn. If you arrive late at
                  night, tell us your flight time when you book; the front desk
                  is open 24 hours. Read our{" "}
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/blog");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    guide on how to reach Kashi Vishwanath Temple
                  </a>{" "}
                  for more detail.
                </p>
              </motion.div>

              {/* From the Railway Stations */}
              <motion.div
                variants={fadeUp}
                className="bg-card rounded-3xl border border-border p-7 sm:p-10 shadow-xs space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Train className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-primary">
                      By Rail • ~30–40 Mins from Junction
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                      From the Railway Stations
                    </h2>
                  </div>
                </div>

                <p className="text-muted-foreground text-base leading-relaxed">
                  Varanasi Junction is the main station, about 30 to 40 minutes
                  by car from the old city depending on traffic. Banaras station
                  is closer to the old city. From either station, take an auto
                  or a taxi to Godowlia, then walk into the lane. If you arrive
                  by overnight train, ask us about early check-in when you book
                  — it is available on request, subject to availability and a
                  fee. Our{" "}
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/blog");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    2-day Varanasi itinerary
                  </a>{" "}
                  assumes you arrive by train or flight and plans the first day
                  accordingly.
                </p>
              </motion.div>

              {/* By Road, and the Last Walk */}
              <motion.div
                variants={fadeUp}
                className="bg-card rounded-3xl border border-border p-7 sm:p-10 shadow-xs space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Car className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-widest uppercase text-primary">
                      Driving &amp; Final Pedestrian Lane
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                      By Road, and the Last Walk
                    </h2>
                  </div>
                </div>

                <p className="text-muted-foreground text-base leading-relaxed">
                  If you drive to Varanasi, note that there is no on-site
                  parking at the haveli and the old-city lanes do not allow
                  cars. Ask us before you arrive for drop-off and nearby parking
                  advice — we will tell you where to leave the car and how to
                  walk in. The final walk is short and flat, but the lanes are
                  uneven and crowded, so travel light: a small bag you can carry
                  is far better than a large suitcase on wheels. Luggage storage
                  is available at the front desk if you arrive before check-in
                  or leave after check-out.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Where You Are Once You Arrive */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 bg-secondary/30">
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="bg-card rounded-3xl border border-border p-8 sm:p-12 shadow-xs space-y-6"
            >
              <motion.div variants={fadeUp} className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 text-primary text-xs font-semibold tracking-widest uppercase">
                  <Footprints className="w-4 h-4" />
                  <span>Everything Within Walking Distance</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  Where You Are Once You Arrive
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  From the door: Kashi Vishwanath Temple is a few minutes&apos;
                  walk — see the{" "}
                  <a
                    href="/hotel-near-kashi-vishwanath-temple"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/hotel-near-kashi-vishwanath-temple");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    hotel near Kashi Vishwanath Temple
                  </a>
                  . Dashashwamedh Ghat is about 10 minutes on foot — see the{" "}
                  <a
                    href="/hotel-near-dashashwamedh-ghat"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/hotel-near-dashashwamedh-ghat");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    hotel near Dashashwamedh Ghat
                  </a>
                  . The evening Ganga Aarti is at Dashashwamedh, and the other
                  ghats are a short walk or boat ride away — see the{" "}
                  <a
                    href="/hotel-near-ganga-ghat-varanasi"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/hotel-near-ganga-ghat-varanasi");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    hotel near Ganga ghat
                  </a>
                  . Godowlia market is walkable — see the{" "}
                  <a
                    href="/hotel-near-godowlia-varanasi"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/hotel-near-godowlia-varanasi");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    hotel near Godowlia
                  </a>
                  .
                </p>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Check-in is from 12:00 noon and check-out is at 11:00 AM. If
                  anything about the journey is unclear, call us on{" "}
                  <a
                    href="tel:+916390130639"
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    +91 6390130639
                  </a>{" "}
                  before you travel — a two-minute call is better than a wrong
                  turn in the lanes. See our{" "}
                  <a
                    href="/rooms"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/rooms");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    heritage rooms in Varanasi
                  </a>
                  , or{" "}
                  <a
                    href="https://live.ipms247.com/booking/book-rooms-rudreshwarmahadeokothibyvns"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    book direct
                  </a>{" "}
                  for the best rate.
                </p>
              </motion.div>

              <motion.div
                variants={stagger}
                className="grid sm:grid-cols-3 gap-4 pt-2"
              >
                {[
                  {
                    icon: MapPin,
                    label: "Exact Address",
                    value: "CK 37/29, Bansphatak, Varanasi 221001",
                  },
                  {
                    icon: Clock,
                    label: "Check-In & Check-Out",
                    value: "From 12:00 noon • Out at 11:00 AM",
                  },
                  {
                    icon: Briefcase,
                    label: "Luggage & Arrival Support",
                    value: "24-hour front desk & luggage storage",
                  },
                ].map(({ icon: IconComp, label, value }) => (
                  <motion.div
                    key={label}
                    variants={fadeUp}
                    className="rounded-2xl bg-secondary/40 border border-border p-4 space-y-1"
                  >
                    <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-widest">
                      <IconComp className="w-4 h-4" />
                      <span>{label}</span>
                    </div>
                    <p className="text-sm font-medium text-foreground pt-1">
                      {value}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap gap-3 pt-2"
              >
                <a
                  href="tel:+916390130639"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-3.5 text-sm sm:text-base font-medium transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call +91 6390130639
                </a>
                <Button
                  onClick={() => handleNavClick("/rooms")}
                  size="lg"
                  variant="outline"
                  className="border-border rounded-full px-8"
                >
                  View Heritage Rooms
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Frequently Asked Questions */}
        <section id="faq" className="py-20 sm:py-28 px-4 sm:px-6 bg-background">
          <div className="max-w-4xl mx-auto">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.div variants={fadeUp} className="text-center mb-12">
                <p className="text-sm font-medium tracking-widest uppercase text-primary mb-3">
                  Have Questions?
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  Frequently Asked Questions
                </h2>
              </motion.div>

              <motion.div variants={stagger} className="space-y-3">
                {LOCATION_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <motion.div
                      key={faq.question}
                      variants={fadeUp}
                      className="bg-card border border-border rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                      >
                        <span className="font-semibold text-foreground text-sm sm:text-base">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-primary" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-muted-foreground leading-relaxed border-t border-border/50">
                              {faq.renderAnswer(handleNavClick)}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer-gradient bg-zinc-950 text-white pt-24 pb-12 px-4 sm:px-6 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white/95 px-6 py-4 rounded-xl shadow-lg border border-white/10 inline-block">
                <img
                  src="/Rudreshwar%20Mahadeo%20Kothi.png"
                  alt="Rudreshwar Mahadeo Kothi Logo"
                  className="h-20 sm:h-32 w-auto object-cover"
                />
              </div>
              <p className="text-zinc-400 leading-relaxed text-base max-w-sm">
                A 300-year-old heritage haveli offering royal elegance and deep
                spirituality in the heart of ancient Varanasi.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold text-sm uppercase tracking-widest text-zinc-100">
                  Reach Us
                </h4>
                <ul className="space-y-3 text-sm text-zinc-400">
                  <li>
                    <a
                      href="tel:+916390130639"
                      className="flex items-start gap-2.5 hover:text-white transition-colors"
                    >
                      <Phone className="w-4 h-4 mt-0.5 text-primary" />
                      <span>
                        +91 6390130639
                        <br />
                        +91 9335106436
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:rmkothivns@gmail.com"
                      className="flex items-center gap-2.5 hover:text-white transition-colors"
                    >
                      <Mail className="w-4 h-4 text-primary" />
                      <span>rmkothivns@gmail.com</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-sm uppercase tracking-widest text-zinc-100">
                  Location
                </h4>
                <div className="flex items-start gap-2.5 text-sm text-zinc-400">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <span>
                    CK 37/29, Bansphatak,
                    <br />
                    Near Kashi Vishwanath Temple
                    <br />
                    Varanasi 221001, UP, India
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-sm uppercase tracking-widest text-zinc-100">
                  Quick Links
                </h4>
                <ul className="space-y-2.5 text-sm text-zinc-400">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.href);
                        }}
                        className="hover:text-primary transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-800/80 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
            <p>
              © {new Date().getFullYear()} Rudreshwar Mahadeo Kothi. All rights
              reserved. Managed by Dr V.N. Singh.
            </p>
          </div>
        </div>
      </footer>

      {/* Image Lightbox */}
      <ImageLightbox
        isOpen={lightboxOpen}
        images={LOCATION_IMAGES}
        currentIndex={activeImgIdx}
        onClose={() => setLightboxOpen(false)}
        onPrev={prevPhoto}
        onNext={nextPhoto}
        title="Rudreshwar Mahadeo Kothi"
      />
    </div>
  );
}
