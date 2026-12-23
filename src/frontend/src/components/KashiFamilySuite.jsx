import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  ExternalLink,
  Flame,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wifi,
  Wind,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "@tanstack/react-router";

const SUITE_IMAGES = [
  "/assets/generated/kashi-suite/room-kashi-suite-1.dim_600x400.jpg",
  "/assets/generated/kashi-suite/room-kashi-suite-2.dim_600x400.jpg",
  "/assets/generated/kashi-suite/room-kashi-suite-3.dim_600x400.jpg",
  "/assets/generated/kashi-suite/room-kashi-suite-4.dim_600x400.jpg",
  "/assets/generated/kashi-suite/room-kashi-suite-5.dim_600x400.jpg",
  "/assets/generated/kashi-suite/room-kashi-suite-6.dim_600x400.jpg",
  "/assets/generated/kashi-suite/room-kashi-suite-7.dim_600x400.jpg",
  "/assets/generated/kashi-suite/room-kashi-suite-8.dim_600x400.jpg",
];

const SUITE_AMENITIES = [
  "King + Double Bed",
  "Two Interconnected Rooms",
  "En-suite Bathroom",
  "Balcony with Temple View",
  "Free High-Speed Wi-Fi",
  "Air Conditioning",
  "Sound-Insulated Walls",
  "Blackout Curtains",
  "Up to 4 Guests",
];

const GOOD_TO_KNOW_ITEMS = [
  "Check-in from 12:00 noon, check-out at 11:00 AM; early check-in and late check-out on request, subject to availability and a fee.",
  "The haveli has no lift — tell us about any mobility needs when you book and we will advise honestly.",
  "No on-site parking and no pets allowed; contact us for drop-off and nearby parking advice.",
  "Laundry and luggage storage are available at the 24-hour front desk.",
  "The team can help arrange Rudrabhishek or Mahamrityunjaya Path for the family, and guide you to the Ganga Aarti.",
];

const SUITE_FAQS = [
  {
    question: "Is the Family Suite good for elderly parents?",
    answerText:
      "It keeps the family together in one room, which helps. But the haveli has no lift — tell us about mobility needs when you book. Read our guide to a Varanasi trip with elderly parents.",
    renderAnswer: (handleNavClick) => (
      <>
        It keeps the family together in one room, which helps. But the haveli
        has no lift — tell us about mobility needs when you book. Read our{" "}
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/blog");
          }}
          className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
        >
          guide to a Varanasi trip with elderly parents
        </a>
        .
      </>
    ),
  },
  {
    question: "How far is the suite from the temple?",
    answerText:
      "A few minutes' walk. See the hotel near Kashi Vishwanath Temple.",
    renderAnswer: (handleNavClick) => (
      <>
        A few minutes&apos; walk. See the{" "}
        <a
          href="/#distances"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/#distances");
          }}
          className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
        >
          hotel near Kashi Vishwanath Temple
        </a>
        .
      </>
    ),
  },
  {
    question: "Can we add an extra room for a larger family?",
    answerText:
      "Yes — combine the suite with the Superior Room with Terrace or the Standard Room. Ask when you book and we will place your rooms as close together as the house allows.",
    renderAnswer: (handleNavClick) => (
      <>
        Yes — combine the suite with the{" "}
        <a
          href="/rooms#superior-room-terrace"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/rooms#superior-room-terrace");
          }}
          className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
        >
          Superior Room with Terrace
        </a>{" "}
        or the{" "}
        <a
          href="/rooms#standard-room"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/rooms#standard-room");
          }}
          className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
        >
          Standard Room
        </a>
        . Ask when you book and we will place your rooms as close together as
        the house allows.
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
  roomName = "Kashi Family Suite",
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
              {roomName} - {currentIndex + 1} / {images.length}
            </div>

            <div
              className="relative w-full h-full flex items-center justify-center max-w-7xl"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <motion.img
                key={currentIndex}
                src={currentImage}
                alt={`${roomName} - Image ${currentIndex + 1}`}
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

export default function KashiFamilySuite() {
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
    setActiveImgIdx((i) => (i - 1 + SUITE_IMAGES.length) % SUITE_IMAGES.length);
  const nextPhoto = () =>
    setActiveImgIdx((i) => (i + 1) % SUITE_IMAGES.length);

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
        <title>Kashi Family Suite in Varanasi | RM Kothi</title>
        <meta
          name="description"
          content="Stay together in the Kashi Family Suite — a heritage family suite in Varanasi, minutes from Kashi Vishwanath Temple. Ideal for families and groups."
        />
        <meta
          property="og:title"
          content="Kashi Family Suite in Varanasi | RM Kothi"
        />
        <meta
          property="og:description"
          content="Stay together in the Kashi Family Suite — a heritage family suite in Varanasi, minutes from Kashi Vishwanath Temple. Ideal for families and groups."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://rmkothi.com/rooms/kashi-family-suite"
        />
        <meta
          property="og:image"
          content="https://rmkothi.com/assets/generated/kashi-suite/room-kashi-suite-1.dim_600x400.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Kashi Family Suite in Varanasi | RM Kothi"
        />
        <meta
          name="twitter:description"
          content="Stay together in the Kashi Family Suite — a heritage family suite in Varanasi, minutes from Kashi Vishwanath Temple. Ideal for families and groups."
        />
        <meta
          name="twitter:image"
          content="https://rmkothi.com/assets/generated/kashi-suite/room-kashi-suite-1.dim_600x400.jpg"
        />
        <link
          rel="canonical"
          href="https://rmkothi.com/rooms/kashi-family-suite"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "HotelRoom",
                name: "Kashi Family Suite",
                description:
                  "Heritage family suite in Varanasi made for families travelling together, minutes from Kashi Vishwanath Temple.",
                url: "https://rmkothi.com/rooms/kashi-family-suite",
                occupancy: {
                  "@type": "QuantitativeValue",
                  maxValue: 4,
                },
                amenityFeature: [
                  {
                    "@type": "LocationFeatureSpecification",
                    name: "Free Wi-Fi",
                    value: true,
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    name: "Air Conditioning",
                    value: true,
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    name: "Balcony with Temple View",
                    value: true,
                  },
                ],
                containedInPlace: {
                  "@type": "Hotel",
                  name: "Rudreshwar Mahadeo Kothi",
                  url: "https://rmkothi.com/",
                },
              },
              {
                "@type": "FAQPage",
                mainEntity: SUITE_FAQS.map((faq) => ({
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
                  className={`relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold transition-colors py-2 group ${
                    link.href === "/rooms"
                      ? "text-primary"
                      : "text-zinc-600 hover:text-black"
                  }`}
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
        {/* Hero & Suite Gallery */}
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
              <a
                href="/rooms"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("/rooms");
                }}
                className="hover:text-primary transition-colors"
              >
                Heritage Rooms
              </a>
              <span>/</span>
              <span className="text-foreground font-medium">
                Kashi Family Suite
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
                    <Users className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                      Second Floor • Interconnected Suite • Up to 4 Guests
                    </span>
                  </div>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="font-display text-4xl sm:text-5xl font-semibold text-foreground leading-[1.12] tracking-tight"
                >
                  Kashi Family Suite: A Family Suite in Varanasi
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="text-muted-foreground text-base sm:text-lg leading-relaxed"
                >
                  The Kashi Family Suite is made for families travelling
                  together — parents and children under one roof, a few
                  minutes&apos; walk from Kashi Vishwanath Temple. In a city
                  where most heritage stays split a family across two small
                  rooms, the suite keeps everyone together: one room to gather
                  in the morning, one door to lock at night, and one front desk
                  that knows your whole group by name. It is the most practical
                  way for a family to stay at one of the best hotels in Varanasi
                  without giving up the feeling of a home.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="flex flex-wrap gap-1.5 pt-1"
                >
                  {SUITE_AMENITIES.map((amenity) => (
                    <Badge
                      key={amenity}
                      variant="secondary"
                      className="text-xs font-normal rounded-full bg-card border border-border text-foreground"
                    >
                      {amenity}
                    </Badge>
                  ))}
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  className="flex flex-wrap gap-3 pt-3"
                >
                  <Button
                    onClick={() =>
                      window.open(
                        "https://live.ipms247.com/booking/book-rooms-rudreshwarmahadeokothibyvns",
                        "_blank"
                      )
                    }
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-base shadow-sm"
                  >
                    Book Direct
                  </Button>
                  <Button
                    onClick={() => handleNavClick("/#contact")}
                    size="lg"
                    variant="outline"
                    className="border-border bg-card rounded-full px-7 py-6 text-base"
                  >
                    Ask About Family Dates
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
                    src={SUITE_IMAGES[activeImgIdx]}
                    alt={`Kashi Family Suite view ${activeImgIdx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prevPhoto();
                    }}
                    aria-label="Previous suite photo"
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
                    aria-label="Next suite photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/75 text-white rounded-full p-2 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                    {activeImgIdx + 1} / {SUITE_IMAGES.length} • Click to zoom
                  </span>
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-8 gap-2">
                  {SUITE_IMAGES.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      className={`h-12 sm:h-14 rounded-xl overflow-hidden border-2 transition-all ${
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

        {/* Why Families Choose the Suite */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 bg-background">
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid md:grid-cols-12 gap-10 items-start"
            >
              <motion.div variants={fadeUp} className="md:col-span-7 space-y-5">
                <p className="text-sm font-medium tracking-widest uppercase text-primary">
                  Designed for Families
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  Why Families Choose the Suite
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  A family trip to Kashi usually means early mornings, temple
                  queues, boat rides and long days on foot. The suite makes the
                  logistics easier. Children can rest while parents plan the
                  next day, grandparents can sit comfortably while the younger
                  ones go for darshan, and nobody has to coordinate across two
                  rooms on different floors. The haveli itself helps: with only
                  four rooms in the whole house, the corridors stay quiet, the
                  front desk knows who belongs to which group, and the
                  atmosphere is closer to a family home than a hotel.
                </p>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Like every room in the house, the suite has free Wi-Fi and air
                  conditioning, sound-insulated walls and blackout curtains.
                  Breakfast is available daily for an extra charge, and the
                  front desk can help with the things families actually need —
                  an early check-in after an overnight train, a packed plan for
                  a two-day visit, and advice on which ghats and temples suit
                  children and elderly parents. Read our{" "}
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
                  to plan the days, and our{" "}
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/blog");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    guide to a Varanasi trip with elderly parents
                  </a>{" "}
                  if grandparents are travelling with you.
                </p>
              </motion.div>

              {/* Suite Comforts Card */}
              <motion.div variants={fadeUp} className="md:col-span-5">
                <Card className="border-border shadow-sm overflow-hidden">
                  <div className="bg-primary/8 px-6 py-4 border-b border-border">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      Family-Ready Comforts
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Built into every stay in the suite
                    </p>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    {[
                      {
                        icon: Users,
                        title: "One Roof, One Door",
                        desc: "Two interconnected rooms keep parents, children, and grandparents together.",
                      },
                      {
                        icon: Moon,
                        title: "Sound-Insulated & Blackout",
                        desc: "Restful afternoon naps and deep sleep after early morning darshan.",
                      },
                      {
                        icon: Wifi,
                        title: "Free Wi-Fi & Climate Control",
                        desc: "Fast connectivity and air conditioning across the suite.",
                      },
                      {
                        icon: Coffee,
                        title: "Daily Breakfast & Concierge",
                        desc: "Breakfast available daily (extra charge) plus itinerary and train-arrival help.",
                      },
                    ].map(({ icon: IconComp, title, desc }) => (
                      <div key={title} className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                          <IconComp className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">
                            {title}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                            {desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Location That Makes Family Days Easy */}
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
                  <MapPin className="w-4 h-4" />
                  <span>Bansphatak • Heart of Old Kashi</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  Location That Makes Family Days Easy
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  The suite&apos;s biggest advantage is where it sits. The
                  temple is a few minutes&apos; walk, so a family can split up
                  for darshan without worry — one parent can take the children
                  to the ghats while the other rests. Dashashwamedh Ghat is
                  about 10 minutes on foot for the evening aarti, and Godowlia
                  market is walkable for food and small shopping. See{" "}
                  <a
                    href="/#distances"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/#distances");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    how close we are to the temple
                  </a>{" "}
                  and the{" "}
                  <a
                    href="/#distances"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/#distances");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    hotel near Dashashwamedh Ghat
                  </a>{" "}
                  for the walking routes.
                </p>
              </motion.div>

              <motion.div
                variants={stagger}
                className="grid sm:grid-cols-3 gap-4 pt-2"
              >
                {[
                  {
                    place: "Kashi Vishwanath Temple",
                    walk: "Few minutes' walk",
                  },
                  {
                    place: "Dashashwamedh Ghat (Ganga Aarti)",
                    walk: "~10 minutes on foot",
                  },
                  {
                    place: "Godowlia Market & Local Food",
                    walk: "Easy walkable lanes",
                  },
                ].map((spot) => (
                  <motion.div
                    key={spot.place}
                    variants={fadeUp}
                    className="rounded-2xl bg-secondary/40 border border-border p-4"
                  >
                    <p className="font-semibold text-foreground text-sm">
                      {spot.place}
                    </p>
                    <p className="text-primary font-display font-semibold text-lg mt-1">
                      {spot.walk}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Good to Know */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 bg-background">
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-8"
            >
              <motion.div variants={fadeUp} className="max-w-3xl">
                <p className="text-sm font-medium tracking-widest uppercase text-primary mb-3">
                  Before You Reserve
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  Good to Know
                </h2>
              </motion.div>

              <motion.ul
                variants={stagger}
                className="grid sm:grid-cols-2 gap-4"
              >
                {GOOD_TO_KNOW_ITEMS.map((item) => (
                  <motion.li
                    key={item}
                    variants={fadeUp}
                    className="bg-card rounded-2xl border border-border p-5 shadow-xs flex items-start gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {item}
                    </p>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                variants={fadeUp}
                className="bg-secondary/30 rounded-2xl border border-border p-6 sm:p-8 space-y-5"
              >
                <p className="text-muted-foreground text-base leading-relaxed">
                  Families travelling with more people than one suite holds can
                  combine the suite with the{" "}
                  <a
                    href="/rooms#superior-room-terrace"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/rooms#superior-room-terrace");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    Superior Room with Terrace
                  </a>{" "}
                  or the{" "}
                  <a
                    href="/rooms#standard-room"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/rooms#standard-room");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    Standard Room
                  </a>{" "}
                  — ask us when you book and we will place your rooms as close
                  together as the house allows. See all our{" "}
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

                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={() =>
                      window.open(
                        "https://live.ipms247.com/booking/book-rooms-rudreshwarmahadeokothibyvns",
                        "_blank"
                      )
                    }
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8"
                  >
                    Book Direct
                  </Button>
                  <Button
                    onClick={() => handleNavClick("/rooms")}
                    size="lg"
                    variant="outline"
                    className="border-border bg-card rounded-full px-8"
                  >
                    View All Heritage Rooms
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Frequently Asked Questions */}
        <section id="faq" className="py-20 sm:py-28 px-4 sm:px-6 bg-secondary/30">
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
                {SUITE_FAQS.map((faq, idx) => {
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
                      href="tel:+919335106436"
                      className="flex items-start gap-2.5 hover:text-white transition-colors"
                    >
                      <Phone className="w-4 h-4 mt-0.5 text-primary" />
                      <span>
                        +91 9335106436
                        <br />
                        +91 9889244273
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
                    CK-37/29, Bansphatak Road,
                    <br />
                    Gate No.1 Near Pitambari Saree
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
        images={SUITE_IMAGES}
        currentIndex={activeImgIdx}
        onClose={() => setLightboxOpen(false)}
        onPrev={prevPhoto}
        onNext={nextPhoto}
        roomName="Kashi Family Suite"
      />
    </div>
  );
}
