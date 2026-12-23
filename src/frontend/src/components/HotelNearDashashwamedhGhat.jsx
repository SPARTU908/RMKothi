import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Flame,
  Footprints,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sparkles,
  Sun,
  Waves,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "@tanstack/react-router";

const GHAT_STAY_IMAGES = [
  "/assets/generated/hero-temple-shrine.dim_1200x700.jpg",
  "/assets/generated/rmk_entry/kothi_1.jpg",
  "/assets/generated/rmk_entry/kothi_2.jpg",
  "/assets/generated/rmk_entry/kothi_3.jpg",
  "/assets/generated/Superior Room With Access to a Shared Terrace/room-superior-terrace-1.dim_600x400.jpg",
];

const DASHASHWAMEDH_FAQS = [
  {
    question: "How far is the hotel from Dashashwamedh Ghat?",
    answerText: "About 10 minutes on foot through the old city lanes.",
    renderAnswer: () => (
      <>About 10 minutes on foot through the old city lanes.</>
    ),
  },
  {
    question: "Can I walk to the Ganga Aarti?",
    answerText:
      "Yes — the aarti is held at Dashashwamedh Ghat every evening. See our page on the hotel near Ganga Aarti and our Ganga Aarti timings guide.",
    renderAnswer: (handleNavClick) => (
      <>
        Yes — the aarti is held at Dashashwamedh Ghat every evening. See our
        page on the{" "}
        <a
          href="/#distances"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/#distances");
          }}
          className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
        >
          hotel near Ganga Aarti
        </a>{" "}
        and our{" "}
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("/blog");
          }}
          className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
        >
          Ganga Aarti timings guide
        </a>
        .
      </>
    ),
  },
  {
    question: "Is the walk to the ghat safe at night?",
    answerText:
      "Yes — the lanes are busy with pilgrims and the walk is short. Carry little and keep your phone secure in the crowd.",
    renderAnswer: () => (
      <>
        Yes — the lanes are busy with pilgrims and the walk is short. Carry
        little and keep your phone secure in the crowd.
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

export default function HotelNearDashashwamedhGhat() {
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
      (i) => (i - 1 + GHAT_STAY_IMAGES.length) % GHAT_STAY_IMAGES.length
    );
  const nextPhoto = () =>
    setActiveImgIdx((i) => (i + 1) % GHAT_STAY_IMAGES.length);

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
        <title>Hotel Near Dashashwamedh Ghat | 10-Min Walk — RM Kothi</title>
        <meta
          name="description"
          content="Stay about 10 minutes' walk from Dashashwamedh Ghat at Rudreshwar Mahadeo Kothi — heritage haveli hotel near the Ganga Aarti in Varanasi."
        />
        <meta
          property="og:title"
          content="Hotel Near Dashashwamedh Ghat | 10-Min Walk — RM Kothi"
        />
        <meta
          property="og:description"
          content="Stay about 10 minutes' walk from Dashashwamedh Ghat at Rudreshwar Mahadeo Kothi — heritage haveli hotel near the Ganga Aarti in Varanasi."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://rmkothi.com/hotel-near-dashashwamedh-ghat"
        />
        <meta
          property="og:image"
          content="https://rmkothi.com/assets/generated/hero-temple-shrine.dim_1200x700.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Hotel Near Dashashwamedh Ghat | 10-Min Walk — RM Kothi"
        />
        <meta
          name="twitter:description"
          content="Stay about 10 minutes' walk from Dashashwamedh Ghat at Rudreshwar Mahadeo Kothi — heritage haveli hotel near the Ganga Aarti in Varanasi."
        />
        <meta
          name="twitter:image"
          content="https://rmkothi.com/assets/generated/hero-temple-shrine.dim_1200x700.jpg"
        />
        <link
          rel="canonical"
          href="https://rmkothi.com/hotel-near-dashashwamedh-ghat"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Hotel",
                name: "Rudreshwar Mahadeo Kothi",
                description:
                  "Stay about 10 minutes' walk from Dashashwamedh Ghat at Rudreshwar Mahadeo Kothi — a 300-year-old heritage haveli hotel near the Ganga Aarti in Varanasi.",
                url: "https://rmkothi.com/hotel-near-dashashwamedh-ghat",
                image:
                  "https://rmkothi.com/assets/generated/hero-temple-shrine.dim_1200x700.jpg",
                telephone: "+91 9335106436",
                numberOfRooms: 4,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "CK-37/29, Bansphatak Road, Gate No.1",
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
                mainEntity: DASHASHWAMEDH_FAQS.map((faq) => ({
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
        {/* Hero & Photo Viewer */}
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
                Hotel Near Dashashwamedh Ghat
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
                    <Waves className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                      ~10 Minutes on Foot • Evening Ganga Aarti
                    </span>
                  </div>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="font-display text-4xl sm:text-5xl font-semibold text-foreground leading-[1.12] tracking-tight"
                >
                  Hotel Near Dashashwamedh Ghat: Ten Minutes to the Ghats
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="text-muted-foreground text-base sm:text-lg leading-relaxed"
                >
                  Rudreshwar Mahadeo Kothi is about 10 minutes&apos; walk from
                  Dashashwamedh Ghat — the main ghat of Varanasi, where the
                  evening Ganga Aarti is held and where the city&apos;s river
                  life is at its fullest. Staying this close means the ghats
                  are part of your day, not a trip you have to plan. Walk down
                  in the morning for a sunrise boat ride, walk back for
                  breakfast, and walk down again in the evening for the aarti.
                  That easy rhythm is why travellers choose us among the best
                  hotels in Varanasi for a stay built around the river.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="flex flex-wrap gap-1.5 pt-1"
                >
                  {[
                    "~10-Min Walk to Main Ghat",
                    "Walk to Evening Ganga Aarti",
                    "Sunrise Boat Ride Access",
                    "300-Year-Old Haveli",
                    "24-Hour Front Desk",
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
                    onClick={() => handleNavClick("/rooms")}
                    size="lg"
                    variant="outline"
                    className="border-border bg-card rounded-full px-7 py-6 text-base"
                  >
                    View Heritage Rooms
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
                    src={GHAT_STAY_IMAGES[activeImgIdx]}
                    alt={`Rudreshwar Mahadeo Kothi near Dashashwamedh Ghat ${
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
                    {activeImgIdx + 1} / {GHAT_STAY_IMAGES.length} • Click to
                    zoom
                  </span>
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-5 gap-2">
                  {GHAT_STAY_IMAGES.map((src, idx) => (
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

        {/* Dashashwamedh Ghat Through the Day */}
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
                  Dawn to Dusk by the Ganga
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  Dashashwamedh Ghat Through the Day
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  The ghat changes completely from morning to evening. At
                  sunrise it is quiet — priests, bathers and a few boats — and
                  it is the best time to take a boat ride and see the ghats
                  from the river. Read our{" "}
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/blog");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    boat ride guide
                  </a>{" "}
                  and our{" "}
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/blog");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    guide to the best ghats for sunrise
                  </a>
                  . By late afternoon the ghat fills up, and in the evening the
                  Ganga Aarti begins — lamps, chants and hundreds of people on
                  the steps and in boats. Our page on the{" "}
                  <a
                    href="/#distances"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/#distances");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    hotel near Ganga Aarti
                  </a>{" "}
                  explains how to watch it well, and our{" "}
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/blog");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    Ganga Aarti timings guide
                  </a>{" "}
                  covers the practical details.
                </p>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Because the ghat is a short walk away, you can choose the
                  quiet hours. Go early, when the light is best and the crowds
                  are thin, and come back to the haveli before the heat. Go in
                  the evening for the aarti and be back in your room within
                  minutes. There is no vehicle to arrange and no parking to
                  worry about — the lanes are for walking, and that is the
                  point.
                </p>
              </motion.div>

              {/* Daily Rhythm Card */}
              <motion.div variants={fadeUp} className="md:col-span-5">
                <Card className="border-border shadow-sm overflow-hidden">
                  <div className="bg-primary/8 px-6 py-4 border-b border-border">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      Your Riverfront Day on Foot
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Ten minutes from our door to the steps
                    </p>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    {[
                      {
                        icon: Sun,
                        title: "Sunrise Boat & Quiet Steps",
                        desc: "Walk down at dawn when priests, bathers, and wooden boats line the river.",
                      },
                      {
                        icon: Clock,
                        title: "Midday Rest at the Haveli",
                        desc: "Return before the afternoon heat for breakfast and rest in cool, quiet rooms.",
                      },
                      {
                        icon: Flame,
                        title: "Evening Ganga Aarti",
                        desc: "Stroll down for the lamps and chants, and walk straight back afterward.",
                      },
                      {
                        icon: Footprints,
                        title: "Zero Traffic or Waiting",
                        desc: "No cabs, autos, or parking hassles in the pedestrian old-city lanes.",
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

        {/* The Ghats Beyond Dashashwamedh */}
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
                  <Compass className="w-4 h-4" />
                  <span>Connected Riverfront & Old City</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  The Ghats Beyond Dashashwamedh
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Dashashwamedh is the centre, but the riverfront runs a long
                  way in both directions, and the other ghats are a short walk
                  or boat ride away — see our page on the{" "}
                  <a
                    href="/#distances"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/#distances");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    hotel near Ganga ghat
                  </a>
                  . The temple is a few minutes&apos; walk in the other
                  direction — see the{" "}
                  <a
                    href="/hotel-near-kashi-vishwanath-temple"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/hotel-near-kashi-vishwanath-temple");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    hotel near Kashi Vishwanath Temple
                  </a>{" "}
                  — and Godowlia market is walkable for food and shopping; see
                  the{" "}
                  <a
                    href="/#distances"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/#distances");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    hotel near Godowlia
                  </a>
                  .
                </p>
              </motion.div>

              <motion.div
                variants={stagger}
                className="grid sm:grid-cols-3 gap-4 pt-2"
              >
                {[
                  {
                    spot: "Other Ganga Ghats",
                    detail: "Short riverfront walk or boat ride",
                  },
                  {
                    spot: "Kashi Vishwanath Temple",
                    detail: "Few minutes' walk in the other direction",
                  },
                  {
                    spot: "Godowlia Market",
                    detail: "Walkable for Kashi street food & shopping",
                  },
                ].map((card) => (
                  <motion.div
                    key={card.spot}
                    variants={fadeUp}
                    className="rounded-2xl bg-secondary/40 border border-border p-4"
                  >
                    <p className="font-semibold text-foreground text-sm">
                      {card.spot}
                    </p>
                    <p className="text-primary font-display font-semibold text-lg mt-1">
                      {card.detail}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Stay Near the Ghats */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 bg-background">
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="bg-secondary/30 rounded-3xl border border-border p-8 sm:p-12 space-y-6"
            >
              <motion.div variants={fadeUp} className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 text-primary text-xs font-semibold tracking-widest uppercase">
                  <Sparkles className="w-4 h-4" />
                  <span>300-Year-Old Heritage Stay</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  Stay Near the Ghats
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  A stay near Dashashwamedh Ghat suits pilgrims, photographers,
                  first-time visitors and anyone who wants the river within
                  reach all day. Our{" "}
                  <a
                    href="/rooms"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/rooms");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    heritage rooms in Varanasi
                  </a>{" "}
                  put you in a 300-year-old haveli with a 24-hour front desk,
                  free Wi-Fi and air conditioning — and the ghats ten minutes
                  away. See our{" "}
                  <a
                    href="/heritage-hotel-in-varanasi"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/heritage-hotel-in-varanasi");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    heritage hotel in Varanasi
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
                  for the best rate. For the journey in, see{" "}
                  <a
                    href="/#directions"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/#directions");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    how to reach us
                  </a>
                  .
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap gap-3 pt-2"
              >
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
                  Explore Heritage Rooms
                </Button>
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
                {DASHASHWAMEDH_FAQS.map((faq, idx) => {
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
        images={GHAT_STAY_IMAGES}
        currentIndex={activeImgIdx}
        onClose={() => setLightboxOpen(false)}
        onPrev={prevPhoto}
        onNext={nextPhoto}
        title="Rudreshwar Mahadeo Kothi"
      />
    </div>
  );
}
