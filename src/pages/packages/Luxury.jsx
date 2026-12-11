import React from "react";
import "./packages.css";

const Luxury = () => {
  const luxuryPackages = [
    {
      title: "Royal Kashmir Luxury Escape",
      image:
        "https://brownchinarkashmir.com/wp-content/uploads/2024/11/Kashmir_Luxury_Tour_Packages_brown_chinar_kashmir.webp",
      duration: "5 Nights / 6 Days",
      price: "Starting from ₹49,999 / person",
      features: [
        "5-star luxury hotels & resorts",
        "Private chauffeur-driven car",
        "Premium houseboat stay",
        "Personal travel concierge",
        "Private sightseeing tours",
      ],
    },
    {
      title: "Ultra Luxury Honeymoon in Kashmir",
      image:
        "data:image/jpeg;base64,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",
      duration: "4 Nights / 5 Days",
      price: "Starting from ₹59,999 / couple",
      features: [
        "Luxury candlelight dinners",
        "Private shikara with decoration",
        "Jacuzzi & mountain-view suites",
        "Personalized surprises",
        "Airport VIP transfers",
      ],
    },
  ];

  return (
    <div className="luxury-page">
      {/* HERO */}
      <section className="luxury-hero">
        <h1>Luxury Kashmir Packages</h1>
        <p>
          Indulge in the finest experiences Kashmir has to offer — crafted for
          travelers who expect nothing but the best.
        </p>
      </section>

      {/* PACKAGES */}
      <section className="luxury-section">
        {luxuryPackages.map((pkg, index) => (
          <div className="luxury-card" key={index}>
            <div
              className="luxury-image"
              style={{ backgroundImage: `url(${pkg.image})` }}
            ></div>

            <div className="luxury-content">
              <h2>{pkg.title}</h2>
              <p className="luxury-duration">{pkg.duration}</p>
              <p className="luxury-price">{pkg.price}</p>

              <ul>
                {pkg.features.map((item, i) => (
                  <li key={i}>✦ {item}</li>
                ))}
              </ul>

              <button>Request Luxury Quote</button>
            </div>
          </div>
        ))}
      </section>

      {/* FACILITIES */}
      <section className="luxury-facilities">
        <h2>Premium Facilities Included</h2>
        <div className="luxury-facility-grid">
          <div>✔ 5-Star Hotels & Resorts</div>
          <div>✔ Private Chauffeur & Luxury Cars</div>
          <div>✔ Exclusive Houseboats</div>
          <div>✔ Personalized Travel Concierge</div>
          <div>✔ Private Sightseeing Tours</div>
          <div>✔ Fine-Dining Experiences</div>
          <div>✔ VIP Airport Transfers</div>
          <div>✔ Spa, Wellness & Jacuzzi Suites</div>
          <div>✔ 24/7 Dedicated Support</div>
          <div>✔ Custom Itineraries</div>
        </div>
      </section>

      {/* CTA */}
     
    </div>
  );
};

export default Luxury;
