import React from "react";

export const SnapPhone = ({ phone, filters, activeIndex = 0 }) => (
  <div className="snap-phone" data-testid="snap-phone">
    <div className="snap-screen">
      {filters.map((f, i) => (
        <div
          key={i}
          className={`snap-slide ${i === activeIndex ? "active" : ""}`}
          data-testid={`snap-filter-${i}`}
        >
          <img className="snap-filter-img" src={f} alt={`Filtre Snapchat ${i + 1}`} draggable="false" />
        </div>
      ))}
    </div>
    <img className="snap-frame" src={phone} alt="iPhone" draggable="false" />
  </div>
);
