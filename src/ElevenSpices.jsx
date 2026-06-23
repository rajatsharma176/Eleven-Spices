import { useState, useEffect, useRef } from "react";

// ── Palette ──────────────────────────────────────────────
// #0A0A0A  obsidian-black   background
// #1C1C1C  charcoal         card / nav surface
// #C9A84C  gold             primary accent
// #E8D5A3  cream-gold       text / secondary accent
// #F5F0E8  ivory            body text
// #2A2A2A  deep-charcoal    card borders / dividers

const GOLD = "#C9A84C";
const CREAM = "#F5F0E8";
const CREAM_GOLD = "#E8D5A3";

// ── Image Placeholder ─────────────────────────────────────
function ImgPlaceholder({ label, className = "", aspectRatio = "aspect-video", children }) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center bg-[#1a1a1a] border-2 border-dashed border-[#C9A84C]/40 overflow-hidden ${aspectRatio} ${className}`}
    >
      <div className="text-center px-4">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full border-2 border-[#C9A84C]/50 flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" className="w-6 h-6">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        </div>
        <p className="text-[#C9A84C] font-mono text-xs tracking-widest uppercase font-semibold">{label}</p>
        <p className="text-[#F5F0E8]/30 text-[10px] mt-1">Replace with actual image</p>
      </div>
      {children}
    </div>
  );
}

// ── Gold Divider ──────────────────────────────────────────
function GoldDivider() {
  return (
    <div className="flex items-center gap-3 justify-center my-4">
      <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A84C]" />
      <div className="w-1.5 h-1.5 rotate-45 bg-[#C9A84C]" />
      <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A84C]" />
    </div>
  );
}

// ── Section Label ─────────────────────────────────────────
function SectionLabel({ text }) {
  return (
    <p className="text-[#C9A84C] font-mono text-xs tracking-[0.3em] uppercase mb-3">{text}</p>
  );
}

// ── Star Rating ───────────────────────────────────────────
function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill={GOLD} className="w-4 h-4">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["Home", "Experience", "Menu", "Gallery", "Contact"];

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0A0A0A]/95 backdrop-blur-md shadow-lg shadow-black/50" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("home")}>
            <div className="w-10 h-10 rounded-full border-2 border-[#C9A84C] flex items-center justify-center bg-[#0A0A0A]/80">
              <span className="text-[#C9A84C] font-serif font-bold text-sm">ES</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-[#C9A84C] font-serif text-lg leading-none tracking-wider">Eleven Spices</p>
              <p className="text-[#F5F0E8]/50 text-[9px] tracking-[0.2em] uppercase">Fine Dining · Channi, Jammu</p>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <button
                key={l}
                onClick={() => scrollTo(l)}
                className="text-[#F5F0E8]/70 hover:text-[#C9A84C] text-sm tracking-widest uppercase font-medium transition-colors duration-300"
              >
                {l}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="tel:+919999999999"
            className="hidden md:flex items-center gap-2 bg-[#C9A84C] text-[#0A0A0A] px-5 py-2.5 text-xs font-bold tracking-widest uppercase rounded hover:bg-[#E8D5A3] transition-colors duration-300"
          >
            Reserve Table
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-[#C9A84C] focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-[#C9A84C] transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 bg-[#C9A84C] transition-all duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-[#C9A84C] transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#0A0A0A]/98 backdrop-blur-xl border-t border-[#C9A84C]/20 px-6 py-6 flex flex-col gap-1">
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              className="text-left text-[#F5F0E8]/80 hover:text-[#C9A84C] py-3 text-sm tracking-widest uppercase font-medium transition-colors duration-300 border-b border-white/5"
            >
              {l}
            </button>
          ))}
          <a
            href="tel:+919999999999"
            className="mt-4 bg-[#C9A84C] text-[#0A0A0A] py-4 text-center text-sm font-bold tracking-widest uppercase rounded hover:bg-[#E8D5A3] transition-colors duration-300 min-h-[48px] flex items-center justify-center"
          >
            Reserve A Table
          </a>
        </div>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      {/* Background image placeholder */}
      <div className="absolute inset-0">
       <img
  src="/images/hero.jpg"
  alt="Eleven Spices Hero"
  className="w-full h-full object-cover"
/>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/60 to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/60 via-transparent to-[#0A0A0A]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-4 pt-24 pb-16">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-8 bg-[#C9A84C]" />
          <p className="text-[#C9A84C] font-mono text-[10px] tracking-[0.4em] uppercase">Est. Channi, Jammu</p>
          <div className="h-px w-8 bg-[#C9A84C]" />
        </div>

        {/* Main Heading */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-[#F5F0E8] leading-none tracking-tight mb-2">
          ELEVEN
        </h1>
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-none tracking-tight mb-6"
          style={{ color: GOLD }}>
          SPICES
        </h1>

        <GoldDivider />

        <p className="text-[#E8D5A3] text-base sm:text-xl md:text-2xl font-light tracking-widest mt-2 mb-10 max-w-md">
          Where Every Bite Tells A Story
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm sm:max-w-none sm:w-auto">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="min-h-[52px] px-8 bg-[#C9A84C] text-[#0A0A0A] font-bold text-sm tracking-widest uppercase rounded flex items-center justify-center hover:bg-[#E8D5A3] transition-all duration-300 shadow-lg shadow-[#C9A84C]/20"
          >
            Reserve A Table
          </a>
          <a
            href="#menu"
            onClick={(e) => { e.preventDefault(); document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" }); }}
            className="min-h-[52px] px-8 border border-[#C9A84C]/60 text-[#C9A84C] font-bold text-sm tracking-widest uppercase rounded flex items-center justify-center hover:bg-[#C9A84C]/10 hover:border-[#C9A84C] transition-all duration-300 backdrop-blur-sm"
          >
            View Menu
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <p className="text-[#F5F0E8]/30 text-[9px] tracking-[0.3em] uppercase">Scroll</p>
          <div className="w-px h-8 bg-gradient-to-b from-[#C9A84C]/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// EXPERIENCE
// ─────────────────────────────────────────────────────────
function Experience() {
  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" className="w-7 h-7">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      title: "Authentic Flavours",
      desc: "Rooted in centuries-old Kashmiri and Dogra culinary traditions, every dish carries the soul of Jammu's rich heritage — crafted with 11 hand-ground spices.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" className="w-7 h-7">
          <path d="M12 2a5 5 0 100 10A5 5 0 0012 2z" />
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
      ),
      title: "Expert Chefs",
      desc: "Our culinary team brings together decades of expertise. Each chef is a storyteller who transforms the finest local ingredients into unforgettable masterpieces.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" className="w-7 h-7">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      title: "Premium Ambience",
      desc: "Step into a space designed to delight all senses. From warm golden lighting to curated interiors, every corner of Eleven Spices breathes elegance.",
    },
  ];

  return (
    <section id="experience" className="bg-[#0A0A0A] py-20 md:py-28 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel text="Our Story" />
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5F0E8] font-bold">
            The Eleven Spices
            <span className="block text-[#C9A84C]">Experience</span>
          </h2>
          <GoldDivider />
          <p className="text-[#F5F0E8]/50 max-w-xl mx-auto mt-2 text-sm sm:text-base leading-relaxed">
            A sanctuary of flavour in the heart of Jammu — where tradition meets refinement,
            and every meal becomes a memory.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Feature Cards */}
          <div className="flex flex-col gap-5">
            {features.map((f, i) => (
              <div
                key={i}
                className="group flex gap-5 p-5 bg-[#1C1C1C] border border-[#C9A84C]/15 rounded-xl hover:border-[#C9A84C]/50 hover:bg-[#1C1C1C]/80 transition-all duration-400"
                style={{ backdropFilter: "blur(10px)" }}
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center group-hover:bg-[#C9A84C]/20 transition-colors duration-300">
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-[#E8D5A3] font-serif text-lg font-semibold mb-1">{f.title}</h3>
                  <p className="text-[#F5F0E8]/50 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* About Image */}
          <div className="relative">
           <img
  src="/images/about.png"
  alt="About Eleven Spices"
  className="w-full h-[500px] rounded-2xl object-cover"
  onError={() => console.log("About image failed to load")}
/>
            {/* Decorative frame */}
            <div className="absolute -top-3 -right-3 w-full h-full border-2 border-[#C9A84C]/20 rounded-2xl -z-10" />
            {/* Stat pill */}
            <div className="absolute -bottom-4 -left-4 bg-[#C9A84C] text-[#0A0A0A] rounded-xl px-5 py-3 shadow-xl">
              <p className="font-bold text-xl font-serif">10+</p>
              <p className="text-[10px] font-bold tracking-widest uppercase">Years of Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// SIGNATURE DISHES
// ─────────────────────────────────────────────────────────
function SignatureDishes() {
  const dishes = [
    {
      img: "signature_dish_1.jpg",
      badge: "Chef's Special",
      badgeColor: "bg-[#C9A84C] text-[#0A0A0A]",
      name: "Rogan Josh Royale",
      desc: "Slow-braised Kashmiri lamb in a velvety saffron-cardamom gravy, simmered for 6 hours with 11 signature spices.",
      price: "₹ 650",
      tag: "Non-Veg",
    },
    {
      img: "Signature_dish_2.png",
      badge: "Most Loved",
      badgeColor: "bg-white/10 text-[#E8D5A3] border border-[#C9A84C]/40",
      name: "Dogra Dum Aloo",
      desc: "Baby potatoes encased in a smoky yoghurt sauce, kissed with local red chillies and Kashmiri saffron.",
      price: "₹ 380",
      tag: "Vegetarian",
    },
    {
      img: "Signature_dish_3.png",
      badge: "House Signature",
      badgeColor: "bg-white/10 text-[#E8D5A3] border border-[#C9A84C]/40",
      name: "Eleven Spices Biryani",
      desc: "Fragrant long-grain basmati rice layered with tender meat, rose water, crispy shallots, and our secret spice blend.",
      price: "₹ 780",
      tag: "Signature",
    },
  ];

  return (
    <section id="menu" className="bg-[#111111] py-20 md:py-28 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel text="Culinary Artistry" />
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5F0E8] font-bold">
            Chef's Signature
            <span className="block text-[#C9A84C]">Collection</span>
          </h2>
          <GoldDivider />
          <p className="text-[#F5F0E8]/50 max-w-md mx-auto mt-2 text-sm leading-relaxed">
            Each dish is a portrait — composed, intentional, and utterly unforgettable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dishes.map((d, i) => (
            <div
              key={i}
              className="group bg-[#1C1C1C] border border-[#C9A84C]/15 rounded-2xl overflow-hidden hover:border-[#C9A84C]/50 hover:-translate-y-1 transition-all duration-400"
            >
              {/* Image */}
<div className="relative">
  <img
    src={`/images/${d.img}`}
    alt={d.name}
    className="w-full aspect-[4/3] object-cover"
  />

  <div
    className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${d.badgeColor}`}
  >
    {d.badge}
  </div>

  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#0A0A0A]/80 text-[#C9A84C] border border-[#C9A84C]/30">
    {d.tag}
  </div>
</div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-serif text-xl text-[#E8D5A3] font-semibold mb-2">{d.name}</h3>
                <p className="text-[#F5F0E8]/45 text-sm leading-relaxed mb-4">{d.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#C9A84C] font-serif text-xl font-bold">{d.price}</span>
                  <button className="text-[10px] font-bold tracking-widest uppercase text-[#0A0A0A] bg-[#C9A84C] px-4 py-2 rounded hover:bg-[#E8D5A3] transition-colors duration-300 min-h-[36px]">
                    Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="border border-[#C9A84C]/50 text-[#C9A84C] px-8 py-4 text-xs font-bold tracking-widest uppercase rounded hover:bg-[#C9A84C]/10 transition-all duration-300 min-h-[52px]">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// WHY CHOOSE
// ─────────────────────────────────────────────────────────
function WhyChoose() {
  const benefits = [
    {
      icon: "🌿",
      title: "Fresh Ingredients",
      desc: "We source seasonal produce from local Jammu farms daily. No preservatives, no compromises — ever.",
    },
    {
      icon: "📜",
      title: "Authentic Recipes",
      desc: "Our recipes are heirloom — passed down through generations and honoured with every serving.",
    },
    {
      icon: "✨",
      title: "Luxury Dining",
      desc: "From the first glance to the last bite, every detail is curated for a five-star experience.",
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family Friendly",
      desc: "A space where families create lasting memories — with a menu that delights every generation.",
    },
  ];

  return (
    <section className="bg-[#0A0A0A] py-20 md:py-28 px-4 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#C9A84C]/3 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <SectionLabel text="Our Promise" />
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5F0E8] font-bold">
            Why Choose
            <span className="block text-[#C9A84C]">Eleven Spices</span>
          </h2>
          <GoldDivider />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="group text-center p-7 bg-[#1C1C1C] border border-[#C9A84C]/15 rounded-2xl hover:border-[#C9A84C]/50 hover:bg-[#1C1C1C] transition-all duration-400 hover:-translate-y-1"
              style={{ backdropFilter: "blur(10px)" }}
            >
              <div className="text-4xl mb-4">{b.icon}</div>
              <div className="w-10 h-px bg-[#C9A84C]/50 mx-auto mb-4 group-hover:w-16 transition-all duration-500" />
              <h3 className="text-[#E8D5A3] font-serif text-lg font-semibold mb-3">{b.title}</h3>
              <p className="text-[#F5F0E8]/45 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// REVIEWS
// ─────────────────────────────────────────────────────────
function Reviews() {
  const reviews = [
    {
      name: "Priya Sharma",
      role: "Food Blogger",
      review:
        "Eleven Spices is an absolute gem in Jammu. The Rogan Josh Royale was unlike anything I've tasted — rich, aromatic, and deeply soulful. The ambience is simply breathtaking.",
      stars: 5,
    },
    {
      name: "Arjun Khanna",
      role: "Business Traveller",
      review:
        "I travel to Jammu frequently for work, and Eleven Spices is always my first stop. Impeccable service, extraordinary flavours, and an atmosphere that makes every meal feel like an occasion.",
      stars: 5,
    },
    {
      name: "Meera & Rahul Gupta",
      role: "Anniversary Celebration",
      review:
        "We celebrated our anniversary here and it was magical. The staff went above and beyond, the biryani was legendary, and the candle-lit ambience was pure romance. Highly recommend!",
      stars: 5,
    },
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((p) => (p + 1) % reviews.length), 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#111111] py-20 md:py-28 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel text="Guest Stories" />
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5F0E8] font-bold">
            Voices of Our
            <span className="block text-[#C9A84C]">Guests</span>
          </h2>
          <GoldDivider />
        </div>

        {/* Carousel */}
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden min-h-[240px]">
            {reviews.map((r, i) => (
              <div
                key={i}
                className={`transition-all duration-700 ${
                  i === active ? "opacity-100 translate-x-0" : "opacity-0 absolute inset-0 translate-x-4"
                }`}
              >
                <div className="bg-[#1C1C1C] border border-[#C9A84C]/20 rounded-2xl p-8 md:p-10 text-center"
                  style={{ backdropFilter: "blur(10px)" }}>
                  <div className="text-5xl text-[#C9A84C]/20 font-serif leading-none mb-4">"</div>
                  <p className="text-[#F5F0E8]/70 text-base sm:text-lg leading-relaxed mb-6 italic">
                    {r.review}
                  </p>
                  <Stars count={r.stars} />
                  <div className="mt-4">
                    <p className="text-[#E8D5A3] font-serif font-semibold text-lg">{r.name}</p>
                    <p className="text-[#C9A84C] text-xs tracking-widest uppercase">{r.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === active ? "w-8 h-2 bg-[#C9A84C]" : "w-2 h-2 bg-[#C9A84C]/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Rating summary */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-14 pt-10 border-t border-[#C9A84C]/15">
          {[
            { num: "4.9", label: "Google Rating" },
            { num: "500+", label: "Happy Guests" },
            { num: "10+", label: "Years Serving" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-serif text-4xl font-bold text-[#C9A84C]">{s.num}</p>
              <p className="text-[#F5F0E8]/40 text-xs tracking-widest uppercase mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// GALLERY
// ─────────────────────────────────────────────────────────
function Gallery() {
  const images = [
    { label: "Gallery_Image_1.jpg" },
    { label: "Gallery_Image_2.jpg" },
    { label: "Gallery_Image_3.jpg" },
    { label: "Gallery_Image_4.jpg" },
    { label: "Gallery_Image_5.jpg" },
    { label: "Gallery_Image_6.jpg" },
  ];

  return (
    <section id="gallery" className="bg-[#0A0A0A] py-20 md:py-28 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel text="Visual Journey" />
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5F0E8] font-bold">
            A Glimpse Into
            <span className="block text-[#C9A84C]">Eleven Spices</span>
          </h2>
          <GoldDivider />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl border border-[#C9A84C]/10 hover:border-[#C9A84C]/40 transition-all duration-500"
            >
              <img
                src={`/images/${img.label}`}
                alt={`Gallery ${i + 1}`}
                className="w-full aspect-square object-cover"
              />

              <div className="absolute inset-0 bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/5 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// RESERVATION CTA
// ─────────────────────────────────────────────────────────
function ReserveCTA() {
  return (
    <section className="relative py-20 md:py-28 px-4 overflow-hidden bg-[#111111]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#C9A84C]/5 blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <SectionLabel text="Book Your Experience" />
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#F5F0E8] font-bold mb-4">
          Reserve Your
          <span className="block text-[#C9A84C]">Table Today</span>
        </h2>
        <GoldDivider />
        <p className="text-[#F5F0E8]/50 text-sm sm:text-base mt-4 mb-10 leading-relaxed">
          Make your evening unforgettable. Reserve a table at Eleven Spices and let us craft
          a dining experience that stays with you long after the meal.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/919999999999?text=I'd like to reserve a table at Eleven Spices"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[52px] px-8 bg-[#C9A84C] text-[#0A0A0A] font-bold text-sm tracking-widest uppercase rounded flex items-center justify-center gap-2 hover:bg-[#E8D5A3] transition-all duration-300 shadow-lg shadow-[#C9A84C]/20"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Reserve Table
          </a>
          <a
            href="tel:+919999999999"
            className="min-h-[52px] px-8 border border-[#C9A84C]/60 text-[#C9A84C] font-bold text-sm tracking-widest uppercase rounded flex items-center justify-center gap-2 hover:bg-[#C9A84C]/10 transition-all duration-300"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.82 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
            </svg>
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// CONTACT
// ─────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="bg-[#0A0A0A] py-20 md:py-28 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel text="Find Us" />
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5F0E8] font-bold">
            Location &
            <span className="block text-[#C9A84C]">Contact</span>
          </h2>
          <GoldDivider />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Info */}
          <div className="flex flex-col gap-6">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" className="w-5 h-5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
                label: "Address",
                value: "Channi, Jammu, Jammu & Kashmir, India",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" className="w-5 h-5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.82 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
                  </svg>
                ),
                label: "Phone",
                value: "+91 XXXXX XXXXX (Add your number)",
                href: "tel:+919999999999",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" className="w-5 h-5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                ),
                label: "Email",
                value: "hello@elevenspices.in (Add your email)",
                href: "mailto:hello@elevenspices.in",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5" className="w-5 h-5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                ),
                label: "Hours",
                value: "Mon–Sun: 12:00 PM – 11:00 PM",
              },
            ].map((c, i) => (
              <div key={i} className="flex gap-4 p-5 bg-[#1C1C1C] border border-[#C9A84C]/15 rounded-xl">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center">
                  {c.icon}
                </div>
                <div>
                  <p className="text-[#C9A84C] text-[10px] tracking-widest uppercase font-bold mb-0.5">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} className="text-[#F5F0E8]/70 text-sm hover:text-[#C9A84C] transition-colors">
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-[#F5F0E8]/70 text-sm">{c.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

         {/* Google Map */}
<div className="relative">
  <div className="rounded-2xl overflow-hidden border border-[#C9A84C]/20">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3357.4078986769805!2d74.8603337!3d32.7017872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391e84b07a95554f%3A0xd90d96275df3ff54!2sEleven%20spices%20BUFFET%20%2F%20ALA%20CARTE%20%7C%20BUFFET%20RESTAURANT%20IN%20JAMMU%20%7C%20TOP%20RESTAURANT!5e0!3m2!1sen!2sin!4v1782208781871!5m2!1sen!2sin"
      width="100%"
      height="450"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Eleven Spices Location"
    ></iframe>
  </div>

  <div className="absolute -bottom-3 -right-3 w-full h-full border border-[#C9A84C]/15 rounded-2xl -z-10" />
</div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────────
function Footer() {
  const socials = [
    { name: "Instagram", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg> },
    { name: "Facebook", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg> },
    { name: "WhatsApp", icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg> },
  ];

  const links = ["Home", "Experience", "Menu", "Gallery", "Contact"];

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#C9A84C]/15 pt-14 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full border-2 border-[#C9A84C] flex items-center justify-center">
                <span className="text-[#C9A84C] font-serif font-bold text-sm">ES</span>
              </div>
              <div>
                <p className="text-[#C9A84C] font-serif text-lg leading-none">Eleven Spices</p>
                <p className="text-[#F5F0E8]/30 text-[9px] tracking-[0.2em] uppercase">Fine Dining · Jammu</p>
              </div>
            </div>
            <p className="text-[#F5F0E8]/40 text-sm leading-relaxed max-w-xs">
              Where every bite tells a story. Elevating Jammu's dining culture, one plate at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-[#C9A84C] text-xs tracking-widest uppercase font-bold mb-5">Quick Links</p>
            <div className="flex flex-col gap-2">
              {links.map((l) => (
                <button
                  key={l}
                  onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
                  className="text-left text-[#F5F0E8]/45 text-sm hover:text-[#C9A84C] transition-colors duration-300"
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Social & CTA */}
          <div>
            <p className="text-[#C9A84C] text-xs tracking-widest uppercase font-bold mb-5">Follow Us</p>
            <div className="flex gap-3 mb-6">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="w-10 h-10 rounded-full bg-[#1C1C1C] border border-[#C9A84C]/20 flex items-center justify-center text-[#F5F0E8]/50 hover:text-[#C9A84C] hover:border-[#C9A84C]/60 transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <div className="bg-[#1C1C1C] border border-[#C9A84C]/15 rounded-xl p-4">
              <p className="text-[#E8D5A3] text-xs font-bold mb-1">Opening Hours</p>
              <p className="text-[#F5F0E8]/45 text-xs">Mon – Sun: 12:00 PM – 11:00 PM</p>
              <p className="text-[#C9A84C] text-[10px] mt-1">Open all days · No holidays</p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#C9A84C]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#F5F0E8]/25 text-xs text-center">
            © 2025 Eleven Spices. All rights reserved. · Channi, Jammu
          </p>
          <p className="text-[#F5F0E8]/20 text-xs">
            Designed with ♥ for fine dining.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────
// FLOATING WHATSAPP BUTTON
// ─────────────────────────────────────────────────────────
function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919999999999?text=Hi! I'd like to reserve a table at Eleven Spices."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Reservation"
      className="fixed bottom-6 right-4 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl shadow-[#25D366]/30 hover:scale-110 hover:shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-300"
    >
      <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

// ─────────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="bg-[#0A0A0A] text-[#F5F0E8] font-sans min-h-screen overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .font-serif { font-family: 'Playfair Display', Georgia, serif; }
        .font-sans { font-family: 'Inter', system-ui, sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0A0A0A; }
        ::-webkit-scrollbar-thumb { background: #C9A84C40; border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: #C9A84C80; }
      `}</style>

      <Navbar />
      <Hero />
      <Experience />
      <SignatureDishes />
      <WhyChoose />
      <Reviews />
      <Gallery />
      <ReserveCTA />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
