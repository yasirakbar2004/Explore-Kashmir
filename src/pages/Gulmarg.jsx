import React from "react";
import "./places.css";

const Gulmarg = () => {
  return (
    <div className="gulmarg-page">

      {/* HERO */}
      <section className="gulmarg-hero">
        <div className="hero-overlay">
          <h1>Gulmarg – The Meadow of Flowers</h1>
          <p>
            A world-famous hill resort known for snow adventures, scenic beauty,
            alpine lakes, and heritage landmarks.
          </p>
        </div>
      </section>

      {/* ADVENTURE */}
      <section className="gulmarg-section">
        <h2>❄️ Adventure & Highlights</h2>

        <div className="gulmarg-block left">
          <img src="https://topclassholidays.com/wp-content/uploads/2024/03/Gulmarg-gondola-the-highest-cable-car-in-the-world.jpeg" alt="Gulmarg Gondola" />
          <div className="content">
            <h3>Gulmarg Gondola</h3>
            <p>
              One of the highest and longest cable cars in the world.
              <br /><br />
              <strong>Phase 1:</strong> Takes you to Kongdori Station, ideal for
              beginners and snow play.
              <br />
              <strong>Phase 2:</strong> Takes you to Apharwat Peak, offering
              breathtaking views of the Himalayas and even the LOC on clear days.
            </p>
          </div>
        </div>

        <div className="gulmarg-block right">
          <img src="https://resources.thomascook.in/images/holidays/sightSeeing/Apharwat_Peak_Gulmarg.jpg" alt="Apharwat Peak" />
          <div className="content">
            <h3>Apharwat Peak</h3>
            <p>
              A paradise for skiers and snowboarders. Even non-skiers love the
              panoramic views of snow-covered Himalayan peaks.
            </p>
          </div>
        </div>

        <div className="gulmarg-block left">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk_8uNxq0cSwpg7RnSFnpe9gEU1MvTow_SVw&s" alt="Alpather Lake" />
          <div className="content">
            <h3>Alpather Lake (Frozen Lake)</h3>
            <p>
              Located at the foot of Apharwat Peak, this high-altitude lake remains
              frozen for most of the year. Reachable via Phase 2 Gondola and a short trek.
            </p>
          </div>
        </div>

        <div className="gulmarg-block right">
          <img src="https://brownchinarkashmir.com/wp-content/uploads/2024/11/khilanmarg_brown_chinar_kashmir.webp" alt="Khilanmarg" />
          <div className="content">
            <h3>Khilanmarg</h3>
            <p>
              A scenic valley offering spectacular views of surrounding peaks,
              including Nanga Parbat. Popular for a 6 km walk or pony ride.
            </p>
          </div>
        </div>
      </section>

      {/* NATURE */}
      <section className="gulmarg-section light">
        <h2>🌿 Nature & Leisure</h2>

        <div className="gulmarg-block left">
          <img src="https://charzanholidays.com/wp-content/uploads/2025/01/Strawberry-Valley-in-Gulmarg_charzan_holidays-1-300x300.jpg" alt="Strawberry Valley" />
          <div className="content">
            <h3>Strawberry Valley</h3>
            <p>
              A hidden gem filled with lush green meadows and wild strawberries.
              Best visited during summer (April to September).
            </p>
          </div>
        </div>

        <div className="gulmarg-block right">
          <img src="https://www.kashmirhills.com/wp-content/uploads/2015/02/Golf-Course-Gulmarg-2.jpg" alt="Gulmarg Golf Course" />
          <div className="content">
            <h3>Gulmarg Golf Course</h3>
            <p>
              One of the highest 18-hole golf courses in the world. Even non-golfers
              love walking through its scenic greens.
            </p>
          </div>
        </div>

        <div className="gulmarg-block left">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuyXbNsnQIE4g6J7pfcmQTQgXsK_eVKIV2Og&s" alt="Drung Waterfall" />
          <div className="content">
            <h3>Drung Waterfall</h3>
            <p>
              Located near Tangmarg, this waterfall freezes in winter,
              forming a stunning natural ice wall.
            </p>
          </div>
        </div>

        <div className="gulmarg-block right">
          <img src="https://backpackersunited.in/_next/image?url=https%3A%2F%2Fbpu-images-v1.s3.eu-north-1.amazonaws.com%2Fuploads%2F1719992838553_11350588926_3968bd4f6a_b.jpg&w=1920&q=75" alt="Gulmarg Biosphere Reserve" />
          <div className="content">
            <h3>Gulmarg Biosphere Reserve</h3>
            <p>
              Home to rare wildlife such as the Musk Deer, Himalayan Brown Bear,
              and Leopard — a must for nature lovers.
            </p>
          </div>
        </div>
      </section>

      {/* HERITAGE */}
      <section className="gulmarg-section">
        <h2>🏛️ Heritage & Spiritual Sites</h2>

        <div className="gulmarg-block left">
          <img src="data:image/jpeg;base64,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" alt="Maharani Temple" />
          <div className="content">
            <h3>Maharani Temple (Rani Temple)</h3>
            <p>
              Built in 1915, this red-roofed temple dedicated to Lord Shiva
              sits on a hillock and is visible from almost anywhere in Gulmarg.
            </p>
          </div>
        </div>

        <div className="gulmarg-block right">
          <img src="https://preview.redd.it/st-marys-church-gulmarg-kashmir-1080-1348-v0-k9a8aqvgse491.jpg?auto=webp&s=4a4fb52278ae410b25dda6a31f27ec78cd82789b" alt="St Mary's Church" />
          <div className="content">
            <h3>St. Mary’s Church</h3>
            <p>
              A 100-year-old Victorian-style church with stone walls and a green roof.
              Looks magical when covered in snow.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Gulmarg;
