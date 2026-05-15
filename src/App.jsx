import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence, useSpring } from "framer-motion";

/**
 * VIGYAPAN 360 — Premium Cinematic Agency Website
 * ─────────────────────────────────────────────────
 * Inspired by Blueprint Asia — White Premium Identity
 * Stack: React + Tailwind CSS + Framer Motion
 * 
 * SETUP INSTRUCTIONS:
 * 1. npm install framer-motion @studio-freight/lenis
 * 2. Add to globals.css: @import url('https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700&display=swap');
 */

// ─── CONSTANTS ─────────────────────────────────────────────────────────────

const BRAND = {
  name: "Vigyapan 360",
  tagline: "Marketing Without Borders.",
  sub: "We craft identities, run campaigns, and build brands that don't just compete — they dominate.",
  location: "Jhansi, India",
  email: "vigyapan360@gmail.com",
  phone: "+91 811-417-2501",
  whatsapp: "https://wa.me/+918114172501",
};

const VIDEO_URL = "/media/banner-video-6-2.mp4";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Social", href: "#social" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  { number: "01", title: "Meta & Social Ads", desc: "Precision-targeted campaigns that generate qualified leads and measurable ROI.", tags: ["Facebook", "Instagram", "Lead Gen"] },
  { number: "02", title: "Brand Identity", desc: "Visual systems built for recognition — logos, typography, and collateral.", tags: ["Identity", "Design", "Guidelines"] },
  { number: "03", title: "Social Media", desc: "Done-for-you content strategy, scheduling, and community management.", tags: ["Strategy", "Content", "Community"] },
  { number: "04", title: "Short-Form Video", desc: "Cinematic Reels and video ads that stop the scroll and tell your story.", tags: ["Reels", "Video Ads", "Editing"] },
  { number: "05", title: "360° Branding", desc: "End-to-end campaigns covering digital, print, and outdoor advertising.", tags: ["Omnichannel", "Print", "Outdoor"] },
  { number: "06", title: "Automation", desc: "Smart automation that nurtures leads and keeps your sales pipeline flowing.", tags: ["CRM", "WhatsApp", "Funnels"] },
];

const WORK_CARDS = [
  {
    title: "Cinematic Campaigns",
    client: "Rashail",
    image: "/layers/Rashail 3 layer.png",
    color: "#EAEAEA"
  },
  {
    title: "Brand Storytelling",
    client: "Ganesh",
    image: "/layers/Ganesh 3 Layers.png",
    color: "#F0F0F0"
  },
  {
    title: "Visual Identity",
    client: "Rashail Mother's Day",
    image: "/layers/Rashail Mother's Day .png",
    color: "#F5F5F5"
  },
  {
    title: "Editorial Design",
    client: "Vigyapan 360",
    image: "/layers/3 Layers (3).png",
    color: "#FFFFFF"
  }
];

const REELS_VIDEOS = [
  "/reels/Video-158.mp4",
  "/reels/Video-314.mp4",
  "/reels/Video-560.mp4",
  "/reels/Video-669.mp4"
];

// ─── EASING CURVES ─────────────────────────────────────────────────────────
const easePower4 = [0.22, 1, 0.36, 1];
const easeSmooth = [0.76, 0, 0.24, 1];

// ─── COMPONENTS ────────────────────────────────────────────────────────────

function MagneticButton({ children }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [menuOpen]);

  return (
    <>
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: easePower4 }}
        className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-6 px-4 pointer-events-none"
      >
        <nav 
          className={`pointer-events-auto flex items-center justify-between transition-all duration-700 ease-[0.22,1,0.36,1] ${
            scrolled 
              ? "w-full max-w-6xl bg-white/95 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-full py-4 px-6 md:px-10 border border-white" 
              : "w-full max-w-7xl bg-transparent border border-transparent rounded-none py-4 px-4 lg:px-6"
          }`}
        >
          <div className="w-[120px] md:w-[150px] shrink-0">
            <motion.a href="#" whileTap={{ scale: 0.95 }} className="block w-max" onClick={() => setMenuOpen(false)}>
              <img 
                src="/logo/Vigyapan long logo.png" 
                alt="Vigyapan 360" 
                className={`h-8 md:h-10 object-contain transition-all duration-500 ease-[0.22,1,0.36,1] origin-left ${!scrolled && 'brightness-0 invert'} ${scrolled && 'scale-[0.85]'}`} 
              />
            </motion.a>
          </div>

          <div className="hidden md:flex items-center justify-center flex-1 gap-8 lg:gap-12">
            {NAV_LINKS.map((link) => (
              <motion.a 
                key={link.label} 
                href={link.href} 
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  const target = document.querySelector(link.href);
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`text-[12px] lg:text-[13px] uppercase tracking-[0.15em] font-bold font-satoshi transition-all relative group overflow-hidden ${
                  scrolled ? 'text-[#111]/50 hover:text-[#111]' : 'text-white/60 hover:text-white'
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                <span className={`absolute -bottom-1 left-0 w-full h-[1.5px] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[0.22,1,0.36,1] ${scrolled ? 'bg-[#111]' : 'bg-white'}`} />
              </motion.a>
            ))}
          </div>

          <div className="flex items-center justify-end gap-4 shrink-0 w-[120px] md:w-[150px]">
            <div className="hidden sm:block">
              <MagneticButton>
                <motion.a 
                  href={BRAND.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.9 }}
                  className={`relative px-5 lg:px-6 py-[10px] rounded-full overflow-hidden group text-[11px] lg:text-xs uppercase tracking-[0.15em] font-bold transition-colors duration-500 block ${
                    scrolled 
                      ? 'bg-[#111] text-white hover:bg-black' 
                      : 'bg-white text-[#111] hover:bg-white/90'
                  }`}
                >
                  Let's Talk
                </motion.a>
              </MagneticButton>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 z-50 relative p-2 cursor-pointer">
              <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }} className={`w-5 h-[1.5px] block transition-transform ${scrolled ? 'bg-[#111]' : 'bg-white'}`} />
              <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} className={`w-5 h-[1.5px] block ${scrolled ? 'bg-[#111]' : 'bg-white'}`} />
              <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }} className={`w-5 h-[1.5px] block transition-transform ${scrolled ? 'bg-[#111]' : 'bg-white'}`} />
            </button>
          </div>
        </nav>
      </motion.div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(10px)', transition: { delay: 0.2 } }}
            transition={{ duration: 0.5, ease: easePower4 }}
            className="fixed inset-0 z-[90] bg-[#111] px-8 pt-32 pb-12 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-6 mt-10">
              {NAV_LINKS.map((link, i) => (
                <div key={link.label} className="overflow-hidden">
                  <motion.a 
                    href={link.href} 
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ delay: i * 0.1, duration: 0.6, ease: easePower4 }}
                    onClick={() => setMenuOpen(false)} 
                    className="text-5xl font-clash font-medium text-white tracking-tight block w-max"
                  >
                    {link.label}
                  </motion.a>
                </div>
              ))}
            </div>
            
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ delay: 0.3, duration: 0.6 }}
            >
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/40 block mb-4">Say Hello</span>
              <a href={BRAND.whatsapp} className="text-xl text-white font-satoshi underline decoration-white/30 underline-offset-8 hover:decoration-white transition-colors">
                {BRAND.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 200]);
  const videoScaleScroll = useTransform(scrollY, [0, 1000], [1, 1.05]);

  return (
    <section className="relative h-[100svh] bg-[#111] flex items-center justify-center overflow-hidden">
      <motion.div style={{ y, scale: videoScaleScroll }} className="absolute inset-0 z-0 will-change-transform">
        <motion.video
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          autoPlay
          muted
          loop
          playsInline
          src={VIDEO_URL}
          className="w-full h-full object-cover"
        />
        {/* Subtle dark gradient at bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full h-full flex flex-col justify-end items-end text-right pb-20 lg:pb-32">
        <div className="w-full md:w-1/2 lg:w-5/12 flex flex-col items-end justify-center space-y-1 lg:space-y-2">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              className="text-[clamp(32px,4vw,64px)] leading-[1.05] font-bold text-white tracking-tight"
              style={{ fontFamily: "'Clash Display', sans-serif" }}
            >
              We Build Brands
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.65 }}
              className="text-[clamp(32px,4vw,64px)] leading-[1.05] font-bold text-white tracking-tight"
              style={{ fontFamily: "'Clash Display', sans-serif" }}
            >
              People Can't Ignore.
            </motion.h1>
          </div>
        </div>

        <div className="w-full md:w-1/2 lg:w-5/12 flex flex-col items-end">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1 }}
            className="mt-6 text-base md:text-lg text-white/80 font-satoshi font-medium leading-relaxed"
          >
            Vigyapan 360 creates cinematic content, performance-driven campaigns, and modern storytelling systems that help brands dominate attention.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-end gap-4"
          >
            <MagneticButton>
              <a href="#work" className="px-8 py-3.5 bg-white text-[#111111] rounded-full font-satoshi font-semibold text-sm hover:scale-105 transition-transform duration-300 shadow-xl shadow-black/10 inline-block">
                View Work
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-satoshi font-semibold text-sm hover:bg-white hover:text-[#111111] hover:scale-105 transition-all duration-300 inline-block">
                Book A Call
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-6 lg:left-12 flex flex-col items-center gap-2 z-10 pointer-events-none"
      >
        <div className="w-[1px] h-16 bg-white/20 overflow-hidden relative">
          <motion.div
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}

const CLIENT_LOGOS = [
  "/clients/275513307_473247131146762_857210064813160200_n.jpg",
  "/clients/403677490_209520462180098_4546190716024518132_n.jpg",
  "/clients/441478812_1250402719679474_5731752320277928912_n.jpg",
  "/clients/450445254_1024281602062780_7582926382904977770_n.jpg",
  "/clients/458196878_1932491687255814_4095860690270567761_n.jpg",
  "/clients/472524525_515244724232344_2062364581288410909_n.jpg",
  "/clients/654523171_17953312191111435_3476450882538786914_n.jpg",
  "/clients/jhansiempire.png"
];

function Clients() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-24 bg-white overflow-hidden border-b border-[#111]/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: easePower4 }}
        >
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#111111]/40 font-satoshi">Trusted By</span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative w-full flex overflow-hidden mask-image-fade"
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="flex gap-12 lg:gap-16 items-center pl-12 w-max"
        >
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-56 md:w-64 h-28 md:h-32 bg-white rounded-2xl flex items-center justify-center p-6 border border-[#111]/5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_0_40px_rgba(0,0,0,0.06)] hover:-translate-y-2 hover:scale-105 transition-all duration-700 ease-[0.22,1,0.36,1] group"
            >
              <img
                src={logo}
                alt="Client Logo"
                className="max-w-full max-h-full object-contain transition-transform duration-700 ease-[0.22,1,0.36,1] group-hover:scale-110"
              />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}



function Portfolio() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <section ref={container} id="work" className="relative bg-[#111111] py-[10vh]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 relative z-10">
        <div className="mb-6 flex items-center gap-4">
          <span className="w-12 h-px bg-white/30" />
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-white/60 font-satoshi">Our Portfolio</span>
        </div>
        <h2 className="text-white text-5xl md:text-7xl font-bold tracking-tight font-clash">
          Selected Work
        </h2>
      </div>
      <div className="mt-[5vh]">
        {WORK_CARDS.map((card, i) => {
          const targetScale = 1 - ((WORK_CARDS.length - i) * 0.05);
          return <StackedCard key={i} i={i} {...card} progress={scrollYProgress} range={[i * .25, 1]} targetScale={targetScale} />
        })}
      </div>
    </section>
  )
}

function StackedCard({ i, title, client, image, color, progress, range }) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  const rawImageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const imageScale = useSpring(rawImageScale, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // When card is pinned and next card scrolls over, create a depth effect
  const rawDepthScale = useTransform(progress, range, [1, 0.9]);
  const depthScale = useSpring(rawDepthScale, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  const rawOpacity = useTransform(progress, range, [0, 0.6]);
  const overlayOpacity = useSpring(rawOpacity, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div ref={container} className="h-screen w-full flex items-center justify-center sticky top-0 overflow-hidden py-12">
      <motion.div
        style={{ backgroundColor: color }}
        className="w-[92vw] max-w-[1400px] h-[85vh] rounded-[2.5rem] shadow-[0_-20px_60px_rgba(0,0,0,0.5)] z-10 relative overflow-hidden"
      >
        <div className="w-full relative h-full overflow-hidden bg-[#111]">
          {/* Inner parallax depth wrapper */}
          <motion.div className="w-full h-full origin-top" style={{ scale: depthScale }}>
            <motion.div className="w-full h-full" style={{ scale: imageScale }}>
              <img 
                src={image} 
                alt={title} 
                className="object-cover w-full h-full object-center" 
              />
            </motion.div>
          </motion.div>
          {/* Darkening overlay when covered */}
          <motion.div 
            style={{ opacity: overlayOpacity }} 
            className="absolute inset-0 bg-black pointer-events-none" 
          />
        </div>
      </motion.div>
    </div>
  )
}

function Reels() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const transforms = [
    { rotate: -3, y: 20 },
    { rotate: 2, y: -20 },
    { rotate: -2, y: 10 },
    { rotate: 4, y: -10 }
  ];

  return (
    <section id="social" ref={ref} className="py-32 bg-white text-[#111] relative border-t border-[#111]/5 overflow-hidden">
      {/* Decorative background text marquee */}
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 opacity-[0.03] pointer-events-none overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="text-[15vw] font-clash font-bold uppercase text-[#111]"
        >
          VIRAL VIRAL VIRAL VIRAL VIRAL VIRAL VIRAL VIRAL
        </motion.div>
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[#111]/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="w-12 h-px bg-[#ff3b30]" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#ff3b30] font-satoshi">Vibe Check</span>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 1, ease: easeSmooth }}
                className="text-5xl md:text-7xl font-bold leading-[1.1] font-clash tracking-tight text-[#111] uppercase"
              >
                Not Just Ads. <br/> <span className="italic font-light">Culture.</span>
              </motion.h2>
            </div>
            <div className="overflow-hidden mt-6">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.2, ease: easeSmooth }}
                className="text-lg md:text-xl text-[#111]/60 font-satoshi max-w-xl leading-relaxed"
              >
                No corporate fluff. Just raw, thumb-stopping, high-converting content built for the FYP. We play the algorithm like a game.
              </motion.p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: easeSmooth }}
          >
            <MagneticButton>
              <a href="#contact" className="hidden md:flex items-center gap-3 px-8 py-4 rounded-full bg-[#ff3b30] text-white hover:bg-[#111] transition-all duration-300 font-satoshi font-bold text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(255,59,48,0.3)]">
                Go Viral →
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap sm:flex-nowrap justify-center items-center sm:items-stretch gap-8 sm:gap-4 md:gap-6 mt-10 pb-10">
          {REELS_VIDEOS.map((video, i) => {
            const transform = transforms[i % transforms.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 100 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: i * 0.15, ease: easeSmooth }}
                className={`relative w-[80%] sm:w-1/4 aspect-[9/16] transition-all duration-500 ease-[0.22,1,0.36,1] cursor-pointer`}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ 
                  transform: hoveredIndex === i 
                    ? 'scale(1.05) translateY(0) rotate(0deg)' 
                    : `scale(1) translateY(${transform.y}px) rotate(${transform.rotate}deg)`,
                  zIndex: hoveredIndex === i ? 50 : 10
                }}
              >
                <div className="w-full h-full bg-[#111] rounded-[2rem] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.15)] relative border-2 border-[#111]/5 group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none opacity-80" />
                  
                  {/* Subtle glare effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 z-20 pointer-events-none mix-blend-overlay" />
                  
                  <video 
                    src={video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* Gen Z style overlay tags */}
                  <div className="absolute top-4 left-4 z-30">
                    <div className="px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff3b30] animate-pulse" />
                      FYP
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 z-30 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[12px] font-bold tracking-widest uppercase text-white font-clash block mb-1">
                      @vigyapan360
                    </span>
                    <span className="text-sm text-white/80 font-satoshi leading-tight line-clamp-2">
                      Stopping the scroll. 🔥 #agency #viral
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
        
        {/* Mobile CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: easeSmooth }}
          className="mt-12 flex justify-center md:hidden"
        >
          <a href="#contact" className="flex items-center gap-3 px-8 py-4 rounded-full bg-[#ff3b30] text-white transition-all duration-300 font-satoshi font-bold text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(255,59,48,0.3)]">
            Go Viral →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

const NEW_SERVICES_DATA = [
  {
    num: "01",
    title: "Strategy Before Virality.",
    short: "Data-driven growth systems designed to turn visibility into measurable business results.",
    tags: ["Audience Research", "Campaign Planning", "Growth Roadmaps", "ROI-Focused"],
    visualType: "strategy"
  },
  {
    num: "02",
    title: "Ads That Print Attention.",
    short: "High-converting Meta campaigns engineered to generate quality leads and measurable ROAS.",
    tags: ["Audience Targeting", "Lead Generation", "Ad Creatives", "Performance Optimization"],
    visualType: "meta"
  },
  {
    num: "03",
    title: "Brands People Remember.",
    short: "Luxury branding systems and visuals designed to create unforgettable market presence.",
    tags: ["Branding Systems", "Outdoor Advertising", "Social Creatives", "Visual Identity"],
    visualType: "branding"
  },
  {
    num: "04",
    title: "Built For The FYP.",
    short: "Thumb-stopping reels and cinematic short-form content engineered for reach, engagement, and conversions.",
    tags: ["Reels", "Video Ads", "Property Showcases", "Trending Concepts"],
    visualType: "reels"
  },
  {
    num: "05",
    title: "Consistency Creates Attention.",
    short: "Complete done-for-you social media systems that keep brands active, engaging, and growing.",
    tags: ["Content Calendars", "Posting Systems", "Platform Management", "Audience Engagement"],
    visualType: "social"
  },
  {
    num: "06",
    title: "Automation Behind The Scenes.",
    short: "Smart automation systems that streamline lead management, follow-ups, and client workflows.",
    tags: ["CRM Workflows", "WhatsApp Automation", "Lead Funnels", "Business Automation"],
    visualType: "automation"
  }
];

// Service Icons Removed. Handled via inline CSS/Framer Motion visualizers.

function Services() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]);
  
  // Cinematic Intro Fades
  const introOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const introScale = useTransform(scrollYProgress, [0, 0.05], [1, 1.1]);
  const introY = useTransform(scrollYProgress, [0, 0.1], ["0vh", "-150vh"]);
  
  // Background Ambient FX
  const bgBlur = useTransform(scrollYProgress, [0, 0.1], ["blur(0px)", "blur(30px)"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <section id="services" ref={containerRef} className="h-[700vh] bg-[#050505] relative font-satoshi">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        
        {/* Cinematic Background Texture */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />
        </div>

        <motion.div style={{ backdropFilter: bgBlur, opacity: bgOpacity }} className="absolute inset-0 bg-[#050505]/70 pointer-events-none z-0" />
        
        {/* Fullscreen Sticky Intro Hero */}
        <motion.div style={{ opacity: introOpacity, scale: introScale, y: introY }} className="absolute inset-0 flex flex-col justify-center px-6 lg:px-24 pointer-events-none z-10">
           <div className="max-w-6xl">
             <div className="flex items-center gap-4 mb-8">
                <span className="w-16 h-[2px] bg-[#ff3b30]" />
                <span className="text-sm md:text-base font-bold tracking-[0.4em] uppercase text-[#ff3b30]">How We Make Brands Impossible To Ignore</span>
             </div>
             <h2 className="text-[12vw] md:text-[8vw] font-clash font-bold text-white uppercase leading-[0.9] tracking-tight">We Don’t Run Ads.</h2>
             <h2 className="text-[12vw] md:text-[8vw] font-clash font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#ff3b30] to-orange-500 uppercase leading-[0.9] tracking-tight italic">We Engineer Attention.</h2>
             <p className="mt-10 text-xl md:text-4xl text-white/70 font-light max-w-4xl leading-relaxed">From viral reels to full-scale branding systems, we create campaigns built to dominate attention and drive absolute growth.</p>
           </div>
        </motion.div>

        {/* Horizontal Interactive Showcase */}
        <motion.div style={{ x }} className="flex h-full items-center pl-[100vw] gap-12 md:gap-24 pr-32 relative z-20">
          
          {NEW_SERVICES_DATA.map((service, i) => (
             <div key={i} className="w-[85vw] md:w-[50vw] h-[70vh] md:h-[65vh] shrink-0 bg-[#0f0f0f] rounded-[2rem] md:rounded-[3rem] border border-white/5 shadow-[0_30px_100px_rgba(0,0,0,0.8)] flex flex-col justify-between relative overflow-hidden group hover:border-white/20 hover:shadow-[0_0_120px_rgba(255,255,255,0.05)] transition-all duration-700">
               
               {/* --- ABSTRACT CINEMATIC VISUALIZERS --- */}
               <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                  
                  {service.visualType === 'strategy' && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-80 transition-opacity duration-1000">
                      {/* Audience Heatmap / Dashboard Mockup */}
                      <motion.div animate={{ y: [20, -20, 20] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }} className="absolute w-[80%] h-[60%] border border-white/10 rounded-2xl bg-white/[0.02] backdrop-blur-sm p-6 shadow-2xl flex flex-col gap-4">
                         <div className="w-full flex justify-between items-center border-b border-white/10 pb-4">
                            <div className="w-1/3 h-4 bg-white/20 rounded-full" />
                            <div className="w-12 h-4 bg-[#ff3b30]/50 rounded-full" />
                         </div>
                         <div className="flex-1 flex items-end gap-2">
                           {[30, 50, 40, 80, 60, 100, 70, 90].map((h, j) => (
                             <motion.div key={j} className="flex-1 bg-gradient-to-t from-[#ff3b30]/40 to-[#ff3b30] rounded-t-sm" initial={{ height: "0%" }} whileInView={{ height: `${h}%` }} transition={{ duration: 1, delay: j*0.1 }} />
                           ))}
                         </div>
                      </motion.div>
                      <div className="absolute w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#ff3b30]/10 via-transparent to-transparent blur-3xl mix-blend-screen" />
                    </div>
                  )}

                  {service.visualType === 'meta' && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-80 transition-opacity duration-1000 perspective-1000">
                       {/* Floating Ad Cards */}
                       <motion.div animate={{ y: [-15, 15, -15], rotateY: [10, -10, 10] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} className="absolute right-[10%] top-[20%] w-[40%] aspect-square bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md shadow-2xl p-4 flex flex-col gap-3">
                         <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-white/20" /><div className="w-1/2 h-3 bg-white/20 rounded-full" /></div>
                         <div className="flex-1 bg-gradient-to-br from-[#ff3b30]/40 to-orange-500/20 rounded-xl" />
                         <div className="w-full h-8 bg-blue-500/40 rounded-lg mt-auto" />
                       </motion.div>
                       <motion.div animate={{ y: [15, -15, 15], rotateY: [-15, 15, -15] }} transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }} className="absolute left-[10%] bottom-[20%] w-[45%] aspect-[4/3] bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md shadow-2xl p-4 flex flex-col gap-3">
                         <div className="w-full h-4 bg-green-500/40 rounded-full w-3/4 mb-2" />
                         <div className="w-full h-full bg-white/10 rounded-xl" />
                       </motion.div>
                    </div>
                  )}

                  {service.visualType === 'branding' && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-80 transition-opacity duration-1000">
                      {/* Typography & Design System Reveal */}
                      <motion.div animate={{ scale: [0.95, 1.05, 0.95] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }} className="absolute w-[120%] h-[120%] flex flex-wrap gap-4 p-10 opacity-20 transform -rotate-12">
                         {Array.from({ length: 20 }).map((_, j) => (
                           <div key={j} className="text-6xl font-clash font-bold text-white whitespace-nowrap">BRAND IDENTITY</div>
                         ))}
                      </motion.div>
                      <motion.div animate={{ y: [10, -10, 10] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="w-[50%] h-[60%] border border-white/20 bg-white/5 backdrop-blur-lg shadow-[0_0_50px_rgba(255,255,255,0.1)] rounded-sm flex items-center justify-center">
                         <div className="w-16 h-16 border-4 border-white rounded-full flex items-center justify-center"><div className="w-8 h-8 bg-[#ff3b30] rounded-full" /></div>
                      </motion.div>
                    </div>
                  )}

                  {service.visualType === 'reels' && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-80 transition-opacity duration-1000 gap-6">
                       {/* Vertical Reel Mockups */}
                       <motion.div animate={{ y: [0, -50, 0] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }} className="w-[25%] aspect-[9/16] bg-black border border-white/20 rounded-3xl overflow-hidden relative shadow-2xl">
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                          <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2 z-20"><div className="w-3/4 h-3 bg-white/80 rounded-full" /><div className="w-1/2 h-2 bg-white/50 rounded-full" /></div>
                          <div className="absolute right-4 bottom-16 flex flex-col gap-4 z-20"><div className="w-8 h-8 rounded-full bg-white/20" /><div className="w-8 h-8 rounded-full bg-white/20" /></div>
                          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute inset-0 bg-[#ff3b30]/20" />
                       </motion.div>
                       <motion.div animate={{ y: [-50, 0, -50] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }} className="w-[25%] aspect-[9/16] bg-black border border-white/20 rounded-3xl overflow-hidden relative shadow-2xl">
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                          <div className="absolute inset-0 flex items-center justify-center z-20"><div className="w-12 h-12 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center"><div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1" /></div></div>
                       </motion.div>
                    </div>
                  )}

                  {service.visualType === 'social' && (
                     <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-80 transition-opacity duration-1000">
                       {/* Social Feed Grid */}
                       <motion.div animate={{ y: ["0%", "-50%"] }} transition={{ repeat: Infinity, duration: 15, ease: "linear" }} className="w-[60%] grid grid-cols-3 gap-4 transform rotate-12 scale-150">
                         {Array.from({ length: 18 }).map((_, j) => (
                           <div key={j} className="aspect-square bg-white/5 rounded-2xl border border-white/10" />
                         ))}
                       </motion.div>
                     </div>
                  )}

                  {service.visualType === 'automation' && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-80 transition-opacity duration-1000">
                      {/* CRM Pipeline / Connection Nodes */}
                      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <motion.path d="M 100 400 Q 300 100 500 400 T 900 400" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                        <motion.circle cx="100" cy="400" r="8" fill="#ff3b30" animate={{ cx: [100, 500, 900], cy: [400, 400, 400] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} />
                      </svg>
                      <div className="absolute w-[60%] h-[40%] bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-6 flex flex-col gap-6">
                         <div className="w-1/3 h-4 bg-white/30 rounded-full" />
                         <div className="flex-1 flex gap-4">
                           <div className="flex-1 bg-white/10 rounded-lg" />
                           <div className="flex-1 bg-white/10 rounded-lg flex items-center justify-center">
                             <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} className="w-10 h-10 border-4 border-dashed border-[#ff3b30] rounded-full" />
                           </div>
                           <div className="flex-1 bg-white/10 rounded-lg" />
                         </div>
                      </div>
                    </div>
                  )}
               </div>

               {/* --- TEXT CONTENT --- */}
               <div className="relative z-20 p-8 md:p-14 h-full flex flex-col">
                 <div className="flex items-center justify-between mb-auto">
                   <div className="flex items-center gap-3">
                     <span className="text-xs md:text-sm font-bold tracking-[0.3em] text-[#ff3b30] bg-[#ff3b30]/10 px-4 py-1.5 rounded-full border border-[#ff3b30]/20">0{i + 1}</span>
                   </div>
                 </div>
                 
                 <div className="mt-auto transform transition-transform duration-500 group-hover:-translate-y-4">
                   <h3 className="text-4xl md:text-[4rem] font-clash font-bold text-white mb-6 leading-[1.1] max-w-2xl">{service.title}</h3>
                   <p className="text-lg md:text-2xl text-white/60 font-light max-w-2xl leading-relaxed">{service.short}</p>
                   
                   <div className="flex flex-wrap gap-3 mt-10">
                     {service.tags.map((tag, j) => (
                       <span key={j} className="px-5 py-2.5 rounded-full border border-white/10 bg-black/60 backdrop-blur-xl text-xs font-bold uppercase tracking-widest text-white/80 shadow-xl">{tag}</span>
                     ))}
                   </div>
                 </div>
               </div>
             </div>
          ))}

          {/* Service 7: THE 360 BRANDING FINALE */}
          <div className="w-[95vw] md:w-[85vw] h-[75vh] md:h-[70vh] shrink-0 bg-[#050505] rounded-[2rem] md:rounded-[4rem] text-white flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_150px_rgba(255,59,48,0.3)] border border-white/10 group">
             
             {/* Massive Layered Campaign Montage Abstract */}
             <div className="absolute inset-0 z-0">
                <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }} className="w-full h-full">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30 mix-blend-overlay" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
                  <div className="absolute inset-0 bg-[#ff3b30]/10 mix-blend-color-burn" />
                </motion.div>
                
                {/* Floating Media Walls */}
                <motion.div animate={{ y: [-20, 20, -20] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }} className="absolute left-[10%] top-[20%] w-[20%] aspect-video bg-white/5 border border-white/20 backdrop-blur-md rounded-2xl shadow-2xl transform -rotate-6" />
                <motion.div animate={{ y: [20, -20, 20] }} transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }} className="absolute right-[10%] bottom-[30%] w-[15%] aspect-[9/16] bg-white/5 border border-white/20 backdrop-blur-md rounded-2xl shadow-2xl transform rotate-12" />
             </div>
             
             <div className="relative z-10 text-center px-6 max-w-6xl w-full flex flex-col items-center">
               <motion.div 
                 initial={{ opacity: 0, y: 50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ duration: 1, ease: easeSmooth }}
                 viewport={{ once: false, margin: "-20%" }}
               >
                 <div className="text-xs md:text-sm font-bold tracking-[0.5em] uppercase text-[#ff3b30] mb-8 border border-[#ff3b30]/30 bg-[#ff3b30]/10 px-6 py-2 rounded-full inline-block backdrop-blur-md shadow-[0_0_30px_rgba(255,59,48,0.5)]">The Ultimate Ecosystem</div>
                 <h2 className="text-[8vw] md:text-[6vw] font-clash font-bold uppercase leading-[0.9] tracking-tight">A Full Attention <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40 italic">Ecosystem.</span></h2>
                 <p className="mt-10 text-xl md:text-3xl font-satoshi font-light text-white/80 max-w-4xl mx-auto leading-relaxed">A complete branding ecosystem covering digital, social, print, outdoor, content, advertising, and automation. We don’t just run campaigns—we dominate markets.</p>
                 
                 <div className="mt-16 flex flex-wrap justify-center gap-4">
                   {["Digital", "Social", "Print", "Outdoor", "Content", "Advertising", "Automation"].map((tag, j) => (
                     <span key={j} className="px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-lg text-xs md:text-sm font-bold uppercase tracking-[0.2em]">{tag}</span>
                   ))}
                 </div>
               </motion.div>
             </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}

function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const steps = ["Discovery", "Strategy", "Execution", "Scale"];

  return (
    <section id="process" ref={ref} className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-4xl font-bold text-[#111] mb-20 font-clash">The Blueprint</h2>
        <div className="grid md:grid-cols-4 gap-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease: easePower4 }}
              className="text-center relative"
            >
              <div className="text-6xl font-clash font-bold text-[#111]/5 mb-6">{`0${i + 1}`}</div>
              <h3 className="text-xl font-bold text-[#111] mb-2 font-clash">{step}</h3>
              <p className="text-[#111]/50 font-satoshi text-sm">A meticulous approach to ensuring extraordinary results.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-32 bg-[#eceae6]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: easePower4 }}
        >
          <div className="flex justify-center gap-1 mb-8">
            {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-[#111]">★</span>)}
          </div>
          <h3 className="text-2xl md:text-4xl font-satoshi text-[#111] leading-relaxed mb-10 italic">
            "Vigyapan360 redefined our digital presence. The aesthetic feels incredibly expensive, yet the results and conversions were immediate. Truly a premier agency."
          </h3>
          <div className="font-clash font-bold text-[#111] uppercase tracking-widest text-sm">
            Ashokinfra Property
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="contact" ref={ref} className="py-32 lg:py-48 bg-white border-b border-[#111]/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, ease: easePower4 }}
        >
          <h2 className="text-5xl md:text-8xl font-bold text-[#111] font-clash leading-none mb-8">
            Start Your<br />Legacy.
          </h2>
          <p className="text-xl text-[#111]/50 font-satoshi mb-12 max-w-xl mx-auto">
            Experience the intersection of luxury design and aggressive marketing.
          </p>
          <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-10 py-5 bg-[#111] text-white rounded-full font-satoshi font-medium hover:scale-105 transition-transform duration-300">
            Discuss Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="lg:col-span-2">
          <span className="font-clash font-bold text-2xl text-[#111]">Vigyapan360</span>
          <p className="mt-6 text-[#111]/50 text-sm max-w-sm font-satoshi">
            Marketing without borders. We design and market for brands that demand excellence.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#111] mb-6">Contact</h4>
          <ul className="space-y-3 text-[#111]/60 font-satoshi text-sm">
            <li><a href={`mailto:${BRAND.email}`} className="hover:text-[#111] transition-colors">{BRAND.email}</a></li>
            <li><a href={`tel:${BRAND.phone}`} className="hover:text-[#111] transition-colors">{BRAND.phone}</a></li>
            <li>{BRAND.location}</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#111] mb-6">Social</h4>
          <ul className="space-y-3 text-[#111]/60 font-satoshi text-sm">
            <li><a href="#" className="hover:text-[#111] transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-[#111] transition-colors">LinkedIn</a></li>
            <li><a href="#" className="hover:text-[#111] transition-colors">Twitter</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 border-t border-[#111]/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#111]/40 font-satoshi uppercase tracking-widest">
        <p>© {new Date().getFullYear()} Vigyapan360.</p>
        <p>Premium Creative Agency.</p>
      </div>
    </footer>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────

export default function Vigyapan360() {
  useEffect(() => {
    // Lenis Smooth Scroll implementation
    let lenis;
    if (typeof window !== "undefined") {
      import("@studio-freight/lenis").then((Lenis) => {
        lenis = new Lenis.default({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          direction: "vertical",
          gestureDirection: "vertical",
          smooth: true,
          smoothTouch: false,
        });

        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      });
    }
    return () => {
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <div className="font-sans antialiased bg-white selection:bg-[#111] selection:text-white">
      <style>{`
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700&display=swap');
        .font-clash { font-family: 'Clash Display', sans-serif; }
        .font-satoshi { font-family: 'Satoshi', sans-serif; }
      `}</style>

      <Navbar />
      <Hero />
      <Clients />
      <Portfolio />
      <Reels />
      <Services />
      <Process />
      <Testimonials />
      <CTABanner />
      <Footer />
    </div>
  );
}
