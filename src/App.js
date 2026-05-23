import React, { useEffect, useState } from "react";

const services = [
  {
    title: "Construction",
    icon: "🏗️",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    description:
      "We provide reliable construction solutions for residential, commercial, and infrastructure projects with strong attention to quality, safety, planning, and timely completion.",
  },
  {
    title: "Trading",
    icon: "🚚",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    description:
      "Our trading service connects businesses with trusted products, materials, and supply networks through transparent, efficient, and value-driven operations.",
  },
  {
    title: "My EV Yatra Software Service",
    icon: "⚡",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80",
    description:
      "My EV Yatra is a smart EV software service that helps users discover charging stations, plan EV journeys, and support the growth of sustainable mobility.",
  },
];

const reviews = [
  {
    name: "Rahul Menon",
    role: "Business Owner",
    text: "AVI Connection Limited delivered a professional and reliable service. Their planning, communication, and project handling were excellent.",
  },
  {
    name: "Anjali Nair",
    role: "EV User",
    text: "The My EV Yatra concept is very useful for EV travellers. It can make charging station discovery much easier and more convenient.",
  },
  {
    name: "Sameer Khan",
    role: "Trading Partner",
    text: "Their trading support is transparent, fast, and dependable. We had a smooth business experience from start to delivery.",
  },
];

const values = [
  { icon: "✅", title: "Quality", text: "Professional work standards" },
  { icon: "🤝", title: "Trust", text: "Customer-first approach" },
  { icon: "🎯", title: "Growth", text: "Future-ready solutions" },
];

function Button({ children, variant = "primary", className = "", onClick }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-3 font-bold transition duration-300";
  const styles =
    variant === "outline"
      ? "border border-white/20 bg-white/5 text-white hover:bg-white/10"
      : "bg-cyan-400 text-slate-950 hover:bg-cyan-300";

  return (
    <button onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}

export default function AVIConnectionWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeReview, setActiveReview] = useState(0);

  const navItems = ["Home", "About", "Services", "Reviews", "Contact"];

  useEffect(() => {
    const reviewTimer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 6000);

    return () => clearInterval(reviewTimer);
  }, []);

  const nextReview = () => {
    setActiveReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div className="min-h-screen scroll-smooth bg-slate-950 text-white">
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 font-black text-slate-950 shadow-lg shadow-cyan-500/30">
              AVI
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-wide">AVI Connectings</h1>
              <p className="text-xs text-slate-400">LLP</p>
            </div>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-slate-300 transition hover:text-cyan-300"
              >
                {item}
              </a>
            ))}
            <a href="#contact">
              <Button>Get Started</Button>
            </a>
          </div>

          <button
            className="rounded-xl border border-white/10 px-3 py-2 text-2xl md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-slate-950 px-6 py-5 md:hidden">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-slate-300 hover:text-cyan-300"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      <section id="home" className="relative overflow-hidden pt-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.25),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(37,99,235,0.22),transparent_35%)]" />
        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div className="animate-[fadeIn_0.8s_ease-out]">
            <span className="mb-6 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-200">
              Construction • Trading • EV Software Solutions
            </span>
            <h2 className="max-w-3xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Building Reliable Business Connections for a Smarter Future.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              AVI Connection Limited delivers professional services across construction, trading, and innovative EV software solutions through My EV Yatra.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#services">
                <Button className="group">
                  Explore Services <span className="ml-2 transition group-hover:translate-x-1">→</span>
                </Button>
              </a>
              <a href="#contact">
                <Button variant="outline">Contact Us</Button>
              </a>
            </div>
          </div>

          <div className="animate-[fadeIn_1s_ease-out]">
            <div className="relative rounded-[2.5rem] border border-white/10 bg-white/10 p-4 shadow-2xl shadow-cyan-500/20 backdrop-blur-xl transition duration-500 hover:-translate-y-2">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
                alt="Modern business office"
                className="h-[520px] w-full rounded-[2rem] object-cover"
              />
              <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/10 bg-slate-950/80 p-6 backdrop-blur-lg">
                <p className="text-sm text-slate-300">Trusted multi-service business partner</p>
                <h3 className="mt-2 text-2xl font-bold">AVI Connection Limited</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-slate-900 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 font-semibold text-cyan-300">About Us</p>
              <h2 className="text-4xl font-black md:text-5xl">A trusted company with future-focused services.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                AVI Connection Limited is focused on delivering dependable business solutions in construction, trading, and technology-based EV services. Our approach is built on quality, trust, innovation, and long-term customer relationships.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {values.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white transition duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-xl hover:shadow-cyan-500/10"
                >
                  <div className="mb-5 text-4xl">{item.icon}</div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm text-slate-400">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 font-semibold text-cyan-300">Our Services</p>
            <h2 className="text-4xl font-black md:text-5xl">Powerful services designed for real business needs.</h2>
            <p className="mt-5 text-slate-300">
              We combine operational excellence and modern technology to support clients across multiple sectors.
            </p>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 text-white shadow-xl shadow-black/30 transition duration-500 hover:-translate-y-3 hover:border-cyan-300/40"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  <div className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-3xl shadow-lg">
                    {service.icon}
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-bold">{service.title}</h3>
                  <p className="mt-4 leading-7 text-slate-300">{service.description}</p>
                  <button className="mt-6 flex items-center gap-2 font-semibold text-cyan-300 transition group-hover:gap-4">
                    Learn More <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-slate-900 px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-3 font-semibold text-cyan-300">Happy Customers</p>
          <h2 className="text-4xl font-black md:text-5xl">What our customers say</h2>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300">
            Real feedback from customers who trust AVI Connection Limited for reliable service and professional support.
          </p>

          <div className="relative mt-14 flex items-center justify-center">
            <button
              onClick={prevReview}
              className="absolute left-0 z-20 hidden h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/10 text-3xl text-white backdrop-blur-md transition hover:bg-cyan-400 hover:text-slate-950 md:flex"
            >
              ‹
            </button>

            <div className="grid w-full gap-6 md:grid-cols-3 md:items-center">
              {[-1, 0, 1].map((offset) => {
                const reviewIndex =
                  (activeReview + offset + reviews.length) % reviews.length;
                const review = reviews[reviewIndex];
                const isCenter = offset === 0;

                return (
                  <div
                    key={`${review.name}-${offset}`}
                    className={`rounded-3xl border p-8 text-white transition-all duration-500 ${
                      isCenter
                        ? "scale-100 border-cyan-300/50 bg-white/10 shadow-2xl shadow-cyan-500/20 md:scale-110"
                        : "scale-95 border-white/10 bg-white/5 opacity-70 shadow-xl shadow-black/20"
                    }`}
                  >
                    <div className="mb-5 text-2xl text-yellow-400">★★★★★</div>
                    <p
                      className={`leading-8 ${
                        isCenter
                          ? "text-xl font-medium text-slate-100"
                          : "text-sm text-slate-300"
                      }`}
                    >
                      “{review.text}”
                    </p>
                    <div className="mt-7">
                      <h3
                        className={`font-bold ${
                          isCenter ? "text-2xl text-white" : "text-lg text-slate-200"
                        }`}
                      >
                        {review.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">{review.role}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={nextReview}
              className="absolute right-0 z-20 hidden h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/10 text-3xl text-white backdrop-blur-md transition hover:bg-cyan-400 hover:text-slate-950 md:flex"
            >
              ›
            </button>
          </div>

          <div className="mt-10 flex justify-center gap-4 md:hidden">
            <Button onClick={prevReview} variant="outline">‹ Previous</Button>
            <Button onClick={nextReview}>Next ›</Button>
          </div>

          <div className="mt-10 flex justify-center gap-3">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveReview(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  activeReview === index
                    ? "w-10 bg-cyan-300"
                    : "w-3 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 font-semibold text-cyan-300">Contact Us</p>
            <h2 className="text-4xl font-black md:text-5xl">Let’s build something valuable together.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Contact AVI Connection Limited for construction, trading, or My EV Yatra software service enquiries.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <span className="text-2xl text-cyan-300">☎</span>
                <span className="text-slate-300">+91 00000 00000</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl text-cyan-300">✉</span>
                <span className="text-slate-300">info@aviconnection.com</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl text-cyan-300">📍</span>
                <span className="text-slate-300">Kerala, India</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-white">
            <form className="space-y-5">
              <input className="w-full rounded-2xl border border-white/10 bg-slate-950 px-5 py-4 outline-none transition focus:border-cyan-300" placeholder="Your Name" />
              <input className="w-full rounded-2xl border border-white/10 bg-slate-950 px-5 py-4 outline-none transition focus:border-cyan-300" placeholder="Email Address" />
              <input className="w-full rounded-2xl border border-white/10 bg-slate-950 px-5 py-4 outline-none transition focus:border-cyan-300" placeholder="Phone Number" />
              <textarea className="h-36 w-full rounded-2xl border border-white/10 bg-slate-950 px-5 py-4 outline-none transition focus:border-cyan-300" placeholder="Message" />
              <Button className="w-full rounded-2xl py-4 text-base">Send Message</Button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950 px-6 py-8 text-center text-slate-400">
        <p>© 2026 AVI Connection Limited. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
