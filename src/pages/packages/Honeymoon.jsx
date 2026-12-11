import React from "react";
import "./packages.css";

const Honeymoon = () => {
  const destinations = [
    {
      name: "Srinagar & Dal Lake",
      desc: "Private Shikara rides, luxury houseboat stay, and sunset views.",
      image: "https://charzanholidays.com/wp-content/uploads/2024/08/houseboats-in-srinagar.jpg",
    },
    {
      name: "Gulmarg",
      desc: "Snow romance, gondola rides, and cozy mountain resorts.",
      image: "https://www.incredibleindia.gov.in/content/dam/incredible-india/images/trips/jammu-and-kashmir/srinagar/gulmarg-serenity-escape/gulmarg-meadows-srinagar-tri-iter-day1.jpg",
    },
    {
      name: "Pahalgam",
      desc: "Pine forests, riverside walks, and peaceful valleys.",
      image: "https://assets.cntraveller.in/photos/60ba1148a1a415b43b10b8a0/master/pass/Getaways-Lead.jpg",
    },
    {
      name: "Sonamarg",
      desc: "Meadows, glaciers, and breathtaking Himalayan views.",
      image: "https://thetasteoftrip.com/wp-content/uploads/2024/06/IMG20210721190423-scaled.jpg",
    },
      {
      name: "Doodhpathri",
      desc: "Meadows,Water, and breathtaking Himalayan views.",
      image: "https://brownchinarkashmir.com/wp-content/uploads/2025/05/Is-it-safe-to-visit-Doodhpathri_brown_chinar_kashmir.webp",
    },
      {
      name: "Yusmarg",
      desc: "Meadows, Flowers, and breathtaking Himalayan views.",
      image: "https://brownchinarkashmir.com/wp-content/uploads/2025/05/How-to-Reach-Yousmarg-from-Srinagar_brown_chinar_kashmir.webp",
    },
  ];

  return (
    <div className="honeymoon-wrapper">
      {/* HERO */}
      <section className="honeymoon-hero">
        <div className="hero-overlay">
          <h1>Kashmir Honeymoon Packages</h1>
          <p>
            Celebrate love in paradise with romantic stays, scenic views, and
            unforgettable moments.
          </p>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="honeymoon-highlights container">
        <h2>Why Choose Kashmir for Your Honeymoon?</h2>
        <div className="highlight-grid">
          <div>💖 Romantic Houseboat Stays</div>
          <div>❄️ Snow Experiences & Gondola Rides</div>
          <div>🌄 Scenic Valleys & Private Sightseeing</div>
          <div>🍽️ Candlelight Dinners & Special Decor</div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="honeymoon-destinations container">
        <h2>Top Honeymoon Destinations</h2>

        <div className="destination-grid">
          {destinations.map((place, index) => (
            <div className="destination-card" key={index}>
              <img src={place.image} alt={place.name} />
              <div className="destination-info">
                <h3>{place.name}</h3>
                <p>{place.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ITINERARY */}
      <section className="honeymoon-itinerary">
        <div className="container">
          <h2>Sample 6-Day Honeymoon Itinerary</h2>

          <ul className="itinerary-list">
            <li><strong>Day 1:</strong> Arrival in Srinagar – Houseboat stay</li>
            <li><strong>Day 2:</strong> Dal Lake Shikara & Mughal Gardens</li>
            <li><strong>Day 3:</strong> Gulmarg sightseeing & Gondola ride</li>
            <li><strong>Day 4:</strong> Pahalgam valleys & river walks</li>
            <li><strong>Day 5:</strong> Sonamarg glacier views</li>
            <li><strong>Day 6:</strong> Departure with memories</li>
          </ul>
        </div>
      </section>

      {/* INCLUSIONS */}
    

      {/* CTA */}
      <section className="honeymoon-cta">
        <h2>Plan Your Dream Honeymoon</h2>
        <p>
          Customize your honeymoon package as per your budget, travel dates,
          and preferences.
        </p>
        <button>Customize Honeymoon Package</button>
      </section>
    </div>
  );
};

export default Honeymoon;
