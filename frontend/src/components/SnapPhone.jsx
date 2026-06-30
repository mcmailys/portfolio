import React, { useEffect, useState } from "react";

export const SnapPhone = ({ phone, filters, backgrounds = [] }) => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % filters.length), 3200);
    return () => clearInterval(t);
  }, [filters.length]);

  return (
    <div className="snap-phone" data-testid="snap-phone">
      <div className="snap-screen">
        {filters.map((f, i) => (
          <div
            key={i}
            className={`snap-slide ${i === idx ? "active" : ""}`}
            data-testid={`snap-filter-${i}`}
          >
            {backgrounds[i] && (
              <img className="snap-bg-img" src={backgrounds[i]} alt="" draggable="false" />
            )}
            <img className="snap-filter-img" src={f} alt={`Filtre Snapchat ${i + 1}`} draggable="false" />
          </div>
        ))}
      </div>
      <img className="snap-frame" src={phone} alt="iPhone" draggable="false" />
    </div>
  );
};
