"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./Carousel.module.css";
import Image from "next/image";

export default function Carousel() {
  // les slides sont statiques, pas besoin de les recalculer à chaque render
  const slides = useMemo(
    () => [
      { src: "/images/slide1.jpg", alt: "Slide 1" },
      { src: "/images/slide2.jpg", alt: "Slide 2" },
      { src: "/images/slide3.jpg", alt: "Slide 3" },
      { src: "/images/slide4.jpg", alt: "Slide 4" },
      { src: "/images/slide5.jpg", alt: "Slide 5" },
    ],
    []
  );

  const [index, setIndex] = useState(0);

  // pour éviter de multiplier les intervals
  const intervalRef = useRef(null);

  // démarre l'autoplay et s'assure de nettoyer l'ancien intervalle
  const startAutoPlay = () => {
    stopAutoPlay();
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 1000);
  };

  // arrête l'autoplay et nettoie l'intervalle
  const stopAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  // démarre l'autoplay au montage et le nettoie au démontage ou si le nombre de slides change
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [slides.length]);

  const goTo = (i) => {
    setIndex(i);
    // option: on relance l'autoplay après clic pour garder le rythme
    startAutoPlay();
  };

  return (
    <div
      className={styles.carousel}
      onMouseEnter={stopAutoPlay}
      onMouseLeave={startAutoPlay}
      aria-roledescription="carousel"
    >
      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((s) => (
            <div className={styles.slide} key={s.src}>
              {/* <img> volontairement pour rester simple */}
              <Image className={styles.image} src={s.src} alt={s.alt} width={800} height={400} />
            </div>
          ))}
        </div>
      </div>

      <div className={styles.dots} role="tablist" aria-label="Aller à une slide">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Aller à la slide ${i + 1}`}
            aria-current={i === index ? "true" : "false"}
          />
        ))}
      </div>
    </div>
  );
}