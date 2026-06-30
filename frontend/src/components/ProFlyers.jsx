import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";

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
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start", containScroll: false },
    [AutoScroll({ speed: 1.1, startDelay: 0, stopOnInteraction: false, stopOnMouseEnter: false })]
  );

  return (
    <div className="proflyers-embla" ref={emblaRef} data-testid="proflyers-marquee">
      <div className="proflyers-embla-container">
        {proFlyers.map((src, i) => (
          <div className="proflyers-embla-slide" key={i} data-testid={`proflyer-${i}`}>
            <img src={src} alt={`Flyer professionnel ${i + 1}`} decoding="async" draggable="false" />
          </div>
        ))}
      </div>
    </div>
  );
};
