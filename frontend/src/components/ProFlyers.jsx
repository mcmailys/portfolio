import React from "react";

const proFlyers = [
  `${process.env.PUBLIC_URL}/media/pro1.webp`,
  `${process.env.PUBLIC_URL}/media/pro2.webp`,
  `${process.env.PUBLIC_URL}/media/pro3.webp`,
  `${process.env.PUBLIC_URL}/media/pro4.webp`,
  `${process.env.PUBLIC_URL}/media/pro5.webp`,
  `${process.env.PUBLIC_URL}/media/pro6.webp`,
  `${process.env.PUBLIC_URL}/media/pro7.webp`,
  `${process.env.PUBLIC_URL}/media/pro8.webp`,
  `${process.env.PUBLIC_URL}/media/pro9.webp`,
  `${process.env.PUBLIC_URL}/media/pro10.webp`
];

export const ProFlyers = () => {
  const loop = [...proFlyers, ...proFlyers];
  return (
    <div className="proflyers-marquee" data-testid="proflyers-marquee">
      <div className="proflyers-track">
        {loop.map((src, i) => (
          <div className="proflyers-card" key={i} data-testid={`proflyer-${i}`}>
            <img src={src} alt={`Flyer professionnel ${(i % proFlyers.length) + 1}`} decoding="async" />
          </div>
        ))}
      </div>
    </div>
  );
};
