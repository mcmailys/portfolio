import React, { useCallback, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TWEEN_FACTOR_BASE = 0.46;
const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

const AutoVideo = ({ src }) => {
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
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      webkit-playsinline="true"
      disablePictureInPicture
      controls={false}
    />
  );
};

export const FlyersWheel = ({ flyers }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    dragFree: false
  });
  const tweenFactor = useRef(0);
  const tweenNodes = useRef([]);

  const setTweenNodes = useCallback((api) => {
    tweenNodes.current = api.slideNodes().map((node) => node.querySelector(".flyer-card-inner"));
  }, []);

  const setTweenFactor = useCallback((api) => {
    tweenFactor.current = TWEEN_FACTOR_BASE * api.scrollSnapList().length;
  }, []);

  const tweenWheel = useCallback((api, eventName) => {
    const engine = api.internalEngine();
    const scrollProgress = api.scrollProgress();
    const slidesInView = api.slidesInView();
    const isScrollEvent = eventName === "scroll";

    api.scrollSnapList().forEach((scrollSnap, snapIndex) => {
      let diffToTarget = scrollSnap - scrollProgress;
      const slidesInSnap = engine.slideRegistry[snapIndex];

      slidesInSnap.forEach((slideIndex) => {
        if (isScrollEvent && !slidesInView.includes(slideIndex)) return;

        if (engine.options.loop) {
          engine.slideLooper.loopPoints.forEach((loopItem) => {
            const target = loopItem.target();
            if (slideIndex === loopItem.index && target !== 0) {
              const sign = Math.sign(target);
              if (sign === -1) diffToTarget = scrollSnap - (1 + scrollProgress);
              if (sign === 1) diffToTarget = scrollSnap + (1 - scrollProgress);
            }
          });
        }

        const tweenValue = 1 - Math.abs(diffToTarget * tweenFactor.current);
        const scale = clamp(tweenValue, 0, 1);
        const opacity = clamp(0.25 + tweenValue * 0.75, 0.25, 1);
        const rotate = clamp(diffToTarget * tweenFactor.current, -1, 1) * -32;
        const node = tweenNodes.current[slideIndex];
        if (node) {
          node.style.transform = `perspective(1200px) rotateY(${rotate}deg) scale(${0.62 + scale * 0.38})`;
          node.style.opacity = opacity.toString();
          node.style.zIndex = String(Math.round(scale * 10));
        }
      });
    });
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    setTweenNodes(emblaApi);
    setTweenFactor(emblaApi);
    tweenWheel(emblaApi);
    emblaApi
      .on("reInit", setTweenNodes)
      .on("reInit", setTweenFactor)
      .on("reInit", tweenWheel)
      .on("scroll", tweenWheel)
      .on("slideFocus", tweenWheel);
  }, [emblaApi, setTweenNodes, setTweenFactor, tweenWheel]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <div className="flyer-wheel" data-testid="flyers-wheel">
      <div className="flyer-wheel-viewport" ref={emblaRef}>
        <div className="flyer-wheel-container">
          {flyers.map((flyer, i) => (
            <div className="flyer-wheel-slide" key={i} data-testid={`flyer-slide-${i}`}>
              <div className="flyer-card-inner">
                {flyer.video ? (
                  <AutoVideo src={flyer.video} />
                ) : (
                  <img src={flyer.image} alt={flyer.title || `Flyer ${i + 1}`} draggable="false" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="flyer-nav flyer-nav-prev" onClick={scrollPrev} data-testid="flyers-prev" aria-label="Précédent">
        <ChevronLeft size={22} />
      </button>
      <button className="flyer-nav flyer-nav-next" onClick={scrollNext} data-testid="flyers-next" aria-label="Suivant">
        <ChevronRight size={22} />
      </button>
    </div>
  );
};
