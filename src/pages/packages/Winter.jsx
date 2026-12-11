import React from "react";
import "./packages.css";

const Winter = () => {
  const winterPackages = [
    {
      title: "Gulmarg Snow & Ski Experience",
      desc: "Enjoy fresh snowfall, Asia’s highest gondola ride, beginner to advanced skiing, and cozy mountain stays.",
      image:
        "https://media3.thrillophilia.com/filestore/4eju2qn4hqxi5e6fq7esilpixebn_Downpic.cc-image430298721.jpg?w=400&dpr=2",
      duration: "3–5 Days",
      highlight: "Skiing & Snowfall",
    },
    {
      title: "Snowfall Kashmir Honeymoon",
      desc: "Romantic winter escapes with snow-covered landscapes, warm houseboats, and private sightseeing.",
      image:
        "https://www.kashmironline.com/blog/wp-content/uploads/2024/12/1702104456_779219-romantic-kashmir-honeymoon-package-slider-image.webp",
      duration: "4–6 Days",
      highlight: "Romantic Winter",
    },
    {
      title: "Winter Family Holiday",
      desc: "Safe and comfortable winter tours with snowfall fun, cable car rides, and heated hotels for families.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST9Uy851JgAJ14kHE6bImE7Va3i5sJpqMnvQ&s",
      duration: "4–7 Days",
      highlight: "Family Friendly",
    },
    {
      title: "Luxury Winter Retreat",
      desc: "Premium winter experience with luxury resorts, scenic views, snow walks, and personalized services.",
      image:
        "https://magazine.compareretreats.com/wp-content/uploads/2018/09/suvretta-house.jpg",
      duration: "3–5 Days",
      highlight: "Luxury Stay",
    },
  ];

  return (
    <div className="winter-page">
      {/* HERO */}
      <section className="winter-hero">
        <h1>Winter Special Tour Packages</h1>
        <p>
          Snowfall • Skiing • Cozy stays • Magical winter experiences in Kashmir
        </p>
      </section>

      {/* GRID */}
      <section className="winter-grid">
        {winterPackages.map((item, index) => (
          <div className="winter-card" key={index}>
            <div
              className="winter-image"
              style={{ backgroundImage: `url(${item.image})` }}
            ></div>

            <div className="winter-content">
              <span className="winter-tag">{item.highlight}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>

              <div className="winter-meta">
                <span>⏱ {item.duration}</span>
              </div>

              <button>View Package</button>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="winter-cta">
        <h2>Experience Kashmir in Winter</h2>
        <p>
          Share your travel dates and preferences — we’ll plan the perfect snow
          holiday for you.
        </p>
        <button>Get Winter Package Quote</button>
      </section>
    </div>
  );
};

export default Winter;
