import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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
    items: [
      { title: "Ariyah", image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/4sudp0l7_Capture%20d%27%C3%A9cran%202026-06-30%20154954.png", pdf: "#" },
      { title: "ISBM Auto", image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/r08ztwsv_Capture%20d%27%C3%A9cran%202026-06-30%20154937.png", pdf: "#" },
      { title: "Valloop", image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/n41e4xkz_Capture%20d%27%C3%A9cran%202026-06-30%20155018.png", pdf: "#" },
      { title: "Sustainable Construction Solutions", image: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/q26wqfdx_Capture%20d%27%C3%A9cran%202026-06-30%20155312.png", pdf: "#" }
    ]
  },
  {
    id: "restaurant",
    overline: "Cartes & menus",
    title: "Restaurant",
    clickable: false,
    cols: 3,
    items: [
      { image: "https://images.unsplash.com/photo-1710732652617-264d6f860546?w=800&q=80" },
      { image: "https://images.unsplash.com/photo-1731412235213-678ada5cd36b?w=800&q=80" },
      { image: "https://images.unsplash.com/photo-1557499305-bd68d0ad468d?w=800&q=80" }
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
        { video: `${process.env.PUBLIC_URL}/bache-isbm.mp4` }
      ],
      [
        { video: "https://customer-assets.emergentagent.com/job_be141241-cb9b-4cdd-bee9-daa9b756ae59/artifacts/573xi50u_video%20bache%20jums.MP4" },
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
      { image: "https://images.unsplash.com/photo-1617355405361-29f0f0a3d737?w=600&q=80" },
      { image: "https://images.unsplash.com/photo-1628406690081-9755572fcd77?w=600&q=80" },
      { image: "https://images.unsplash.com/photo-1645703266067-6770e98b5c58?w=600&q=80" }
    ]
  },
  {
    id: "papeterie",
    overline: "Print",
    title: "Papeterie",
    clickable: false,
    cols: 3,
    items: [
      { image: "https://images.unsplash.com/photo-1655892802496-9b1d61b8910f?w=700&q=80" },
      { image: "https://images.unsplash.com/photo-1778567148288-233997494476?w=700&q=80" },
      { image: "https://images.unsplash.com/photo-1763705857736-2b4f16a33758?w=700&q=80" }
    ]
  }
];

const isVideo = (src = "") => /\.(mp4|mov|webm)$/i.test(src);

const RowMedia = ({ item }) => {
  const src = item.image || item.video;
  if (isVideo(src)) {
    return <video className="pf-row-media" src={src} muted loop autoPlay playsInline preload="metadata" />;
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
        preload="metadata"
      />
    );
  }
  return <img className="pf-media" style={style} src={src} alt={item.title || ""} loading="lazy" />;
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
          ) : (
          <div className={`pf-grid pf-grid-${cat.cols}`}>
            {cat.items.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={`pf-card ${cat.clickable ? "pf-card-link" : ""}`}
                data-testid={`portfolio-${cat.id}-item-${i}`}
              >
                {cat.clickable ? (
                  <a
                    href={item.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pf-card-inner"
                    data-testid={`portfolio-${cat.id}-link-${i}`}
                  >
                    <MediaThumb item={item} fit={cat.fit} ratio={cat.ratio} />
                    <div className="pf-caption">
                      <span className="pf-caption-title">{item.title}</span>
                      <ArrowUpRight size={16} className="pf-caption-icon" />
                    </div>
                  </a>
                ) : (
                  <div className="pf-card-inner">
                    <MediaThumb item={item} fit={cat.fit} ratio={cat.ratio} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};
