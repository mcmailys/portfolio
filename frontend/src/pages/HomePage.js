import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";
import {
  Palette, Share2, Printer, TrendingUp, Instagram, Target,
  Menu, X, Star, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Ghost
} from "lucide-react";
import { services, portfolioItems, clientLogos, testimonials } from "../mock";
import { FlyersWheel } from "../components/FlyersWheel";
import { SnapPhone } from "../components/SnapPhone";

const snapPhone = "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/ytni8nmk_image.png";
const snapFilters = [
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/hfk18eo2_Filtre%20JUMS%20MECA.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/3lbmot48_Filtre%20BSK%20SHOP.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/zkn7yvyn_filtre%20isbm.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/6vyrszc2_DOUBZ%20DEPANNAGE%203.png"
];

const snapBackgrounds = [
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/a5jpic6b_jums%20fond.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/ahyxx2er_bsk%20shop.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/2tm4ms6d_isbm%20fond.png",
  "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/t2w4vhre_doubz%20bg.png"
];

const SnapGhost = () => (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M16 3c-5 0-8 3.6-8 8.2v8.3c0 1-.6 1.4-1.6 1.6-1 .2-2 .4-2 1.2 0 .7.9 1 2 1.4 1.4.5 2 .9 2 1.7 0 .9 1 1.3 2.2 1.3.8 0 1.4-.3 2.3-.3 1 0 2 1 3.1 1s2.1-1 3.1-1c.9 0 1.5.3 2.3.3 1.2 0 2.2-.4 2.2-1.3 0-.8.6-1.2 2-1.7 1.1-.4 2-.7 2-1.4 0-.8-1-1-2-1.2-1-.2-1.6-.6-1.6-1.6v-8.3C24 6.6 21 3 16 3z" />
  </svg>
);

const flyers = [
  { video: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/8cncu6jw_Velvet%20mtrs%20fond.mp4", title: "Velvet MTRS" },
  { video: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/h5nocdla_Velvet%20mtrs%20fond_4.mp4", title: "Jums'Meca" },
  { image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/wo488xzs_ARS59-2.png", title: "ARS59" },
  { image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/aeuhml79_speed%20depannage4.png", title: "Speed Cars" },
  { image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/4i86sict_vente%20au%20kilo%202.png", title: "Big Lot 62" }
];

const iconMap = {
  Palette, Share2, Printer, TrendingUp, Instagram, Target
};

// Scroll animation presets (épuré)
const EASE = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } }
};

const viewport = { once: true, margin: "-80px" };

const SectionHeader = ({ index, overline, title, subtitle, align = "left" }) => (
  <motion.div
    variants={stagger}
    initial="hidden"
    whileInView="visible"
    viewport={viewport}
    className={`section-header ${align === "center" ? "text-center mx-auto" : ""}`}
  >
    <motion.div variants={fadeUp} className={`flex items-center gap-3 mb-5 ${align === "center" ? "justify-center" : ""}`}>
      <span className="section-index">{index}</span>
      <span className="section-overline">{overline}</span>
    </motion.div>
    <motion.h2 variants={fadeUp} className="section-title">{title}</motion.h2>
    {subtitle && (
      <motion.p variants={fadeUp} className="section-sub">{subtitle}</motion.p>
    )}
  </motion.div>
);

const HomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);
  const [snapIdx, setSnapIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSnapIdx((i) => (i + 1) % snapFilters.length), 3200);
    return () => clearInterval(t);
  }, []);

  const heroRef = useRef(null);
  const videoRef = useRef(null);

  // Page-wide scroll progress (top neon bar)
  const { scrollYProgress: pageProgress } = useScroll();

  // Hero scroll track -> scrub video frame-by-frame on scroll
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"]
  });
  // Smooth the progress so the video plays continuously instead of snapping per scroll event
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.25,
    restDelta: 0.0005
  });
  const heroTextY = useTransform(scrollYProgress, [0, 0.35], [0, -80]);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  // Timeline (services) — neon line fills as the section scrolls into view
  const servicesRef = useRef(null);
  const { scrollYProgress: svcProgress } = useScroll({
    target: servicesRef,
    offset: ["start 75%", "end 65%"]
  });
  const lineScale = useSpring(svcProgress, { stiffness: 80, damping: 26, mass: 0.3 });

  useMotionValueEvent(smoothProgress, "change", (v) => {
    const vid = videoRef.current;
    if (vid && videoDuration) {
      const t = Math.min(videoDuration - 0.03, Math.max(0, v * videoDuration));
      if (!Number.isNaN(t)) vid.currentTime = t;
    }
  });

  // Slides data
  const pubSlides = [
    {
      id: 1,
      title: "Tout ce dont vous avez besoin",
      text: "Vos supports imprimés sont le prolongement tangible de votre image de marque.\n\nSignalétique, flyers, cartes, brochures, bâches, stickers, drapeaux, affichages publicitaires, roll-ups, goodies...",
      image: "https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/u0a85nlh_ISBM%20AUTO%20SITE%20MCMAILYS.png",
      alt: "Supports publicitaires ISBM Auto",
      imageSize: "large"
    },
    {
      id: 2,
      title: "Cartes de visite/fidélité",
      text: "Des cartes professionnelles qui marquent les esprits. Design unique et impression de qualité pour véhiculer votre image de marque.\n\nCartes de visite classiques, cartes de fidélité personnalisées, cartes à tampon, formats spéciaux...",
      image: "https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/6wveczx3_carte%20de%20fid%C3%A9lit%C3%A9.png",
      alt: "Cartes de visite et fidélité",
      imageSize: "small"
    },
    {
      id: 3,
      title: "Flyers / Dépliants / Catalogues",
      text: "Communiquez efficacement avec vos clients grâce à des supports papier percutants. Nos flyers, dépliants et catalogues captent l'attention et transmettent votre message.\n\nFlyers promotionnels, dépliants 2 ou 3 volets, brochures, catalogues produits, menus restaurant, fiches techniques...",
      image: "https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/5oiuf7bo_Flyer%20slider.png",
      alt: "Flyers, dépliants et catalogues",
      imageSize: "medium"
    },
    {
      id: 4,
      title: "Panneaux Publicitaires & Adhésifs",
      text: "Renforcez l'image de marque de votre commerce avec des panneaux publicitaires et adhésifs de toute taille. De la vitrine au panneau extérieur, nous créons des supports qui attirent l'œil.\n\nEnseignes lumineuses, panneaux PVC, adhésifs vitrine, stickers muraux, bâches publicitaires, totems, panneaux directionnels...",
      image: "https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/kq84qtqa_slider%207%20option%202.png",
      alt: "Panneaux publicitaires et adhésifs",
      imageSize: "medium"
    },
    {
      id: 5,
      title: "Véhicules & Drapeaux Publicitaires",
      text: "Transformez vos véhicules en supports publicitaires mobiles et installez des drapeaux pour attirer l'attention. Une visibilité maximale partout où vous allez.\n\nAdhésifs véhicule (camions, voitures, utilitaires), covering total ou partiel, magnétiques véhicule, drapeaux publicitaires, oriflammes, beach flags, roll-ups, kakémonos, stop trottoirs...",
      image: "https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/c3qgmb5f_slider%20camion%20drapeaux.png",
      alt: "Adhésifs véhicules et drapeaux publicitaires",
      imageSize: "large"
    },
    {
      id: 6,
      title: "Spécial Restauration",
      text: "Sublimez l'expérience client de votre restaurant avec des supports entièrement personnalisés aux couleurs de votre marque. Du menu à l'emballage, tout pour marquer les esprits.\n\nMenus restaurant, sets de table personnalisés, emballages alimentaires, affichages muraux, stickers décoratifs, chevalets de table...",
      image: "https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/wb8k7me4_slider%208%20restauration.png",
      alt: "Supports personnalisés restauration",
      imageSize: "large"
    },
    {
      id: 7,
      title: "Textile & Goodies Personnalisés",
      text: "Renforcez votre identité visuelle avec des textiles et goodies aux couleurs de votre enseigne. Parfait pour vos équipes, vos événements ou offrir à vos clients.\n\nT-shirts, polos, sweats, casquettes, tabliers, mugs, gourdes, sacs tote bag, clés USB, stylos, carnets, parapluies, porte-clés, badges, bracelets événementiels...",
      image: "https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/yoe8eao7_Goodies%20slider.png",
      alt: "Textile et goodies personnalisés",
      imageSize: "large"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % pubSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + pubSlides.length) % pubSlides.length);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prime the video so iOS/Safari renders frames when we set currentTime (scroll-scrub),
  // then keep it paused. Scroll position drives currentTime on all devices.
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;

    const onMeta = () => setVideoDuration(vid.duration || 0);
    if (vid.readyState >= 1) onMeta();
    else vid.addEventListener("loadedmetadata", onMeta, { once: true });

    const prime = () => {
      const p = vid.play();
      if (p !== undefined) {
        p.then(() => { vid.pause(); vid.currentTime = 0.01; }).catch(() => {});
      } else {
        vid.pause();
      }
    };
    prime();
    // Some mobile browsers require a user gesture to allow frame rendering on seek
    const onFirstTouch = () => { prime(); };
    window.addEventListener("touchstart", onFirstTouch, { once: true, passive: true });
    return () => window.removeEventListener("touchstart", onFirstTouch);
  }, []);

  const categories = ["Tous", ...new Set(portfolioItems.map(item => item.category))];
  const filteredPortfolio = selectedCategory === "Tous"
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  const heroVideo = (
    <video
      ref={videoRef}
      muted
      playsInline
      preload="auto"
      className="hero-video"
      poster={`${process.env.PUBLIC_URL}/hero-poster.jpg`}
      webkit-playsinline="true"
      tabIndex={-1}
      onLoadedMetadata={(e) => { setVideoDuration(e.target.duration || 0); }}
    >
      <source src={`${process.env.PUBLIC_URL}/hero.mp4`} type="video/mp4" />
    </video>
  );

  const heroInner = (
    <div className="max-w-5xl mx-auto text-center px-6">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="section-overline block mb-6"
      >
        Marketing digital · Communication
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        className="hero-title"
      >
        MCMAILYS
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
        className="hero-description"
      >
        Accompagnement stratégique, création de contenu web et print, design graphique, gestion et audit des réseaux sociaux, optimisation de site internet et image de marque.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
        className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
      >
        <button onClick={() => scrollToSection("services")} className="btn-neon" data-testid="hero-portfolio-btn">Voir Mon Travail</button>
        <button onClick={() => scrollToSection("contact")} className="btn-outline" data-testid="hero-contact-btn">Me Contacter</button>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark text-light-text noise-bg">
      {/* Page scroll progress bar */}
      <motion.div className="scroll-progress" style={{ scaleX: pageProgress }} />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "nav-scrolled" : ""}`} data-testid="main-nav">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center transition-opacity duration-300 hover:opacity-80" data-testid="nav-logo">
              <img
                src="https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/8vevp5tb_logo%20secondaire%20mcmailys.png"
                alt="McMailys Logo"
                className="h-9 md:h-11 w-auto object-contain"
              />
            </Link>

            <div className="hidden md:flex items-center gap-10">
              <button onClick={() => scrollToSection("services")} className="nav-link" data-testid="nav-services">Services</button>
              <button onClick={() => scrollToSection("portfolio")} className="nav-link" data-testid="nav-portfolio">Portfolio</button>
              <button onClick={() => scrollToSection("clients")} className="nav-link" data-testid="nav-clients">Clients</button>
              <button onClick={() => scrollToSection("testimonials")} className="nav-link" data-testid="nav-testimonials">Témoignages</button>
              <button onClick={() => scrollToSection("contact")} className="btn-neon" data-testid="nav-contact">Me Contacter</button>
            </div>

            <button
              className="md:hidden text-neon-glow"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden mt-4 pb-4 flex flex-col gap-4 items-start"
            >
              <button onClick={() => scrollToSection("services")} className="nav-link" data-testid="mobile-nav-services">Services</button>
              <button onClick={() => scrollToSection("portfolio")} className="nav-link" data-testid="mobile-nav-portfolio">Portfolio</button>
              <button onClick={() => scrollToSection("clients")} className="nav-link" data-testid="mobile-nav-clients">Clients</button>
              <button onClick={() => scrollToSection("testimonials")} className="nav-link" data-testid="mobile-nav-testimonials">Témoignages</button>
              <button onClick={() => scrollToSection("contact")} className="btn-neon inline-block text-center" data-testid="mobile-nav-contact">Me Contacter</button>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section — video scrubs on scroll (desktop + mobile) */}
      <section ref={heroRef} className="hero-scroll-track" data-testid="hero-section">
        <div className="hero-sticky">
          <motion.div className="hero-video-wrapper" style={{ scale: heroScale }}>
            {heroVideo}
            <div className="hero-video-overlay"></div>
          </motion.div>

          <motion.div
            className="hero-content-overlay"
            style={{ y: heroTextY, opacity: heroTextOpacity }}
          >
            {heroInner}
          </motion.div>

          <motion.div className="scroll-hint" style={{ opacity: heroTextOpacity }} aria-hidden="true">
            <span></span>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-pad bg-darker" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader index="01" overline="Services" title="Ce Que Je Fais" subtitle="Des solutions créatives complètes pour faire rayonner votre marque." />

          <motion.div
            ref={servicesRef}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="timeline mt-16"
          >
            <div className="timeline-track"></div>
            <motion.div className="timeline-progress" style={{ scaleY: lineScale }}></motion.div>
            {services.map((service, i) => {
              const Icon = iconMap[service.icon];
              return (
                <motion.div key={service.id} variants={fadeUp} className="timeline-item" data-testid={`service-card-${service.id}`}>
                  <div className="timeline-dot"><Icon size={20} strokeWidth={1.5} /></div>
                  <div className="timeline-content">
                    <span className="timeline-num">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="timeline-title">{service.title}</h3>
                    <p className="timeline-desc">{service.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Flyers Digitaux — roue / coverflow */}
      <section id="flyers" className="section-pad flyers-section" data-testid="flyers-section">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionHeader index="02" overline="Flyers Digitaux" title="Visuels Impactants" align="center" subtitle="Des créations qui claquent, pensées pour stopper le scroll et marquer les esprits." />
        </div>
        <div className="mt-12 relative z-10">
          <FlyersWheel flyers={flyers} />
        </div>
      </section>

      {/* Filtres Snapchat — engagement */}
      <section id="snap" className="section-pad snap-section" data-testid="snap-section">
        <div className="snap-bg" aria-hidden="true">
          {snapFilters.map((_, i) => (
            <div
              key={i}
              className={`snap-bg-layer ${snapBackgrounds[i] ? "" : "snap-bg-fallback"} ${i === snapIdx ? "active" : ""}`}
              data-testid={`snap-bg-${i}`}
              style={snapBackgrounds[i] ? { backgroundImage: `url("${snapBackgrounds[i]}")` } : undefined}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="snap-header-wrap">
            <span className="snap-ghost snap-ghost-1" data-testid="snap-ghost-1"><SnapGhost /></span>
            <span className="snap-ghost snap-ghost-2" data-testid="snap-ghost-2"><SnapGhost /></span>
            <span className="snap-ghost snap-ghost-3" data-testid="snap-ghost-3"><SnapGhost /></span>
            <span className="snap-ghost snap-ghost-4" data-testid="snap-ghost-4"><SnapGhost /></span>
            <SectionHeader index="03" overline="Réseaux sociaux" title="Filtres Snapchat" align="center" subtitle="Des filtres personnalisés qui créent de l'engagement et propulsent la visibilité de votre marque auprès de votre communauté." />
          </div>
          <div className="mt-12 flex justify-center">
            <SnapPhone phone={snapPhone} filters={snapFilters} backgrounds={snapBackgrounds} activeIndex={snapIdx} />
          </div>
        </div>
      </section>

      {/* Supports Publicitaires Slider */}
      <section className="section-pad bg-darker" data-testid="supports-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader index="04" overline="Print & Signalétique" title="Supports Publicitaires" align="center" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="max-w-7xl mx-auto relative mt-12"
          >
            <div className="pub-supports-slider-wrapper">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="pub-slide-content"
              >
                <div className="pub-slide-text">
                  <h3 className="text-3xl md:text-5xl font-medium mb-6 text-white tracking-tight">
                    {pubSlides[currentSlide].title}
                  </h3>
                  <p className="text-base md:text-lg text-zinc-400 leading-relaxed whitespace-pre-line">
                    {pubSlides[currentSlide].text}
                  </p>
                </div>

                <div className={`pub-slide-image ${
                  pubSlides[currentSlide].imageSize === "small" ? "image-small" :
                  pubSlides[currentSlide].imageSize === "medium" ? "image-medium" : ""
                }`}>
                  <img src={pubSlides[currentSlide].image} alt={pubSlides[currentSlide].alt} className="w-full h-auto" />
                </div>
              </motion.div>

              <div className="flex justify-center gap-2 mt-6">
                {pubSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`slide-indicator ${index === currentSlide ? "active" : ""}`}
                    data-testid={`slide-indicator-${index}`}
                  />
                ))}
              </div>
            </div>

            <button onClick={prevSlide} className="slider-nav slider-nav-prev" data-testid="slider-prev">
              <ChevronLeft size={22} />
            </button>
            <button onClick={nextSlide} className="slider-nav slider-nav-next" data-testid="slider-next">
              <ChevronRight size={22} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="section-pad" data-testid="portfolio-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader index="05" overline="Réalisations" title="Mon Travail" subtitle="Une sélection de projets qui illustrent mon savoir-faire." align="center" />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="flex flex-wrap justify-center gap-2 my-10"
          >
            {categories.map(category => (
              <motion.button
                key={category}
                variants={fadeUp}
                onClick={() => setSelectedCategory(category)}
                className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
                data-testid={`filter-${category}`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          <motion.div
            key={selectedCategory}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="portfolio-bento-grid"
          >
            {filteredPortfolio.map((item, index) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                className={`portfolio-bento-item ${index === 0 ? "portfolio-bento-large" : ""}`}
                data-testid={`portfolio-item-${item.id}`}
              >
                <div className="portfolio-bento-image-wrapper">
                  <img src={item.image} alt={item.title} className="portfolio-bento-image" />
                  <div className="portfolio-bento-overlay">
                    <span className="category-tag">{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="section-pad bg-darker" data-testid="clients-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader index="06" overline="Confiance" title="Ils Me Font Confiance" subtitle="Fière d'accompagner des marques ambitieuses." align="center" />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 items-center max-w-6xl mx-auto justify-items-center mt-16"
          >
            {clientLogos.map((client) => (
              <motion.div key={client.id} variants={fadeUp} className="client-logo" data-testid={`client-logo-${client.id}`}>
                <img src={client.logo} alt={client.name} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="section-pad" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader index="07" overline="Témoignages" title="Avis Clients" subtitle="Ce que mes clients disent de notre collaboration." align="center" />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
          >
            {testimonials.map((testimonial) => (
              <motion.div key={testimonial.id} variants={fadeUp} className="testimonial-card" data-testid={`testimonial-${testimonial.id}`}>
                <div className="flex gap-1 mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#f0eea5" stroke="#f0eea5" />
                  ))}
                </div>
                <p className="text-zinc-300 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <p className="font-medium text-white">{testimonial.name}</p>
                  <p className="text-sm text-zinc-500">{testimonial.role} · {testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="section-pad bg-gradient-cta" data-testid="cta-section">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="max-w-3xl mx-auto text-center px-6"
        >
          <motion.h2 variants={fadeUp} className="section-title">Prêt à élever votre marque ?</motion.h2>
          <motion.p variants={fadeUp} className="section-sub mx-auto">
            Suivez mon travail et écrivez-moi directement sur mes réseaux.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://instagram.com/mailys_ia" target="_blank" rel="noopener noreferrer" className="btn-neon-large inline-flex items-center gap-2 justify-center" data-testid="cta-instagram">
              <Instagram size={20} /> @mailys_ia
            </a>
            <a href="https://snapchat.com/add/mcmailys" target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex items-center gap-2 justify-center" data-testid="cta-snapchat">
              <Ghost size={20} /> mcmailys
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-14 px-6 bg-darker border-t border-white/5" data-testid="footer">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
          <img
            src="https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/8vevp5tb_logo%20secondaire%20mcmailys.png"
            alt="McMailys Logo"
            className="h-12 md:h-14 w-auto object-contain opacity-70"
          />
          <p className="text-zinc-500 text-sm text-center">&copy; 2025 McMailys · Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
