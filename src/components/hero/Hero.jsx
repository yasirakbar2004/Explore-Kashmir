
import { useEffect, useState } from "react";
import Spring from "./Spring";
import Summer from "./Summer";
import Autumn from "./Autumn";
import Winter from "./Winter";
import "./Hero.css";

const seasons = ["spring", "summer", "autumn", "winter"];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % seasons.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const slides = document.querySelectorAll(".hero-slide");

    slides.forEach((slide, index) => {
      const video = slide.querySelector("video");

      if (video) {
        if (index === active) {
          video.play().catch((error) => {
            console.log("Video autoplay:", error);
          });
        } else {
          video.pause();
        }
      }
    });
  }, [active]);

  return (
    <section className="hero">
      <div className={`hero-slide ${active === 0 ? "active" : ""}`}>
        <Spring />
      </div>

      <div className={`hero-slide ${active === 1 ? "active" : ""}`}>
        <Summer />
      </div>

      <div className={`hero-slide ${active === 2 ? "active" : ""}`}>
        <Autumn />
      </div>

      <div className={`hero-slide ${active === 3 ? "active" : ""}`}>
        <Winter />
      </div>

      <div className="hero-dots">
        {seasons.map((_, i) => (
          <span
            key={i}
            className={i === active ? "dot active" : "dot"}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </section>
  );
}
