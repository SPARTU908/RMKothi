import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BedDouble,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Laptop,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Users,
  VolumeX,
  Wifi,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "@tanstack/react-router";

const STANDARD_IMAGES = [
  "/assets/generated/Standard Room With Private Bathroom/room-standard-1.dim_600x400.jpg",
  "/assets/generated/Standard Room With Private Bathroom/room-standard-2.dim_600x400.jpg",
  "/assets/generated/Standard Room With Private Bathroom/room-standard-3.dim_600x400.jpg",
  "/assets/generated/Standard Room With Private Bathroom/room-standard-4.dim_600x400.jpg",
  "/assets/generated/Standard Room With Private Bathroom/room-standard-5.dim_600x400.jpg",
  "/assets/generated/Standard Room With Private Bathroom/room-standard-6.dim_600x400.jpg",
  "/assets/generated/Standard Room With Private Bathroom/room-standard-7.dim_600x400.jpg",
];

const ROOM_AMENITIES = [
  "King Bed",
  "Desk & Laptop Workspace",
  "Blackout Curtains",
  "Sitting Area",
  "Sound-Insulated Walls",
  "Private Bathroom",
  "Free Wi-Fi",
  "Air Conditioning",
];

const GOOD_TO_KNOW_ITEMS = [
  "Check-in from 12:00 noon, check-out at 11:00 AM; early check-in and late check-out on request, subject to availability and a fee.",
  "Breakfast is available daily for an extra charge.",
  "The haveli has no lift — tell us about any mobility needs when you book and we will advise honestly.",
  "No on-site parking and no pets allowed; contact us for drop-off and nearby parking advice.",
  "Laundry and luggage storage are available at the 24-hour front desk.",
  "The front desk can help with darshan and puja arrangements and with Ganga Aarti timings.",
];

const STANDARD_FAQS = [
  {
    question: "Is the Standard Room good for working while travelling?",
    answerText:
      "Yes — it has a king bed, a desk and laptop workspace, blackout curtains, a sitting area and sound-insulated walls, with free Wi-Fi.",
    renderAnswer: () => (
      <>
        Yes — it has a king bed, a desk and laptop workspace, blackout curtains,
        a sitting area and sound-insulated walls, with free Wi-Fi.
      </>
    ),
  },
  {
    question: "Is the Standard Room the cheapest room?",
    answerText:
      "Yes — it is our most affordable heritage room, with the same haveli, the same location and the same front desk as every other room.",
    renderAnswer: () => (
      <>
        Yes — it is our most affordable heritage room, with the same haveli, the
        same location and the same front desk as every other room.
      </>
    ),
  },
  {
    question: "Can two people stay in the Standard Room?",
    answerText:
      "Yes — it is ideal for solo travellers and couples, with a king bed.",
    renderAnswer: () => (
      <>
        Yes — it is ideal for solo travellers and couples, with a king bed.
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
  roomName = "Standard Room",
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

export default function StandardRoom() {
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
      (i) => (i - 1 + STANDARD_IMAGES.length) % STANDARD_IMAGES.length
    );
  const nextPhoto = () =>
    setActiveImgIdx((i) => (i + 1) % STANDARD_IMAGES.length);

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
          Standard Room in Varanasi | Budget Heritage Stay — RM Kothi
        </title>
        <meta
          name="description"
          content="Our most affordable heritage room in Varanasi — king bed, workspace, blackout curtains and sound-insulated walls, minutes from Kashi Vishwanath Temple."
        />
        <meta
          property="og:title"
          content="Standard Room in Varanasi | Budget Heritage Stay — RM Kothi"
        />
        <meta
          property="og:description"
          content="Our most affordable heritage room in Varanasi — king bed, workspace, blackout curtains and sound-insulated walls, minutes from Kashi Vishwanath Temple."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://rmkothi.com/rooms/standard-room"
        />
        <meta
          property="og:image"
          content="https://rmkothi.com/assets/generated/Standard%20Room%20With%20Private%20Bathroom/room-standard-1.dim_600x400.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Standard Room in Varanasi | Budget Heritage Stay — RM Kothi"
        />
        <meta
          name="twitter:description"
          content="Our most affordable heritage room in Varanasi — king bed, workspace, blackout curtains and sound-insulated walls, minutes from Kashi Vishwanath Temple."
        />
        <meta
          name="twitter:image"
          content="https://rmkothi.com/assets/generated/Standard%20Room%20With%20Private%20Bathroom/room-standard-1.dim_600x400.jpg"
        />
        <link rel="canonical" href="https://rmkothi.com/rooms/standard-room" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "HotelRoom",
                name: "Standard Room",
                description:
                  "Our most affordable heritage room in Varanasi — king bed, workspace, blackout curtains and sound-insulated walls, minutes from Kashi Vishwanath Temple.",
                url: "https://rmkothi.com/rooms/standard-room",
                occupancy: {
                  "@type": "QuantitativeValue",
                  maxValue: 2,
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
                    name: "Desk and Laptop Workspace",
                    value: true,
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    name: "Sound-Insulated Walls",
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
                mainEntity: STANDARD_FAQS.map((faq) => ({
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
              <span className="text-foreground font-medium">Standard Room</span>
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
                    <BedDouble className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                      Best Value • Solo & Couples • Up to 2 Guests
                    </span>
                  </div>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="font-display text-4xl sm:text-5xl font-semibold text-foreground leading-[1.12] tracking-tight"
                >
                  Standard Room: An Affordable Heritage Room in Varanasi
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="text-muted-foreground text-base sm:text-lg leading-relaxed"
                >
                  The Standard Room is our most affordable heritage room, made
                  for solo travellers and couples who want to stay in the old
                  city without paying for space they will not use. You get the
                  same 300-year-old haveli, the same few-minutes&apos; walk to
                  Kashi Vishwanath Temple, and the same front desk as every
                  other guest — at the lowest price in the house. It is a budget
                  heritage stay in one of the best hotels in Varanasi that does
                  not feel like a compromise.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="flex flex-wrap gap-1.5 pt-1"
                >
                  {ROOM_AMENITIES.map((amenity) => (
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
                    Inquire About Dates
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
                    src={STANDARD_IMAGES[activeImgIdx]}
                    alt={`Standard Room view ${activeImgIdx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prevPhoto();
                    }}
                    aria-label="Previous standard room photo"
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
                    aria-label="Next standard room photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/75 text-white rounded-full p-2 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                    {activeImgIdx + 1} / {STANDARD_IMAGES.length} • Click to
                    zoom
                  </span>
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-7 gap-2">
                  {STANDARD_IMAGES.map((src, idx) => (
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

        {/* What Is in the Room */}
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
                  Inside the Room
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  What Is in the Room
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  A king bed, a desk and laptop workspace, blackout curtains, a
                  sitting area and sound-insulated walls. Free Wi-Fi and air
                  conditioning are included, as they are in every room. The
                  sound insulation matters more than it sounds: the lanes
                  outside are alive from early morning, and blackout curtains
                  plus quiet walls mean you can sleep after an early darshan or
                  rest properly before an evening aarti. For travellers who work
                  while they travel, the desk and workspace make the room usable
                  as a small office between outings.
                </p>
              </motion.div>

              {/* In-Room Highlights Card */}
              <motion.div variants={fadeUp} className="md:col-span-5">
                <Card className="border-border shadow-sm overflow-hidden">
                  <div className="bg-primary/8 px-6 py-4 border-b border-border">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      Built for Rest & Work
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Included in our most affordable room
                    </p>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    {[
                      {
                        icon: BedDouble,
                        title: "King Bed & Sitting Area",
                        desc: "Comfortable king-size bed paired with a dedicated sitting corner.",
                      },
                      {
                        icon: VolumeX,
                        title: "Sound-Insulated & Blackout",
                        desc: "Quiet walls and dark curtains so early-morning street life never wakes you.",
                      },
                      {
                        icon: Laptop,
                        title: "Desk & Laptop Workspace",
                        desc: "Practical work setup with free high-speed Wi-Fi between city outings.",
                      },
                      {
                        icon: Wifi,
                        title: "Free Wi-Fi & Air Conditioning",
                        desc: "All-day climate control and connectivity across the haveli.",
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

        {/* Who the Standard Room Suits Best */}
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
                  <span>Ideal Guest Fit</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  Who the Standard Room Suits Best
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Solo travellers on a pilgrimage, couples on a short trip, and
                  anyone who spends the day out in the city and only needs the
                  room for sleeping well. If your plan is to be at the temple at
                  dawn, on a boat at sunrise and at the ghats in the evening,
                  this room gives you everything you need and nothing you will
                  miss. Read the{" "}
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
                  and the{" "}
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/blog");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    best ghats for sunrise
                  </a>{" "}
                  to plan those early mornings.
                </p>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Families should look at the{" "}
                  <a
                    href="/rooms/kashi-family-suite"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/rooms/kashi-family-suite");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    Kashi Family Suite
                  </a>{" "}
                  instead — one room for everyone is simpler than two standard
                  rooms. Couples who want open sky in the morning should
                  consider the{" "}
                  <a
                    href="/rooms/superior-room-terrace"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/rooms/superior-room-terrace");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    Superior Room with Terrace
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
                    label: "Solo Pilgrims",
                    note: "Walk to dawn darshan and return to a quiet, locked heritage room",
                  },
                  {
                    label: "Couples on Short Trips",
                    note: "King bed and central Bansphatak location at the best value",
                  },
                  {
                    label: "Remote Travellers",
                    note: "Dedicated laptop desk, free Wi-Fi, and sound-insulated walls",
                  },
                ].map((card) => (
                  <motion.div
                    key={card.label}
                    variants={fadeUp}
                    className="rounded-2xl bg-secondary/40 border border-border p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                      {card.label}
                    </p>
                    <p className="text-sm text-foreground mt-1.5 leading-relaxed">
                      {card.note}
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
                  See all our{" "}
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
                  for the best rate. If you want to know how close the room is
                  to the temple, see our page on the{" "}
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
                {STANDARD_FAQS.map((faq, idx) => {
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
                              {faq.renderAnswer()}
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
        images={STANDARD_IMAGES}
        currentIndex={activeImgIdx}
        onClose={() => setLightboxOpen(false)}
        onPrev={prevPhoto}
        onNext={nextPhoto}
        roomName="Standard Room"
      />
    </div>
  );
}
