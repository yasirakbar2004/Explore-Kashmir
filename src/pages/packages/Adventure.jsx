import React from "react";
import "./packages.css";

const Adventure = () => {
  const adventures = [
    {
      title: "Himalayan Motorcycle Expedition",
      desc: "Ride through high-altitude passes, remote valleys, and raw Himalayan landscapes — perfect for thrill seekers.",
      image:
        "https://financialexpresswpcontent.s3.amazonaws.com/uploads/2019/10/Ryal-enfield-660.jpg",
      duration: "6–8 Days",
      level: "Hard",
    },
    {
      title: "Kashmir Trekking Experience",
      desc: "Guided treks through alpine meadows, glaciers, and hidden lakes with experienced local guides.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN96KiKmbWG9cu3BYMY-CqopbSMAyWAZjjlA&s",
      duration: "4–7 Days",
      level: "Moderate",
    },
    {
      title: "Camping & Bonfire Nights",
      desc: "Sleep under the stars beside rivers and mountains with safe camping, food, and bonfire experiences.",
      image:
        "https://images.stockcake.com/public/9/6/9/969485e1-37ca-4e8c-9fa5-645b487fb67a_large/nighttime-camping-adventure-stockcake.jpg",
      duration: "2–3 Days",
      level: "Easy",
    },
    {
      title: "River Rafting Adventure",
      desc: "White-water rafting with trained instructors and safety equipment — adrenaline guaranteed.",
      image:
        "https://riverraftingkolad.in/wp-content/uploads/2025/02/River-Rafting-in-India.jpg",
      duration: "1 Day",
      level: "Moderate",
    },
  ];

  return (
    <div className="adventure-page">
      {/* HERO */}
      <section className="adventure-hero">
        <h1>Adventure Tour Packages</h1>
        <p>
          High-altitude thrills • Untouched landscapes • Real adventure
          experiences
        </p>
      </section>

      {/* CARDS */}
      <section className="adventure-grid">
        {adventures.map((item, index) => (
          <div className="adventure-card" key={index}>
            <div
              className="adventure-image"
              style={{ backgroundImage: `url(${item.image})` }}
            ></div>

            <div className="adventure-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>

              <div className="adventure-meta">
                <span>⏱ {item.duration}</span>
                <span>⚡ {item.level}</span>
              </div>

              <button>View Details</button>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="adventure-cta">
        <h2>Ready for Your Next Adventure?</h2>
        <p>
          Tell us your travel dates and fitness level — we’ll design the perfect
          adventure for you.
        </p>
        <button>Get Adventure Quote</button>
      </section>
    </div>
  );
};

export default Adventure;
