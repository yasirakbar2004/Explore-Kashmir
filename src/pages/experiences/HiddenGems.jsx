import React from "react";
import "./All.css";

const HiddenGems = () => {
  const gems = [
    {
      title: "Warwan Valley",
      tag: "The Forgotten Frontier",
      image: "https://brownchinarkashmir.com/wp-content/uploads/2025/03/Warwan-Valley_brown_chinar_kashmir.webp",
      about:
        "The most isolated valley in Kashmir, acting as a gateway between the lush green valley and the cold desert of Ladakh.",
      points: [
        "Distance: ~140 km from Srinagar (via Margan Top – 14,000 ft)",
        "Altitude: 2,130 m to 4,400 m (Lomvilad Pass)",
        "Best Time: July – September (Closed 7 months)",
        "Difficulty: Difficult (High pass & glacier crossing)",
        "Zero mobile network – complete digital detox",
        "Ancient Gujjar-Bakharwal culture & wooden houses",
      ],
    },
    {
      title: "Tosamaidan",
      tag: "The King of Meadows",
      image: "https://dialkashmir.com/blog/wp-content/uploads/2016/02/10419555_1582602345339550_5176839543976903113_n-900x509.jpg",
      about:
        "The largest meadow in Kashmir Valley, reopened after decades of restricted military use.",
      points: [
        "Distance: ~55 km from Srinagar",
        "Altitude: ~3,170 m",
        "Best Time: June – October",
        "Difficulty: Easy to Moderate",
        "65 sq km endless grasslands",
        "Historic Mughal & trade route to Poonch",
        "Famous mid-summer pink wildflower bloom",
      ],
    },
    {
      title: "Bangus Valley",
      tag: "The Untouched Paradise",
      image: "https://utsav.gov.in/public/uploads/event_cover_image/event_591/16594356581794110725.jpg",
      about:
        "A pristine ecological valley in North Kashmir near the Line of Control, untouched by mass tourism.",
      points: [
        "Distance: ~128 km via Kupwara/Handwara",
        "Altitude: ~3,000 m",
        "Best Time: May – October",
        "Difficulty: Easy",
        "Divided into Bodh Bangus & Lokut Bangus",
        "Rare Himalayan birds & medicinal plants",
        "Peaceful due to restricted border location",
      ],
    },
    {
      title: "Branwar (Haijjan)",
      tag: "The Doodh Ganga Gateway",
      image: "https://c.ndtvimg.com/2025-04/i2p0s7hg_pahalgamkashmir_625x300_23_April_25.jpg",
      about:
        "A calm, forest-rich hidden village in Budgam, ideal for short hikes and nature walks.",
      points: [
        "Distance: ~45 km from Srinagar",
        "Altitude: 2,000 m – 3,000 m",
        "Best Time: May – October",
        "Difficulty: Easy",
        "20-minute walk to the Doodh Ganga river",
        "Trek route connecting to Yousmarg",
        "Branwar Hydroelectric project nearby",
      ],
    },
    {
      title: "Googaldoro",
      tag: "The Shepherd’s Secret",
      image: "https://vargiskhan.com/log/wp-content/uploads/2022/04/doodhpathri-3.jpg",
      about:
        "A high-altitude ridge offering the best panoramic view of Mt. Tatakooti in the Pir Panjal range.",
      points: [
        "Distance: ~50 km from Srinagar",
        "Altitude: ~3,200 m",
        "Best Time: June – September",
        "Difficulty: Moderate (steep forest ascent)",
        "Best viewpoint of Mt. Tatakooti (4,750 m)",
        "Traditional shepherd huts (Kothas)",
        "Crystal-clear glacier-fed streams",
      ],
    },
    {
      title: "Diskhal",
      tag: "The Top of Doodhpathri",
      image: "https://charzanholidays.com/wp-content/uploads/2024/08/A_bench_with_scenic_view_Doodhpathri_southwest_Jammu_Kashmir_India_charzan_holidays-1536x1536.jpg",
      about:
        "The highest ridge above Doodhpathri where forests end and alpine views begin.",
      points: [
        "Distance: 55 km drive + 10 km trek",
        "Altitude: ~3,230 m",
        "Best Time: June – September",
        "Difficulty: Moderate (3-hour steep climb)",
        "Ridge walk with forests & snowy peaks",
        "Gateway to the Ashtar Glacier",
        "Preferred camping spot for pro trekkers",
      ],
    },
  ];

  return (
    <div className="hidden-wrapper">
      <div className="container">
        <h1 className="hidden-title">Hidden Gems of Kashmir</h1>
        <p className="hidden-subtitle">
          Forgotten valleys, secret meadows, and untouched landscapes beyond
          mainstream tourism.
        </p>

        {gems.map((gem, index) => (
          <div className="hidden-section" key={index}>
            <div className="hidden-image">
              <img src={gem.image} alt={gem.title} />
            </div>

            <div className="hidden-content">
              <span className="hidden-tag">{gem.tag}</span>
              <h2>{gem.title}</h2>
              <p className="hidden-about">{gem.about}</p>

              <ul>
                {gem.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HiddenGems;
