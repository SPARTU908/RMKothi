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
  Flame,
  Image,
  Laptop,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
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
import { useGetRooms } from "../hooks/useQueries";

/* Room images map matching existing assets */
const ROOM_IMAGES = {
  0: [
    "/assets/generated/kashi-suite/room-kashi-suite-1.dim_600x400.jpg",
    "/assets/generated/kashi-suite/room-kashi-suite-2.dim_600x400.jpg",
    "/assets/generated/kashi-suite/room-kashi-suite-3.dim_600x400.jpg",
    "/assets/generated/kashi-suite/room-kashi-suite-4.dim_600x400.jpg",
    "/assets/generated/kashi-suite/room-kashi-suite-5.dim_600x400.jpg",
    "/assets/generated/kashi-suite/room-kashi-suite-6.dim_600x400.jpg",
    "/assets/generated/kashi-suite/room-kashi-suite-7.dim_600x400.jpg",
    "/assets/generated/kashi-suite/room-kashi-suite-8.dim_600x400.jpg",
  ],
  1: [
    "/assets/generated/Superior Room With Access to a Shared Terrace/room-superior-terrace-1.dim_600x400.jpg",
    "/assets/generated/Superior Room With Access to a Shared Terrace/room-superior-terrace-2.dim_600x400.jpg",
    "/assets/generated/Superior Room With Access to a Shared Terrace/room-superior-terrace-3.dim_600x400.jpg",
    "/assets/generated/Superior Room With Access to a Shared Terrace/room-superior-terrace-4.dim_600x400.jpg",
    "/assets/generated/Superior Room With Access to a Shared Terrace/room-superior-terrace-5.dim_600x400.jpg",
    "/assets/generated/Superior Room With Access to a Shared Terrace/room-superior-terrace-6.dim_600x400.jpg",
  ],
  2: [
    "/assets/generated/Standard Room With Private Bathroom/room-standard-1.dim_600x400.jpg",
    "/assets/generated/Standard Room With Private Bathroom/room-standard-2.dim_600x400.jpg",
    "/assets/generated/Standard Room With Private Bathroom/room-standard-3.dim_600x400.jpg",
    "/assets/generated/Standard Room With Private Bathroom/room-standard-4.dim_600x400.jpg",
    "/assets/generated/Standard Room With Private Bathroom/room-standard-5.dim_600x400.jpg",
    "/assets/generated/Standard Room With Private Bathroom/room-standard-6.dim_600x400.jpg",
    "/assets/generated/Standard Room With Private Bathroom/room-standard-7.dim_600x400.jpg",
  ],
  3: [
    "/assets/generated/Superior Room With Street View/room-superior-street-1.dim_600x400.jpg",
    "/assets/generated/Superior Room With Street View/room-superior-street-2.dim_600x400.jpg",
    "/assets/generated/Superior Room With Street View/room-superior-street-3.dim_600x400.jpg",
    "/assets/generated/Superior Room With Street View/room-superior-street-4.dim_600x400.jpg",
    "/assets/generated/Superior Room With Street View/room-superior-street-5.dim_600x400.jpg",
  ],
};

const FEATURED_ROOMS = [
  {
    id: "kashi-family-suite",
    name: "Kashi Family Suite",
    ctaLabel: "View the Kashi Family Suite",
    description:
      "A family suite in Varanasi made for families travelling together, so parents and children can stay under one roof near the temple. It is the natural choice when you want space for the whole family without splitting across two rooms.",
    amenities: [
      "King + Double Bed",
      "En-suite Bathroom",
      "Free Wi-Fi",
      "Air Conditioning",
      "Balcony with Temple View",
      "Sitting Area",
    ],
    maxGuests: 4,
    bookingUrl:
      "https://live.ipms247.com/booking/book-rooms-rudreshwarmahadeokothibyvns",
  },
  {
    id: "superior-room-terrace",
    name: "Superior Room with Terrace",
    ctaLabel: "View the Superior Room with Terrace",
    description:
      "A room with a terrace in Varanasi, where you can enjoy a quiet cup of tea in the morning before the day's darshan. The terrace makes it the best room in the house for slow mornings and for travellers who like open sky with their stay.",
    amenities: [
      "King-size Bed",
      "En-suite Bathroom",
      "Free Wi-Fi",
      "Air Conditioning",
      "Terrace Balcony Access",
      "Sitting Area",
    ],
    maxGuests: 2,
    bookingUrl:
      "https://live.ipms247.com/booking/book-rooms-rudreshwarmahadeokothibyvns",
  },
  {
    id: "standard-room",
    name: "Standard Room",
    ctaLabel: "View the Standard Room",
    description:
      "Our most affordable heritage room, ideal for solo travellers and couples. It has a king bed, a desk and laptop workspace, blackout curtains, a sitting area and sound-insulated walls. A good choice if you want a budget heritage hotel in Varanasi without giving up comfort.",
    amenities: [
      "King Bed",
      "Desk & Laptop Workspace",
      "Blackout Curtains",
      "Sound-Insulated Walls",
      "Free Wi-Fi",
      "Air Conditioning",
    ],
    maxGuests: 2,
    bookingUrl:
      "https://live.ipms247.com/booking/book-rooms-rudreshwarmahadeokothibyvns",
  },
];

const INCLUDED_ITEMS = [
  {
    icon: Wifi,
    text: "Free Wi-Fi and air conditioning in every room.",
  },
  {
    icon: Moon,
    text: "Sound-insulated walls and blackout curtains for proper sleep after early darshan.",
  },
  {
    icon: Laptop,
    text: "Desk and laptop workspace, and a sitting area.",
  },
  {
    icon: Clock,
    text: "24-hour front desk, laundry and luggage storage.",
  },
  {
    icon: Coffee,
    text: "Breakfast available daily for an extra charge.",
  },
  {
    icon: Flame,
    text: "Darshan, puja and Ganga Aarti guidance from the front desk.",
  },
];

const ROOM_FAQS = [
  {
    question: "How many kinds of rooms does the haveli have?",
    answer:
      "Four rooms in total: the Kashi Family Suite, the Superior Room with Terrace, and the Standard Room — plus one more room in the house. Every room has free Wi-Fi and air conditioning.",
  },
  {
    question: "Which room is best for a family?",
    answer:
      "The Kashi Family Suite — one room for parents and children together, near the temple.",
  },
  {
    question: "Is there a lift in the haveli?",
    answer:
      "No. Tell us about any mobility needs when you book and we will advise honestly on the best room.",
  },
  {
    question: "Do all rooms have Wi-Fi and air conditioning?",
    answer:
      "Yes — free Wi-Fi and air conditioning in every room, along with sound-insulated walls and blackout curtains.",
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
  roomName = "Room",
}) {
  const [touchStart, setTouchStart] = useState(null);

  if (!isOpen || images.length === 0) return null;
  const currentImage = images[currentIndex];
  const imageNumber = currentIndex + 1;
  const totalImages = images.length;

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const distance = touchStart - touchEnd;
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
              {roomName} - {imageNumber} / {totalImages}
            </div>

            <div
              className="relative w-full h-full flex items-center justify-center max-w-7xl"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <motion.img
                key={currentIndex}
                src={currentImage}
                alt={`${roomName} - Image ${imageNumber}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="max-w-full max-h-[80vh] object-contain cursor-grab active:cursor-grabbing"
              />

              {totalImages > 1 && (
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

function RoomShowcaseCard({ room, idx, onImageClick }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [direction, setDirection] = useState(0);
  const images = ROOM_IMAGES[idx] || [];

  const prev = () => {
    setDirection(-1);
    setImgIdx((i) => (i - 1 + images.length) % images.length);
  };

  const next = () => {
    setDirection(1);
    setImgIdx((i) => (i + 1) % images.length);
  };

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 600 : -600, opacity: 0 }),
    center: { zIndex: 1, x: 0, opacity: 1 },
    exit: (dir) => ({ zIndex: 0, x: dir > 0 ? -600 : 600, opacity: 0 }),
  };

  return (
    <motion.article
      id={room.id}
      variants={fadeUp}
      className="rounded-2xl overflow-hidden bg-card border border-border shadow-xs hover:shadow-md transition-shadow flex flex-col"
    >
      {/* Image Carousel */}
      <div
        onClick={() => onImageClick(idx, imgIdx)}
        className="overflow-hidden h-56 relative group bg-muted cursor-pointer"
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          {images.length > 0 ? (
            <motion.img
              key={imgIdx}
              src={images[imgIdx]}
              alt={room.name}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 500, damping: 40, mass: 0.5 },
                opacity: { duration: 0.25 },
              }}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="absolute inset-0 w-full h-full bg-muted flex items-center justify-center">
              <Image className="w-6 h-6 text-muted-foreground" />
            </div>
          )}
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label={`Previous ${room.name} photo`}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-black/35 hover:bg-black/65 text-white rounded-full p-1.5 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label={`Next ${room.name} photo`}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-black/35 hover:bg-black/65 text-white rounded-full p-1.5 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h2 className="font-display text-2xl font-semibold text-foreground leading-snug">
            {room.name}
          </h2>
          <div className="flex items-center gap-1 text-muted-foreground flex-shrink-0 pt-1">
            <Users className="w-3.5 h-3.5" />
            <span className="text-xs">Up to {room.maxGuests}</span>
          </div>
        </div>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
          {room.description}
        </p>

        {/* Amenity Badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {room.amenities.map((amenity) => (
            <Badge
              key={amenity}
              variant="secondary"
              className="text-xs font-normal rounded-full bg-secondary text-secondary-foreground"
            >
              {amenity}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-col gap-2.5">
          <Button
            onClick={() => onImageClick(idx, 0)}
            variant="outline"
            className="w-full border-border rounded-full text-sm font-medium"
          >
            {room.ctaLabel}
          </Button>
          <Button
            onClick={() => window.open(room.bookingUrl, "_blank")}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full"
          >
            Book Direct
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Rooms() {
  const navigate = useNavigate();
  const { data: backendRooms } = useGetRooms();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxRoomIdx, setLightboxRoomIdx] = useState(0);
  const [lightboxImageIdx, setLightboxImageIdx] = useState(0);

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
    } else {
      navigate({ to: href });
      window.scrollTo(0, 0);
    }
    setMobileMenuOpen(false);
  };

  const handleImageClick = (roomIdx, imageIdx) => {
    setLightboxRoomIdx(roomIdx);
    setLightboxImageIdx(imageIdx);
    setLightboxOpen(true);
  };

  const getCurrentImages = () => ROOM_IMAGES[lightboxRoomIdx] || [];

  const handlePrevImage = () => {
    const imgs = getCurrentImages();
    setLightboxImageIdx((prev) => (prev - 1 + imgs.length) % imgs.length);
  };

  const handleNextImage = () => {
    const imgs = getCurrentImages();
    setLightboxImageIdx((prev) => (prev + 1) % imgs.length);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft") handlePrevImage();
      else if (e.key === "ArrowRight") handleNextImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, lightboxRoomIdx]);

  const roomsToRender = FEATURED_ROOMS.map((room, idx) => ({
    ...room,
    bookingUrl: backendRooms?.[idx]?.bookingUrl || room.bookingUrl,
  }));

  return (
    <div className="relative min-h-screen font-body bg-background text-foreground">
      <Helmet>
        <title>Heritage Rooms in Varanasi | Rudreshwar Mahadeo Kothi</title>
        <meta
          name="description"
          content="Four heritage rooms in a 300-year-old haveli near Kashi Vishwanath Temple — family suite, terrace room and standard room. Free Wi-Fi, AC, 24-hour front desk."
        />
        <meta
          property="og:title"
          content="Heritage Rooms in Varanasi | Rudreshwar Mahadeo Kothi"
        />
        <meta
          property="og:description"
          content="Four heritage rooms in a 300-year-old haveli near Kashi Vishwanath Temple — family suite, terrace room and standard room. Free Wi-Fi, AC, 24-hour front desk."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rmkothi.com/rooms" />
        <meta property="og:image" content="https://rmkothi.com/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Heritage Rooms in Varanasi | Rudreshwar Mahadeo Kothi"
        />
        <meta
          name="twitter:description"
          content="Four heritage rooms in a 300-year-old haveli near Kashi Vishwanath Temple — family suite, terrace room and standard room. Free Wi-Fi, AC, 24-hour front desk."
        />
        <meta name="twitter:image" content="https://rmkothi.com/logo.png" />
        <link rel="canonical" href="https://rmkothi.com/rooms" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Hotel",
                name: "Rudreshwar Mahadeo Kothi",
                url: "https://rmkothi.com/rooms",
                telephone: "+91 9335106436",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "CK-37/29, Bansphatak Road, Gate No.1",
                  addressLocality: "Varanasi",
                  addressRegion: "Uttar Pradesh",
                  postalCode: "221001",
                  addressCountry: "IN",
                },
                numberOfRooms: 4,
              },
              {
                "@type": "FAQPage",
                mainEntity: ROOM_FAQS.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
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
        {/* Hero / Page Intro */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-secondary/30 border-b border-border">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div variants={stagger} initial="hidden" animate="visible">
              <motion.div variants={fadeUp} className="flex justify-center mb-5">
                <div className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-1.5 shadow-2xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                    300-Year-Old Heritage Haveli • Only 4 Rooms
                  </span>
                </div>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground leading-[1.12] tracking-tight mb-6"
              >
                Our Rooms: Heritage Rooms in Varanasi
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-3xl mx-auto"
              >
                Rudreshwar Mahadeo Kothi keeps the house small on purpose. Each
                room has free Wi-Fi and air conditioning, and some have a
                balcony or terrace. Staying here means staying in a real
                300-year-old haveli in the old lanes of Varanasi — one of the
                best hotels in Varanasi for travellers who want character, quiet
                and a short walk to the temple rather than a large modern hotel.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Room Categories Grid */}
        <section className="py-20 sm:py-28 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid md:grid-cols-3 gap-6 lg:gap-8"
            >
              {roomsToRender.map((room, idx) => (
                <RoomShowcaseCard
                  key={room.id}
                  room={room}
                  idx={idx}
                  onImageClick={handleImageClick}
                />
              ))}
            </motion.div>
          </div>
        </section>

        <div className="section-divider" />

        {/* What Every Room Includes */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 bg-secondary/30">
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.div variants={fadeUp} className="text-center mb-12">
                <p className="text-sm font-medium tracking-widest uppercase text-primary mb-3">
                  In-Room & Front Desk Comforts
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  What Every Room Includes
                </h2>
              </motion.div>

              <motion.ul
                variants={stagger}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
              >
                {INCLUDED_ITEMS.map(({ icon: IconComponent, text }) => (
                  <motion.li
                    key={text}
                    variants={fadeUp}
                    className="bg-card rounded-2xl border border-border p-5 sm:p-6 shadow-xs flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <IconComponent className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                      {text}
                    </p>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Which Room Is Right for You? */}
        <section className="py-20 sm:py-28 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid md:grid-cols-12 gap-8 items-start"
            >
              <motion.div variants={fadeUp} className="md:col-span-7 space-y-5">
                <p className="text-sm font-medium tracking-widest uppercase text-primary">
                  Room Selection Guide
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  Which Room Is Right for You?
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Families should start with the{" "}
                  <a
                    href="#kashi-family-suite"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("#kashi-family-suite");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    Kashi Family Suite
                  </a>{" "}
                  — one room for everyone keeps mornings simple. Couples who
                  want something special should look at the{" "}
                  <a
                    href="#superior-room-terrace"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("#superior-room-terrace");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    Superior Room with Terrace
                  </a>
                  . Solo travellers and couples on a tighter budget will be
                  comfortable in the{" "}
                  <a
                    href="#standard-room"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("#standard-room");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    Standard Room
                  </a>
                  , which gives you the same haveli, the same location and the
                  same front desk at the lowest price.
                </p>
                <p className="text-muted-foreground text-base leading-relaxed">
                  If you are travelling with elderly parents, tell us about
                  mobility needs when you book — the haveli has no lift, and we
                  will advise honestly on the best room. Read our{" "}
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
                  before you decide.
                </p>
              </motion.div>

              {/* Quick Matcher Card */}
              <motion.div variants={fadeUp} className="md:col-span-5">
                <Card className="border-border shadow-sm overflow-hidden">
                  <div className="bg-primary/8 px-6 py-4 border-b border-border">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      Quick Room Match
                    </h3>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    {[
                      {
                        who: "Families (up to 4 guests)",
                        pick: "Kashi Family Suite",
                        target: "#kashi-family-suite",
                      },
                      {
                        who: "Couples & Slow Mornings",
                        pick: "Superior Room with Terrace",
                        target: "#superior-room-terrace",
                      },
                      {
                        who: "Solo Travellers & Value Stays",
                        pick: "Standard Room",
                        target: "#standard-room",
                      },
                    ].map((row) => (
                      <div
                        key={row.who}
                        className="flex items-start justify-between gap-3 pb-3 border-b border-border/60 last:border-none last:pb-0"
                      >
                        <div>
                          <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                            {row.who}
                          </p>
                          <a
                            href={row.target}
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavClick(row.target);
                            }}
                            className="font-display text-lg font-semibold text-primary hover:underline"
                          >
                            {row.pick}
                          </a>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider" />

        {/* Good to Know Before You Book */}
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
                <p className="text-sm font-medium tracking-widest uppercase text-primary">
                  Practical Stay Details
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-foreground leading-tight">
                  Good to Know Before You Book
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Check-in is from 12:00 noon and check-out is at 11:00 AM. Early
                  check-in and late check-out are available on request, subject
                  to availability and a fee. There is no on-site parking and
                  pets are not allowed —{" "}
                  <a
                    href="/#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/#contact");
                    }}
                    className="text-primary font-medium underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    contact us
                  </a>{" "}
                  for drop-off and nearby parking advice. The temple is a few
                  minutes&apos; walk and Dashashwamedh Ghat is about 10 minutes
                  on foot, so whichever room you choose, you are staying in the
                  heart of the old city. See{" "}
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
                  and{" "}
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
                <p className="text-foreground font-medium text-base leading-relaxed">
                  Rooms are few and festival dates sell out early.{" "}
                  <a
                    href="https://live.ipms247.com/booking/book-rooms-rudreshwarmahadeokothibyvns"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    Book direct
                  </a>{" "}
                  for the best rate, or read what guests say on our{" "}
                  <a
                    href="/reviews"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("/reviews");
                    }}
                    className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    reviews page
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
                  onClick={() => handleNavClick("/reviews")}
                  size="lg"
                  variant="outline"
                  className="border-border rounded-full px-8"
                >
                  Read Guest Reviews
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
                {ROOM_FAQS.map((faq, idx) => {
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
                              {faq.answer}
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
        images={getCurrentImages()}
        currentIndex={lightboxImageIdx}
        onClose={() => setLightboxOpen(false)}
        onPrev={handlePrevImage}
        onNext={handleNextImage}
        roomName={FEATURED_ROOMS[lightboxRoomIdx]?.name || "Room"}
      />
    </div>
  );
}
