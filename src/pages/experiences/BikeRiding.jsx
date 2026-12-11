import React from "react";
import "./All.css";

const BikeRiding = () => {
  const rides = [
    {
      id: "01",
      title: "The Frontier Ride",
      subtitle: "Srinagar to Gurez Valley",
      image: "https://vargiskhan.com/log/wp-content/uploads/2018/11/vargis-khan-4-2.jpg",
      route: "Srinagar → Bandipora → Razdan Pass → Dawar (Gurez)",
      distance: "~130 km (6–7 hours)",
      ride:
        "A challenging ride with smooth highways mixed with rugged mountain roads while climbing Razdan Pass (3,505 m).",
      highlight:
        "Riding along the Kishanganga River under Habba Khatoon Peak.",
    },
    {
      id: "02",
      title: "The Smooth Ascent",
      subtitle: "Srinagar to Sinthan Top",
      image: "https://www.kashmirhills.com/wp-content/uploads/2024/05/Attraction-of-Sinthan-Top-KAshmirhills.com-3.jpg",
      route: "Srinagar → Anantnag → Kokernag → Daksum → Sinthan Top",
      distance: "~130 km (4–5 hours)",
      ride:
        "Perfect tarmac through pine forests with long, flowing curves ideal for cruisers and sports bikes.",
      highlight:
        "360° views at Sinthan Top (3,748 m) with snow even in July.",
    },
    {
      id: "03",
      title: "The Thrill Seeker’s Pass",
      subtitle: "Srinagar to Zojila Pass",
      image: "http://images.tribuneindia.com/cms/gall_content/2017/6/2017_6$largeimg03_Saturday_2017_231859599gallery.jpg",
      route: "Srinagar → Ganderbal → Sonamarg → Zojila Pass",
      distance: "~100 km (3–4 hours)",
      ride:
        "After Sonamarg, the road turns narrow, rocky, and raw—testing every rider’s skill.",
      highlight:
        "Zero Point with glaciers and freezing temperatures in summer.",
    },
    {
      id: "04",
      title: "The Historical Trail",
      subtitle: "The Mughal Road",
      image: "https://preview.redd.it/did-jammu-to-srinagar-via-route-which-not-many-any-bikers-v0-5r06vzj68k6b1.jpg?width=1080&crop=smart&auto=webp&s=9ef930c2749cb7110752d4e786949d9f9b0352d9",
      route: "Srinagar → Shopian → Peer Ki Gali → Bafliaz",
      distance: "~90 km (3 hours)",
      ride:
        "A scenic climb through apple orchards and the Pir Panjal range.",
      highlight:
        "Peer Ki Gali (3,485 m) with Mughal-era rest houses.",
    },
    {
      id: "05",
      title: "The Hidden Meadow",
      subtitle: "Srinagar to Bangus Valley",
      image: "https://himalayanrider.com/wp-content/uploads/2024/09/1532338177_dsc_0500.jpg.webp",
      route: "Srinagar → Sopore → Kupwara → Chowkibal → Bangus",
      distance: "~128 km (5–6 hours)",
      ride:
        "Rural roads through traditional villages and cedar forests.",
      highlight:
        "Big Bangus meadow—vast, silent, and untouched.",
    },
    {
      id: "06",
      title: "The Valley of Silence",
      subtitle: "Srinagar to Warwan Valley",
      image: "https://static.justwravel.com/images/cgnfe1hd/production/a7fa5c6dacbf241613b33e0b957ee53ac3fc3e93-3936x2624.jpg?fm=webp",
      route: "Srinagar → Anantnag → Vailoo → Margan Top → Inshan",
      distance: "~140 km (7–8 hours)",
      ride:
        "One of the toughest rides—loose gravel, snowmelt, and high altitude.",
      highlight:
        "Descending into Warwan Valley with no mobile network and ancient villages.",
    },
  ];

  return (
    <div className="bike-timeline-wrapper">
      <div className="container">
        <h1 className="bike-main-title">Bike Riding in Kashmir</h1>
        <p className="bike-main-subtitle">
          Epic Himalayan road journeys for riders who chase adventure, silence,
          and altitude.
        </p>

        {rides.map((ride) => (
          <div className="timeline-item" key={ride.id}>
            <div className="timeline-left">
              <span className="timeline-number">{ride.id}</span>
              <span className="timeline-line"></span>
            </div>

            <div className="timeline-right">
              <img src={ride.image} alt={ride.title} />
              <h2>{ride.title}</h2>
              <h4>{ride.subtitle}</h4>

              <p><strong>Route:</strong> {ride.route}</p>
              <p><strong>Distance:</strong> {ride.distance}</p>
              <p><strong>The Ride:</strong> {ride.ride}</p>
              <p className="timeline-highlight">
                <strong>Top Highlight:</strong> {ride.highlight}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BikeRiding;
