import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Home,
  MessageCircle,
  Heart,
  ShieldCheck,
  PlayCircle,
  Rotate3D,
  Menu,
  X,
} from "lucide-react";
import Chatbot from "./components/Chatbot";

export default function ImagineThatLandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showResults, setShowResults] = useState(false);

  const steps = [
    { icon: MessageCircle, title: "Tell AI what", highlight: "you want" },
    { icon: Home, title: "AI matches", highlight: "perfect homes" },
    { icon: Rotate3D, title: "Explore in VR", highlight: "before you buy" },
    { icon: Heart, title: "Find a home that", highlight: "fits your lifestyle" },
  ];

  const features = [
    {
      icon: Search,
      title: "Smart Match",
      text: "AI matches homes that fit your dream lifestyle.",
    },
    {
      icon: Rotate3D,
      title: "360° Tours",
      text: "Immersive tours, anytime and anywhere.",
    },
    {
      icon: PlayCircle,
      title: "Video Walkthroughs",
      text: "See every detail before you visit.",
    },
    {
      icon: ShieldCheck,
      title: "Trusted & Secure",
      text: "Your search and data stay protected.",
    },
  ];

  const cards = [
    {
      title: "Stunning Interiors",
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Modern Comfort",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Outdoor Living",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f4ec] text-slate-950">
      <section className="relative min-h-screen">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(248,244,236,.98) 0%, rgba(248,244,236,.88) 34%, rgba(248,244,236,.22) 58%, rgba(6,19,38,.08) 100%), url('https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2200&q=90')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-[#f8f4ec]" />

        <nav className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <div className="flex items-center gap-3">
            <Home className="h-9 w-9 text-amber-600" />
            <span className="text-xl font-semibold tracking-[0.32em] text-slate-900">
              IMAGINE <span className="text-amber-600">THAT</span>
            </span>
          </div>

          <div className="hidden items-center gap-10 font-medium lg:flex">
            <a href="#how" className="hover:text-amber-700">
              How It Works
            </a>
            <a href="#features" className="hover:text-amber-700">
              Features
            </a>
            <a href="#listings" className="hover:text-amber-700">
              Listings
            </a>
            <a href="#about" className="hover:text-amber-700">
              About
            </a>
            <a href="#contact" className="hover:text-amber-700">
              Contact
            </a>
          </div>

          <a href="#features" className="hidden rounded-lg bg-gradient-to-r from-amber-500 to-amber-300 px-7 py-3 font-bold shadow-lg shadow-amber-900/20 lg:block">
            GET STARTED
          </a>

          <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="relative z-30 mx-6 rounded-2xl bg-white/95 p-5 shadow-xl lg:hidden">
            <div className="grid gap-4 font-medium">
              <a href="#how">How It Works</a>
              <a href="#features">Features</a>
              <a href="#listings">Listings</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        )}

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 pb-12 pt-8 lg:grid-cols-[.46fr_.54fr] lg:px-10 lg:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="mb-2 h-1 w-64 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
            <h1 className="font-serif text-7xl leading-[.82] tracking-tight text-slate-950 drop-shadow-sm sm:text-8xl lg:text-9xl">
              Imagine
              <span className="block bg-gradient-to-r from-amber-700 via-amber-300 to-amber-700 bg-clip-text font-serif italic text-transparent">
                That
              </span>
            </h1>
            <p className="mt-8 text-xl font-semibold uppercase tracking-[0.22em] text-slate-900 sm:text-2xl">
              Describe it. AI finds it.
              <span className="mt-2 block text-amber-700">You live it.</span>
            </p>
            <div className="mt-8 flex flex-col md:flex-row gap-4">
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Describe your dream home..."
                className="w-full md:w-[500px] px-6 py-4 rounded-2xl border border-gray-300 shadow-lg text-lg outline-none"
                aria-label="Search your dream home"
              />
              <button
                onClick={() => setShowResults(Boolean(searchText))}
                disabled={!searchText}
                className={`rounded-2xl px-8 py-4 text-lg font-semibold transition-all ${searchText ? "bg-black text-white hover:scale-105" : "bg-slate-300 text-slate-700 cursor-not-allowed"}`}
                aria-label="Search with AI"
              >
                Search With AI
              </button>
            </div>

            <div className="mt-10 grid gap-4">
              {showResults && (
                <div className="mt-6 rounded-3xl bg-white/90 p-6 shadow-xl border border-amber-200">
                  <p className="text-sm uppercase tracking-widest text-amber-700 font-bold">
                    AI Results
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-gray-900">
                    Homes matching: {searchText || "your dream home"}
                  </h3>

                  <div className="mt-4 grid gap-4">
                    <div className="rounded-2xl border p-4">
                      <p className="font-bold">Modern Family Home</p>
                      <p className="text-gray-600">4 beds • 3 baths • backyard • garage</p>
                    </div>

                    <div className="rounded-2xl border p-4">
                      <p className="font-bold">Luxury Smart Home</p>
                      <p className="text-gray-600">Open kitchen • large windows • AI tour ready</p>
                    </div>
                  </div>
                </div>
              )}
              <div id="how" className="grid gap-4">
                {steps.map((step) => (
                  <div
                    key={step.highlight}
                    className="flex items-center gap-5 border-b border-amber-700/20 pb-4"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-slate-950 to-blue-950 text-white shadow-xl ring-4 ring-white">
                      <step.icon className="h-8 w-8" />
                    </div>
                    <div className="text-lg font-semibold uppercase tracking-wide">
                      <span>{step.title}</span>
                      <span className="block text-blue-800">{step.highlight}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="ml-auto max-w-3xl rounded-[2rem] border border-white/40 bg-white/10 p-4 backdrop-blur-sm">
              <div className="rounded-[1.6rem] bg-slate-950/80 p-6 text-white shadow-2xl shadow-slate-950/30 lg:w-[360px]">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-bold">
                    <Home className="text-amber-400" /> Imagine That
                  </div>
                  <Menu />
                </div>
                <div className="rounded-2xl bg-blue-950 p-4 text-sm leading-relaxed shadow-inner">
                  I want a modern ranch home with 5+ acres, a pool, outdoor kitchen, and beautiful sunset views.
                </div>
                <div className="mt-4 rounded-2xl bg-white p-4 text-sm text-slate-900">
                  Great choice! Here are homes that match your lifestyle.
                </div>
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
                  alt="Luxury ranch estate"
                  className="mt-4 h-40 w-full rounded-2xl object-cover"
                />
                <div className="mt-3 font-semibold text-white">Luxury Ranch Estate</div>
                <div className="text-sm text-slate-300">5.2 Acres • 4 Bed • 4.5 Bath</div>
                <button className="mt-4 w-full rounded-xl bg-white px-5 py-3 font-bold text-blue-950">
                  View in 3D / VR
                </button>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-3" id="listings">
                {cards.map((card) => (
                  <div
                    key={card.title}
                    className="group overflow-hidden rounded-3xl border border-amber-300 bg-white/70 p-2 shadow-xl shadow-amber-900/10"
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-48 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-105"
                    />
                    <p className="py-3 text-center text-sm font-bold uppercase tracking-wide text-slate-900">
                      {card.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 mb-10 mx-auto grid max-w-5xl gap-2 rounded-3xl bg-white/80 p-4 shadow-xl backdrop-blur md:grid-cols-4" id="features">
          {features.map((feature) => (
            <div key={feature.title} className="p-5 text-center">
              <feature.icon className="mx-auto mb-3 h-10 w-10 text-amber-600" />
              <h3 className="font-bold uppercase text-blue-950">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{feature.text}</p>
            </div>
          ))}
        </div>

        <section id="about" className="relative z-10 mx-auto max-w-5xl rounded-3xl bg-white/90 p-8 shadow-xl backdrop-blur sm:p-10">
          <h2 className="text-3xl font-bold text-slate-950">About Imagine That</h2>
          <p className="mt-4 text-slate-600">
            Imagine That helps buyers discover perfect homes with AI-powered search, immersive tours, and trusted guidance.
          </p>
        </section>

        <section id="contact" className="relative z-10 mx-auto mt-8 max-w-5xl rounded-3xl bg-amber-50 p-8 shadow-xl backdrop-blur sm:p-10">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto] items-center">
            <div>
              <h3 className="text-2xl font-bold text-slate-950">Ready to find your next home?</h3>
              <p className="mt-2 text-slate-600">Connect with our team for a personalized search experience.</p>
            </div>
            <a href="mailto:hello@imaginethat.ai" className="inline-flex rounded-2xl bg-slate-950 px-6 py-4 text-center text-white shadow-lg transition hover:bg-slate-800">
              Contact Us
            </a>
          </div>
        </section>

        <div className="relative z-10 pb-8 text-center text-xl font-bold uppercase tracking-[0.28em] text-slate-950">
          The <span className="text-amber-700">future</span> of real estate is here.
        </div>
      </section>
      <Chatbot />
    </main>
  );
}
