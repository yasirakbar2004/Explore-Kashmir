import React from "react";
import "./All.css";

const Lakes = () => {
  const lakes = [
    {
      name: "Gangabal & Nundkol",
      title: "The Twin Jewels",
      image: "https://www.kashmironline.com/blog/wp-content/uploads/2023/10/48562-1.jpg",
      location: "Foot of Mt. Harmukh, Ganderbal",
      vibe: "Sacred deep-blue lakes beneath Harmukh Glacier",
      trek: "13 km steep trek from Naranag via pine forests & Butsher ridge",
      info: "Difficulty: Moderate | Duration: 2 Days",
    },
    {
      name: "Tarsar & Marsar",
      title: "The Almond Lakes",
      image: "https://www.kashmironline.com/blog/wp-content/uploads/2024/11/06c4d5ee-c026-48a7-9258-ed41c1b6b051_TarsarMarsar_TM_KishanHarwalkar_Tarsarlake.webp",
      location: "Upper Aru Valley, Pahalgam",
      vibe: "Turquoise alpine lakes with lakeside camping",
      trek: "48 km loop via Lidderwat & Shekwas meadows",
      info: "Difficulty: Moderate | Duration: 6–7 Days",
    },
    {
      name: "Kolahoi Glacier",
      title: "The Goddess of Light",
      image: "https://dq1q7qkthxkc0.cloudfront.net/UpdatedMedia/651cc57e-4070-48b5-8950-c0ef18a6eae6.webp",
      location: "Beyond Aru Valley",
      vibe: "Largest glacier of Kashmir, source of Lidder & Jhelum",
      trek: "42 km round trek via Satlanjan & Dudhsar Lake",
      info: "Difficulty: Moderate–Hard | Duration: 5 Days",
    },
    {
      name: "Gadsar Lake",
      title: "The Lake of Flowers",
      image: "https://brownchinarkashmir.com/wp-content/uploads/2024/11/gadsar_lake_brown_chinar_kashmir.webp",
      location: "Gadsar Valley (KGL Trek)",
      vibe: "Floating icebergs and wildflower meadows",
      trek: "Cross Gadsar Pass (4,190 m), highest KGL point",
      info: "Difficulty: Hard | Duration: 7-Day Circuit",
    },
    {
      name: "Vishansar & Krishansar",
      title: "The Alpine Twins",
      image: "https://www.jktdc.co.in/img/places/vishan.jpg",
      location: "Near Nichnai Pass, Sonamarg",
      vibe: "Mirror-like lakes famous for trout fishing",
      trek: "12 km from Nichnai campsite",
      info: "Difficulty: Moderate | Duration: 3 Days",
    },
    {
      name: "Tulian Lake",
      title: "The Heart Lake",
      image: "https://www.supertrekkers.in/wp-content/uploads/2024/04/tulian-lake-pahalgam.jpg",
      location: "High above Pahalgam",
      vibe: "Heart-shaped turquoise lake among jagged peaks",
      trek: "16 km steep climb (pony till mid-point)",
      info: "Difficulty: Moderate (Steep) | Duration: 1–2 Days",
    },
    {
      name: "Kausar Nag",
      title: "The High Glacier Lake",
      image: "https://www.kashmirtreks.com/wp-content/uploads/2023/02/Kounsarnag-Lake9.webp",
      location: "Pir Panjal Range, Kulgam",
      vibe: "Ultra-clear oligotrophic lake nearly 3 km long",
      trek: "36 km via Kungwattan & Mahinag",
      info: "Difficulty: Moderate | Duration: 3–4 Days",
    },
    {
      name: "Thajiwas Glacier",
      title: "The Easy Access",
      image: "https://www.indiatravelblog.net/wp-content/uploads/2023/01/Thajiwas-Glacier.jpg",
      location: "Sonamarg",
      vibe: "Family-friendly glacier experience",
      trek: "3 km walk or 15-minute pony ride",
      info: "Difficulty: Very Easy | Duration: 3–4 Hours",
    },
    {
      name: "Sheshnag Lake",
      title: "The Mythological Blue",
      image: "https://chalbanjare.com/crm/sys_images/Sheshnag_Lake1764924337.webp",
      location: "Amarnath Yatra Route",
      vibe: "Deep-blue sacred lake named after King of Snakes",
      trek: "12 km climb from Chandanwari",
      info: "Difficulty: Moderate | Duration: 1–2 Days",
    },
    {
      name: "Satsar Lakes",
      title: "The Seven Lakes",
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/45/22/b7/amazing-view-of-gadsar.jpg?w=700&h=400&s=1",
      location: "Between Gadsar & Gangabal",
      vibe: "Seven interconnected alpine lakes",
      trek: "Accessible only during Great Lakes Trek",
      info: "Difficulty: Hard | Duration: 7-Day Circuit",
    },
  ];

  return (
    <div className="lakes-wrapper">
      <div className="container">
        <h1 className="lakes-title">Lakes & Glaciers of Kashmir</h1>
        <p className="lakes-subtitle">
          Explore sacred lakes, hidden alpine waters, and ancient glaciers
          scattered across the Himalayas.
        </p>

        <div className="lakes-grid">
          {lakes.map((lake, index) => (
            <div className="lake-card" key={index}>
              <img src={lake.image} alt={lake.name} />
              <div className="lake-content">
                <span className="lake-tag">{lake.title}</span>
                <h3>{lake.name}</h3>
                <p className="lake-location">{lake.location}</p>
                <p><strong>Vibe:</strong> {lake.vibe}</p>
                <p><strong>Trek:</strong> {lake.trek}</p>
                <p className="lake-info">{lake.info}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Lakes;
