import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } }
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } }
};
const viewport = { once: true, margin: "-80px" };

// NOTE: placeholders — à remplacer par les vrais fichiers (vignettes + PDF) de l'utilisateur.
export const portfolioCategories = [
  {
    id: "chartes",
    overline: "Identité de marque",
    title: "Chartes Graphiques",
    clickable: true,
    cols: 4,
    ratio: "4 / 3",
    items: [
      {
        title: "Ariyah",
        image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/4sudp0l7_Capture%20d%27%C3%A9cran%202026-06-30%20154954.png",
        pdf: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/sfr7qh4k_Charte%20graphique-avec%20compression.pdf",
        images: []
      },
      {
        title: "ISBM Auto",
        image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/r08ztwsv_Capture%20d%27%C3%A9cran%202026-06-30%20154937.png",
        pdf: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/32i8t797_isbm%20charte%20graphique-avec%20compression.pdf",
        images: []
      },
      {
        title: "Valloop",
        image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/n41e4xkz_Capture%20d%27%C3%A9cran%202026-06-30%20155018.png",
        pdf: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/fmns4peh_CHARTE%20DEF%20%281%29-avec%20compression.pdf",
        images: []
      },
      {
        title: "Sustainable Construction Solutions",
        image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/q26wqfdx_Capture%20d%27%C3%A9cran%202026-06-30%20155312.png",
        pdf: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/w8iq5ne1_Charte%20Graphique%20SCS-avec%20compression.pdf",
        images: []
      }
    ]
  },
  {
    id: "restaurant",
    overline: "Cartes & menus",
    title: "Restaurant",
    clickable: false,
    layout: "groups",
    groups: [
      {
        name: "Street Food Valenciennes",
        items: [
          "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/t7wf4656_Capture%20d%27%C3%A9cran%202026-06-30%20175249.png",
          "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/tjmql7rm_Capture%20d%27%C3%A9cran%202026-06-30%20175257.png",
          "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/c75xx44e_Capture%20d%27%C3%A9cran%202026-06-30%20175307.png"
        ]
      },
      {
        name: "Léo Pizza (Douchy-les-Mines)",
        items: [
          "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/knwjqjpd_Capture%20d%27%C3%A9cran%202026-06-30%20175129.png",
          "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/5bjlf71m_Capture%20d%27%C3%A9cran%202026-06-30%20175142.png"
        ]
      },
      {
        name: "Blabla Pizza (Denain)",
        items: [
          "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/f1hecl7a_blabla%201%20sign%C3%A9.png",
          "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/d5tijbau_blabla%202%20sign%C3%A9.png"
        ]
      },
      {
        name: "La Tour de Pizz (Anzin)",
        items: [
          "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/adzybgoe_pizz1.png",
          "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/wrfnsdbh_pizz2.png"
        ]
      }
    ]
  },
  {
    id: "baches",
    overline: "Grand format",
    title: "Bâches",
    clickable: false,
    layout: "rows",
    rows: [
      [
        { image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/a68disz8_bache%20isbm%20mockup.png" },
        { video: `${process.env.PUBLIC_URL}/media/bache-isbm.mp4` }
      ],
      [
        { video: `${process.env.PUBLIC_URL}/media/bache-jums.mp4` },
        { image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/v8rwmkq1_bache%20jums%20mockup.png" }
      ]
    ]
  },
  {
    id: "kakemono",
    overline: "Stands & événements",
    title: "Kakemono",
    clickable: false,
    cols: 3,
    items: [
      { image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/xf01dza7_Capture%20d%27%C3%A9cran%202026-06-30%20174555.png" },
      { image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/epsuy5vq_Capture%20d%27%C3%A9cran%202026-06-30%20174604.png" },
      { image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/5lz5afdi_Capture%20d%27%C3%A9cran%202026-06-30%20174615.png" },
      { image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/j9dkvvdh_Capture%20d%27%C3%A9cran%202026-06-30%20174624.png" },
      { image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/6etajgjm_Capture%20d%27%C3%A9cran%202026-06-30%20174643.png" }
    ]
  },
  {
    id: "papeterie",
    overline: "Print",
    title: "Petits Formats",
    clickable: false,
    layout: "bento",
    items: [
      { video: `${process.env.PUBLIC_URL}/media/pap1.mp4` },
      { video: `${process.env.PUBLIC_URL}/media/pap2.mp4` },
      { video: `${process.env.PUBLIC_URL}/media/pap3.mp4` },
      { video: `${process.env.PUBLIC_URL}/media/pap4.mp4` },
      { video: `${process.env.PUBLIC_URL}/media/pap5.mp4` },
      { video: `${process.env.PUBLIC_URL}/media/pap6.mp4` },
      { video: `${process.env.PUBLIC_URL}/media/pap7.mp4` },
      { video: `${process.env.PUBLIC_URL}/media/pap8.mp4` }
    ]
  }
];

const isVideo = (src = "") => /\.(mp4|mov|webm)$/i.test(src);

const forceAutoplay = (el) => { if (el) { el.muted = true; const p = el.play(); if (p) p.catch(() => {}); } };

const AutoplayVideo = ({ src, className }) => {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    const tryPlay = () => { const p = v.play(); if (p) p.catch(() => {}); };
    tryPlay();
    v.addEventListener("loadeddata", tryPlay);
    v.addEventListener("canplay", tryPlay);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) tryPlay(); }),
      { threshold: 0.1 }
    );
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeEventListener("loadeddata", tryPlay);
      v.removeEventListener("canplay", tryPlay);
    };
  }, [src]);
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      muted
      loop
      autoPlay
      playsInline
      webkit-playsinline="true"
      preload="auto"
      controls={false}
      disablePictureInPicture
    />
  );
};

const RowMedia = ({ item }) => {
  const src = item.image || item.video;
  if (isVideo(src)) {
    return <AutoplayVideo src={src} className="pf-row-media" />;
  }
  return <img className="pf-row-media" src={src} alt={item.title || ""} loading="lazy" />;
};

const MediaThumb = ({ item, fit = "cover", ratio }) => {
  const src = item.image || item.video;
  const style = {
    objectFit: fit,
    ...(ratio ? { aspectRatio: ratio } : {})
  };
  if (isVideo(src)) {
    return (
      <video
        className="pf-media"
        style={style}
        src={src}
        muted
        loop
        autoPlay
        playsInline
        webkit-playsinline="true"
        preload="auto"
        ref={forceAutoplay}
      />
    );
  }
  return <img className="pf-media" style={style} src={src} alt={item.title || ""} loading="lazy" />;
};

const CharteViewer = ({ charte }) => {
  const [idx, setIdx] = useState(0);
  const imgs = charte.images || [];

  useEffect(() => { setIdx(0); }, [charte.title]);
  useEffect(() => {
    if (imgs.length <= 1) return undefined;
    const t = setInterval(() => setIdx((i) => (i + 1) % imgs.length), 3500);
    return () => clearInterval(t);
  }, [imgs.length, charte.title]);

  if (charte.pdf) {
    return (
      <div className="charte-viewer" data-testid="charte-viewer">
        <div className="charte-pdf-wrap">
          <iframe className="charte-pdf" src={`${charte.pdf}#view=FitH`} title={`Charte ${charte.title}`} data-testid="charte-pdf-frame" />
        </div>
        <a className="charte-open" href={charte.pdf} target="_blank" rel="noopener noreferrer" data-testid="charte-open-fullscreen">
          <ExternalLink size={16} /> Ouvrir en plein écran
        </a>
      </div>
    );
  }

  if (imgs.length === 0) {
    return (
      <div className="charte-empty" data-testid="charte-empty">
        Les visuels de la charte « {charte.title} » seront ajoutés prochainement.
      </div>
    );
  }

  const go = (n) => setIdx((i) => (i + n + imgs.length) % imgs.length);

  return (
    <div className="charte-viewer" data-testid="charte-viewer">
      <div className="charte-stage">
        <AnimatePresence mode="wait">
          <motion.img
            key={idx}
            src={imgs[idx]}
            alt={`${charte.title} — page ${idx + 1}`}
            className="charte-stage-img"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          />
        </AnimatePresence>
        {imgs.length > 1 && (
          <>
            <button className="charte-nav charte-prev" onClick={() => go(-1)} data-testid="charte-prev" aria-label="Précédent">
              <ChevronLeft size={20} />
            </button>
            <button className="charte-nav charte-next" onClick={() => go(1)} data-testid="charte-next" aria-label="Suivant">
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
      {imgs.length > 1 && (
        <div className="charte-dots">
          {imgs.map((_, i) => (
            <button
              key={i}
              className={`charte-dot ${i === idx ? "active" : ""}`}
              onClick={() => setIdx(i)}
              data-testid={`charte-dot-${i}`}
              aria-label={`Page ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const CharteGrid = ({ cat }) => {
  const [active, setActive] = useState(null);
  const activeItem = active !== null ? cat.items[active] : null;

  return (
    <>
      <div className={`pf-grid pf-grid-${cat.cols}`}>
        {cat.items.map((item, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className={`pf-card pf-card-link ${active === i ? "pf-card-active" : ""}`}
            data-testid={`portfolio-${cat.id}-item-${i}`}
          >
            {item.pdf ? (
              <a
                href={item.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-card-inner"
                data-testid={`portfolio-${cat.id}-link-${i}`}
              >
                <MediaThumb item={item} ratio={cat.ratio} />
                <div className="pf-caption">
                  <span className="pf-caption-title">{item.title}</span>
                  <span className="pf-caption-cta">Consulter</span>
                </div>
              </a>
            ) : (
              <button
                type="button"
                className="pf-card-inner"
                onClick={() => setActive(active === i ? null : i)}
                data-testid={`portfolio-${cat.id}-btn-${i}`}
              >
                <MediaThumb item={item} ratio={cat.ratio} />
                <div className="pf-caption">
                  <span className="pf-caption-title">{item.title}</span>
                  <span className="pf-caption-cta">{active === i ? "Fermer" : "Consulter"}</span>
                </div>
              </button>
            )}
          </motion.div>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {activeItem && (
          <motion.div
            key={active}
            className="charte-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            data-testid="charte-panel"
          >
            <CharteViewer charte={activeItem} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const Portfolio = () => {
  return (
    <div className="pf-categories">
      {portfolioCategories.map((cat) => (
        <motion.div
          key={cat.id}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="pf-category"
          data-testid={`portfolio-category-${cat.id}`}
        >
          <motion.div variants={fadeUp} className="pf-category-head">
            <span className="section-overline">{cat.overline}</span>
            <h3 className="pf-category-title">{cat.title}</h3>
          </motion.div>

          {cat.layout === "rows" ? (
            <div className="pf-rows">
              {cat.rows.map((row, ri) => (
                <motion.div key={ri} variants={fadeUp} className="pf-baches-row" data-testid={`portfolio-${cat.id}-row-${ri}`}>
                  {row.map((item, ci) => (
                    <div key={ci} className="pf-row-item" data-testid={`portfolio-${cat.id}-item-${ri}-${ci}`}>
                      <RowMedia item={item} />
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
          ) : cat.layout === "groups" ? (
            <div className="pf-groups">
              {cat.groups.map((group, gi) => (
                <motion.div key={gi} variants={fadeUp} className="pf-group" data-testid={`portfolio-${cat.id}-group-${gi}`}>
                  <h4 className="pf-group-name">{group.name}</h4>
                  <div className="pf-group-row">
                    {group.items.map((src, ii) => (
                      <div key={ii} className="pf-group-card" data-testid={`portfolio-${cat.id}-group-${gi}-item-${ii}`}>
                        <img className="pf-group-img" src={src} alt={`${group.name} ${ii + 1}`} loading="lazy" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : cat.layout === "bento" ? (
            <div className="pf-bento">
              {cat.items.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className={`pf-bento-cell pf-bento-${i}`}
                  data-testid={`portfolio-${cat.id}-item-${i}`}
                >
                  <AutoplayVideo src={item.video} className="pf-bento-media" />
                </motion.div>
              ))}
            </div>
          ) : cat.clickable ? (
            <CharteGrid cat={cat} />
          ) : (
            <div className={`pf-grid pf-grid-${cat.cols}`}>
              {cat.items.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="pf-card"
                  data-testid={`portfolio-${cat.id}-item-${i}`}
                >
                  <div className="pf-card-inner">
                    <MediaThumb item={item} fit={cat.fit} ratio={cat.ratio} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};
