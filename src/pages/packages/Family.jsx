import React from "react";
import "./packages.css";

const Family = () => {
  const sections = [
    {
      title: "Srinagar – Heart of Kashmir",
      desc: "Enjoy peaceful Shikara rides on Dal Lake, Mughal Gardens, and a relaxing stay in traditional houseboats — perfect for families with kids and elders.",
      image: "https://www.kashmironline.com/blog/wp-content/uploads/2022/11/chashme-shahi-1024x683.jpg",
    },
    {
      title: "Gulmarg – Snow & Meadows",
      desc: "Snow play, gondola rides, and open meadows that children love. Safe, scenic, and unforgettable for family memories.",
      image: "https://slothbearholidays.com/wp-content/uploads/2025/05/Gulmarg-Valley-Picture-by-SlothBear-Holidays.webp",
    },
    {
      title: "Pahalgam – Rivers & Valleys",
      desc: "Relax beside rivers, enjoy pony rides, and walk through pine forests at a comfortable pace suitable for the whole family.",
      image: "https://feetpin.wordpress.com/wp-content/uploads/2018/09/image80.jpeg?w=1400",
    },
    {
      title: "Doodhpathri – Picnic Paradise",
      desc: "Wide green meadows and milky-white streams make Doodhpathri the best picnic destination for families.",
      image: "https://roameoo.com/wp-content/uploads/2025/05/dood3-Doodhpathri-edited.jpg",
    },
    {
      title: "Tulip Garden & Mughal Gardens",
      desc: "Asia’s largest Tulip Garden and historic Mughal Gardens offer colorful, relaxed sightseeing experiences loved by all ages.",
      image: "https://tripmore.in/wp-content/uploads/2024/02/Tulip-Garden-Tickets-1.jpg",
    },
    {
      title: "Verinag & Kokernag",
      desc: "Historic springs, waterfalls, and beautifully maintained gardens — calm, safe, and ideal for elders and kids.",
      image: "https://chalbanjare.com/crm/sys_images/Verinag_Spring1764924220.webp",
    },
  ];

  return (
    <div className="family-story">
      {/* PAGE INTRO */}
      <section className="story-hero">
        <h1>Family Tour Packages – Kashmir</h1>
        <p>
          Comfortable • Safe • Relaxed • Kid & Elder Friendly  
          <br />
          A perfect Kashmir holiday for the whole family.
        </p>
      </section>

      {/* STORY SECTIONS */}
      {sections.map((item, index) => (
        <section
          className={`story-section ${index % 2 === 0 ? "left" : "right"}`}
          style={{ backgroundImage: `url(${item.image})` }}
          key={index}
        >
          <div className="story-overlay">
            <div className="story-content">
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="family-story-cta">
        <h2>Plan a Stress-Free Family Holiday</h2>
        <p>
          Share your travel dates and family size — we’ll take care of everything.
        </p>
        <button>Get Family Package Quote</button>
      </section>
    </div>
  );
};

export default Family;
