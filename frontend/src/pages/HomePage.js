import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";
import {
  Palette, Share2, Printer, TrendingUp, Instagram, Target,
  Menu, X, Ghost
} from "lucide-react";
import { services, clientLogos } from "../mock";
import { FlyersWheel } from "../components/FlyersWheel";
import { SnapPhone } from "../components/SnapPhone";
import { Portfolio } from "../components/Portfolio";
import { ProFlyers } from "../components/ProFlyers";
import { SectionHeader } from "../components/SectionHeader";
import { SupportsSlider } from "../components/SupportsSlider";
import { EASE, fadeUp, stagger, viewport } from "../lib/motion";
import { snapPhone, snapFilters, snapBackgrounds, flyers } from "../data/homeData";

const SnapGhost = () => (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M16 3c-5 0-8 3.6-8 8.2v8.3c0 1-.6 1.4-1.6 1.6-1 .2-2 .4-2 1.2 0 .7.9 1 2 1.4 1.4.5 2 .9 2 1.7 0 .9 1 1.3 2.2 1.3.8 0 1.4-.3 2.3-.3 1 0 2 1 3.1 1s2.1-1 3.1-1c.9 0 1.5.3 2.3.3 1.2 0 2.2-.4 2.2-1.3 0-.8.6-1.2 2-1.7 1.1-.4 2-.7 2-1.4 0-.8-1-1-2-1.2-1-.2-1.6-.6-1.6-1.6v-8.3C24 6.6 21 3 16 3z" />
  </svg>
);

const iconMap = { Palette, Share2, Printer, TrendingUp, Instagram, Target };

const HomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);
  const [snapIdx, setSnapIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSnapIdx((i) => (i + 1) % snapFilters.length), 3200);
    return () => clearInterval(t);
  }, []);

  const heroRef = useRef(null);
  const videoRef = useRef(null);

  const { scrollYProgress: pageProgress } = useScroll();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"]
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.25,
    restDelta: 0.0005
  });
  const heroTextY = useTransform(scrollYProgress, [0, 0.35], [0, -80]);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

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

  // Prime the hero video so iOS/Safari renders frames on currentTime seek (scroll-scrub), then pause.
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
    const onFirstTouch = () => { prime(); };
    window.addEventListener("touchstart", onFirstTouch, { once: true, passive: true });
    return () => window.removeEventListener("touchstart", onFirstTouch);
  }, []);

  return (
    <div className="min-h-screen bg-dark text-light-text noise-bg">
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
              <button onClick={() => scrollToSection("contact")} className="btn-neon inline-block text-center" data-testid="mobile-nav-contact">Me Contacter</button>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section — video scrubs on scroll (desktop + mobile) */}
      <section ref={heroRef} className="hero-scroll-track" data-testid="hero-section">
        <div className="hero-sticky">
          <motion.div className="hero-video-wrapper" style={{ scale: heroScale }}>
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
            <div className="hero-video-overlay"></div>
          </motion.div>

          <motion.div className="hero-content-overlay" style={{ y: heroTextY, opacity: heroTextOpacity }}>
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

        <div className="max-w-7xl mx-auto px-6 relative z-10 mt-24">
          <SectionHeader index="02·B" overline="Communication B2B" title="Flyers Professionnels" align="center" subtitle="Des supports plus sobres et corporate, pensés pour les entreprises et les pros." />
        </div>
        <div className="mt-12 relative z-10">
          <ProFlyers />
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
          <div className="snap-bubble snap-bubble-below" data-testid="snap-interactive-bubble">
            <span className="snap-bubble-badge">Filtres Interactifs</span>
            <p className="snap-bubble-text">
              Des filtres Snapchat <strong>sur-mesure et interactifs</strong> qui placent votre marque au cœur de l'expérience : <strong>quiz, jeux, classements personnalisés avec vos produits</strong>. De véritables leviers d'<strong>engagement</strong> qui renforcent la proximité avec votre communauté et amplifient votre visibilité locale.
            </p>
            <div className="snap-bubble-mockups" data-testid="snap-interactive-mockups">
              <img src={`${process.env.PUBLIC_URL}/media/filtre-interactif-1.webp`} alt="Exemple de filtre interactif — classement de plats" loading="lazy" data-testid="snap-mockup-1" />
              <img src={`${process.env.PUBLIC_URL}/media/filtre-interactif-2.webp`} alt="Exemple de filtre interactif — je partage / je dévore" loading="lazy" data-testid="snap-mockup-2" />
            </div>
          </div>
        </div>
      </section>

      {/* Supports Publicitaires Slider */}
      <SupportsSlider />

      {/* Portfolio Section */}
      <section id="portfolio" className="section-pad" data-testid="portfolio-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader index="05" overline="Réalisations" title="Mon Travail" subtitle="Une sélection de projets qui illustrent mon savoir-faire." align="center" />
          <div className="mt-16">
            <Portfolio />
          </div>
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
            className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-8 items-center max-w-5xl mx-auto justify-items-center mt-16"
          >
            {clientLogos.map((client) => (
              <motion.div key={client.id} variants={fadeUp} className="client-logo" data-testid={`client-logo-${client.id}`}>
                <img src={client.logo} alt={client.name} />
              </motion.div>
            ))}
          </motion.div>
          <p className="clients-more" data-testid="clients-more">…et bien d'autres marques accompagnées.</p>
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
