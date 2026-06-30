import React, { useEffect, useState } from "react";

export const SnapPhone = ({ phone, filters }) => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % filters.length), 3200);
    return () => clearInterval(t);
  }, [filters.length]);

  return (
    <div className="snap-phone" data-testid="snap-phone">
      <div className="snap-screen">
        {filters.map((f, i) => (
          <img
            key={i}
            src={f}
            alt={`Filtre Snapchat ${i + 1}`}
            className={`snap-filter ${i === idx ? "active" : ""}`}
            data-testid={`snap-filter-${i}`}
            draggable="false"
          />
        ))}
      </div>
      <img className="snap-frame" src={phone} alt="iPhone" draggable="false" />
    </div>
  );
};
