import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Masonry from "react-masonry-css";
import { 
  Palette, Share2, Printer, TrendingUp, Instagram, Target,
  Menu, X, Star, ArrowRight
} from "lucide-react";
import { services, portfolioItems, clientLogos, testimonials } from "../mock";

const iconMap = {
  Palette, Share2, Printer, TrendingUp, Instagram, Target
};

const HomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [currentSlide, setCurrentSlide] = useState(0);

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

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % pubSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + pubSlides.length) % pubSlides.length);
  };

  // Force video autoplay on mobile
  useEffect(() => {
    const video = document.querySelector('.hero-video');
    if (video) {
      // Set attributes directly
      video.setAttribute('muted', '');
      video.muted = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      video.autoplay = true;
      
      // Try to play
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.log('Video autoplay failed, retrying...', err);
          // Retry after a short delay
          setTimeout(() => {
            video.play().catch(e => console.log('Retry failed:', e));
          }, 500);
        });
      }
    }

    // Also try on user interaction
    const enableAutoplay = () => {
      const video = document.querySelector('.hero-video');
      if (video && video.paused) {
        video.play().catch(err => console.log('Play on interaction failed:', err));
      }
    };

    document.addEventListener('touchstart', enableAutoplay, { once: true });
    document.addEventListener('click', enableAutoplay, { once: true });

    return () => {
      document.removeEventListener('touchstart', enableAutoplay);
      document.removeEventListener('click', enableAutoplay);
    };
  }, []);

  const categories = ["Tous", ...new Set(portfolioItems.map(item => item.category))];
  
  const filteredPortfolio = selectedCategory === "Tous" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  const breakpointColumns = {
    default: 3,
    1100: 2,
    700: 1
  };

  return (
    <div className="min-h-screen bg-dark text-light-text">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/95 backdrop-blur-sm border-b border-neon-glow/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center hover-glow transition-all duration-300">
              <img 
                src="https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/8vevp5tb_logo%20secondaire%20mcmailys.png" 
                alt="McMailys Logo" 
                className="h-10 md:h-12 w-auto object-contain"
              />
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="nav-link">Services</a>
              <a href="#portfolio" className="nav-link">Portfolio</a>
              <a href="#clients" className="nav-link">Clients</a>
              <a href="#testimonials" className="nav-link">Témoignages</a>
              <Link to="/about" className="btn-neon">
                Me Contacter
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-neon-glow"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden mt-4 pb-4 flex flex-col gap-4"
            >
              <a href="#services" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="#portfolio" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
              <a href="#clients" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Clients</a>
              <a href="#testimonials" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Témoignages</a>
              <Link to="/about" className="btn-neon inline-block text-center" onClick={() => setMobileMenuOpen(false)}>
                Me Contacter
              </Link>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section with Video Background */}
      <section className="hero-video-section">
        {/* Video Background */}
        <div className="hero-video-wrapper">
          <video 
            autoPlay 
            loop 
            muted
            defaultMuted
            playsInline
            preload="auto"
            className="hero-video"
            webkit-playsinline="true"
            data-autoplay="true"
          >
            <source src="https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/ity5x2j3_169%20logo%20reveal%20mcmailys.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Dark Overlay for better text visibility */}
          <div className="hero-video-overlay"></div>
        </div>

        {/* Content Overlay */}
        <div className="hero-content-overlay">
          <div className="container mx-auto text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl md:text-8xl font-bold mb-4 neon-text uppercase">
                MCMAILYS
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-neon-glow">
                Services en marketing digital et communication
              </h2>
              <p className="hero-description text-lg md:text-xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
                Accompagnement stratégique, création de contenu web et print, design graphique, gestion et audit des réseaux sociaux, création, audit et optimisation de site internet, conseils en visibilité, gestion de la présence en ligne, image de marque.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#portfolio" className="btn-neon">
                  Voir Mon Travail
                </a>
                <Link to="/about" className="btn-outline">
                  Me Contacter
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-darker">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">Ce Que Je Fais</h2>
            <p className="text-gray-400 text-lg">Services créatifs complets pour votre marque</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="service-card"
                >
                  <div className="icon-wrapper">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Image Placeholder Section */}
      <section className="py-20 px-0 md:px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full md:max-w-[90%] lg:max-w-[80%] mx-auto"
          >
            {/* Mobile Image */}
            <div className="block md:hidden relative">
              <div className="image-placeholder-wrapper relative">
                <img 
                  src="https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/skzaaylm_mobile%20version.png?v=2" 
                  alt="Vos flyers digitaux" 
                  className="w-full h-auto"
                  style={{ objectFit: 'contain' }}
                  loading="eager"
                />
                {/* CTA Button Overlay - Clickable */}
                <Link to="/about" className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-auto">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/b3u756so_bouton%20flyer.png" 
                    alt="Je veux un flyer"
                    className="h-28 w-auto hover:scale-110 transition-transform duration-300 cursor-pointer"
                  />
                </Link>
              </div>
            </div>
            
            {/* Desktop/Tablet Image */}
            <div className="hidden md:block relative">
              <div className="image-placeholder-wrapper relative">
                <img 
                  src="https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/gmwmoriy_image%20site%20flyers.png?v=1" 
                  alt="Vos flyers digitaux" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                  style={{ objectFit: 'contain' }}
                  loading="eager"
                />
                {/* CTA Button Overlay - Clickable */}
                <Link to="/about" className="absolute bottom-[12%] right-[15%] lg:bottom-[22%] lg:right-[8%] w-auto">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/b3u756so_bouton%20flyer.png" 
                    alt="Je veux un flyer"
                    className="h-28 lg:h-36 w-auto hover:scale-110 transition-transform duration-300 cursor-pointer"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Supports Publicitaires Slider */}
      <section className="py-20 px-6 bg-darker">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">Supports Publicitaires</h2>
          </motion.div>

          <div className="max-w-7xl mx-auto relative">
            <div className="pub-supports-slider-wrapper">
              {/* Slide Content */}
              <motion.div 
                key={currentSlide}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="pub-slide-content"
              >
                {/* Left side - Text */}
                <div className="pub-slide-text">
                  <h3 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                    {pubSlides[currentSlide].title}
                  </h3>
                  <p className="text-lg md:text-xl text-gray-300 leading-relaxed whitespace-pre-line">
                    {pubSlides[currentSlide].text}
                  </p>
                </div>

                {/* Right side - Image */}
                <div className={`pub-slide-image ${
                  pubSlides[currentSlide].imageSize === 'small' ? 'image-small' : 
                  pubSlides[currentSlide].imageSize === 'medium' ? 'image-medium' : ''
                }`}>
                  <img 
                    src={pubSlides[currentSlide].image}
                    alt={pubSlides[currentSlide].alt}
                    className="w-full h-auto"
                  />
                </div>
              </motion.div>

              {/* Slide Indicators */}
              <div className="flex justify-center gap-2 mt-6">
                {pubSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`slide-indicator ${index === currentSlide ? 'active' : ''}`}
                  />
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button onClick={prevSlide} className="slider-nav slider-nav-prev">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
            <button onClick={nextSlide} className="slider-nav slider-nav-next">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">Mon Travail</h2>
            <p className="text-gray-400 text-lg mb-8">Projets sélectionnés démontrant mon expertise</p>
            
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="portfolio-bento-grid">
            {filteredPortfolio.map((item, index) => {
              // Grid: 3 columns, 9 items
              // Layout:
              // Row 1-2: Large (2x2) [0] + normal [1] + normal [2]
              // Row 3: wide (2 cols) [3] + normal [4]
              // Row 4: normal [5] + wide (2 cols) [6]
              // Row 5: normal [7] + normal [8] + empty -> make [7] wide
              const bentoClass = index === 0 ? 'portfolio-bento-large' : 
                                 index === 3 ? 'portfolio-bento-wide' : 
                                 index === 6 ? 'portfolio-bento-wide' :
                                 index === 8 ? 'portfolio-bento-wide' : '';
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className={`portfolio-bento-item ${bentoClass}`}
                >
                  <div className="portfolio-bento-image-wrapper">
                    <img src={item.image} alt={item.title} className="portfolio-bento-image" />
                    <div className="portfolio-bento-overlay">
                      <h3 className="text-lg md:text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-300 mb-3">{item.description}</p>
                      <span className="category-tag">{item.category}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="py-20 px-6 bg-darker">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">Ils Me Font Confiance</h2>
            <p className="text-gray-400 text-lg">Fière de travailler avec des marques incroyables</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 items-center max-w-7xl mx-auto justify-items-center">
            {clientLogos.map((client, index) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="client-logo"
              >
                <img src={client.logo} alt={client.name} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">Avis Clients</h2>
            <p className="text-gray-400 text-lg">Ce que les clients disent de notre collaboration</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="testimonial-card"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} fill="#f0eea5" stroke="#f0eea5" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-bold neon-text">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role} at {testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-cta">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-text">
              Prêt à Élever Votre Marque ?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Collaborons et créons ensemble quelque chose d'extraordinaire
            </p>
            <Link to="/about" className="btn-neon-large inline-flex items-center gap-2">
              Commencer <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-darker border-t border-neon-glow/10">
        <div className="container mx-auto">
          <div className="flex flex-col items-center gap-6">
            <img 
              src="https://customer-assets.emergentagent.com/job_design-hub-64/artifacts/8vevp5tb_logo%20secondaire%20mcmailys.png" 
              alt="McMailys Logo" 
              className="h-14 md:h-16 w-auto object-contain opacity-80"
            />
            <p className="text-gray-400 text-center">&copy; 2025 Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
