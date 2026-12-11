import React from "react";
import "./places.css";

const spots = [
  {
    title: "Floating Vegetable Market",
    img: "https://www.kashmironline.com/blog/wp-content/uploads/2023/01/20230315-215933_ouhxzv.jpg",
    desc: "A world-famous sunrise market where traders sell fresh produce from Shikaras. Vibrant, colorful, and highly photogenic.",
    info: "Best Time: 5 AM – 7 AM",
  },
  {
    title: "Char Chinar Island",
    img: "https://holidays.tripfactory.com/blogs/wp-content/uploads/sites/6/2024/06/Char-Chinar.webp",
    desc: "A beautiful island marked by four majestic Chinar trees, perfect for peaceful photography stops.",
    info: "Best For: Mid-lake photo spot",
  },
  {
    title: "Meena Bazaar Floating Market",
    img: "https://im.rediff.com/getahead/2023/may/29floating-market2.jpg",
    desc: "A unique floating market selling pashmina shawls, saffron, jewelry, and handicrafts directly from boats.",
    info: "Tip: Bargain for best prices",
  },
  {
    title: "Mughal Gardens",
    img: "https://travelsolution.dukekashmirtravels.com/sphoto/161/mughal-gardens-in-kashmir.jpg",
    desc: "Historic waterfront gardens including Nishat Bagh and Shalimar Bagh, famous for terraced Mughal landscaping.",
    info: "Best Access: Shikara ride",
  },
  {
    title: "Hazratbal Shrine",
    img: "https://s7ap1.scene7.com/is/image/incredibleindia/hazratbal-mosque-srinagar-jammu--kashmir-1-musthead-hero?qlt=82&ts=1726816336890",
    desc: "A sacred white marble shrine whose reflection on Dal Lake during sunset is breathtaking.",
    info: "Best Time: Sunset view",
  },
];

const DalLake = () => {
  return (
    <div className="dal-container">

      <h1>Dal Lake – Top Attractions</h1>
      <p className="subtitle">
        Experience the beauty, culture, and floating life of Kashmir’s most famous lake.
      </p>

      <div className="feature-list">
        {spots.map((spot, index) => (
          <div className="feature-card" key={index}>
            <img src={spot.img} alt={spot.title} />

            <div className="feature-text">
              <h2>{spot.title}</h2>
              <p>{spot.desc}</p>
              <span>{spot.info}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default DalLake;
