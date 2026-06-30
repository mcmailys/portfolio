import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "../lib/motion";

export const SectionHeader = ({ index, overline, title, subtitle, align = "left" }) => (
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
