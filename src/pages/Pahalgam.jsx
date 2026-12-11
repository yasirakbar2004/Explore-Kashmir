import React from "react";
import "./places.css";

const Pahalgam = () => {
  return (
    <div className="pahalgam-page">

      {/* HERO */}
      <section className="pahalgam-hero">
        <div className="hero-content">
          <h1>Pahalgam – Valley of Shepherds</h1>
          <p>
            A serene hill town famous for lush valleys, alpine lakes,
            river adventures, and spiritual heritage.
          </p>
        </div>
      </section>

      {/* ICONIC VALLEYS */}
      <section className="pahalgam-section">
        <h2>🌲 The Three Iconic Valleys</h2>

        <div className="pahalgam-grid">
          <div className="pahalgam-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfZfWBgs_rLuXOZBHFLiHdZddFCC9lKvt89Q&s" alt="Betaab Valley" />
            <h3>Betaab Valley</h3>
            <p>
              Formerly Hajan Valley, renamed after the Bollywood film <em>Betaab</em>.
              Known for emerald meadows, clear streams, and pine forests.
            </p>
          </div>

          <div className="pahalgam-card">
            <img src="https://static2.tripoto.com/media/filter/tst/img/OgData/1490866859_1490802234_fullsizerender.jpg" alt="Aru Valley" />
            <h3>Aru Valley</h3>
            <p>
              Located 12 km from Pahalgam, this peaceful village is a base camp
              for treks like Kolahoi Glacier and perfect for horse rides.
            </p>
          </div>

          <div className="pahalgam-card">
            <img src="https://www.kashmirhills.com/wp-content/uploads/2015/08/Chandanwari-Pahalgam.jpg" alt="Chandanwari" />
            <h3>Chandanwari</h3>
            <p>
              Starting point of the Amarnath Yatra, famous for its snow bridge
              and early-summer snowfall.
            </p>
          </div>
        </div>
      </section>

      {/* ADVENTURE */}
      <section className="pahalgam-section soft-bg">
        <h2>🏔️ Adventure & High-Altitude Spots</h2>

        <div className="pahalgam-grid">
          <div className="pahalgam-card">
            <img src="https://tripxl.com/blog/wp-content/uploads/2024/08/Baisaran-Valley-OG-Photo.jpg" alt="Baisaran Valley" />
            <h3>Baisaran Valley (Mini Switzerland)</h3>
            <p>
              A hilltop meadow surrounded by pine forests. Called Mini Switzerland
              due to its striking resemblance to the Swiss Alps.
            </p>
          </div>

          <div className="pahalgam-card">
            <img src="https://ssttourskashmir.com/wp-content/uploads/2024/06/3wvlgmgmhd0.jpg" alt="Tulian Lake" />
            <h3>Tulian Lake</h3>
            <p>
              A high-altitude turquoise lake at 3,684 meters that remains frozen
              for most of the year. Accessible via trek or pony ride.
            </p>
          </div>

          <div className="pahalgam-card">
            <img src="https://topclassholidays.com/wp-content/uploads/2024/10/kolahoi-glacier-trek.jpg" alt="Kolahoi Glacier" />
            <h3>Kolahoi Glacier</h3>
            <p>
              Known as the “Goddess of Light,” it is the largest glacier in Kashmir
              and the source of the Lidder River.
            </p>
          </div>
        </div>
      </section>

      {/* RIVER & LEISURE */}
      <section className="pahalgam-section">
        <h2>🌊 Riverside & Leisure</h2>

        <div className="pahalgam-grid">
          <div className="pahalgam-card">
            <img src="https://www.shutterstock.com/shutterstock/photos/2328084393/display_1500/stock-photo-lidder-river-view-at-betaab-valley-pahalgam-kashmir-2328084393.jpg" alt="Lidder River" />
            <h3>Lidder River</h3>
            <p>
              The lifeline of Pahalgam. Enjoy rafting, trout fishing (with permit),
              or peaceful picnics by the riverbank.
            </p>
          </div>

          <div className="pahalgam-card">
            <img src="https://content.jdmagicbox.com/comp/anantnag/c8/9999p1932.1932.181230065450.u8c8/catalogue/lidder-valley-golf-course-anantnag-golf-clubs-ml9mixkod6.jpg" alt="Pahalgam Golf Course" />
            <h3>Pahalgam Golf Course</h3>
            <p>
              An 18-hole golf course set against mountains. A visual delight even
              for non-golfers.
            </p>
          </div>

          <div className="pahalgam-card">
            <img src="https://thehome2.com/wp-content/uploads/2021/03/lidder-amusement-park-sightseeing-in-kashmir.jpg" alt="Lidder Amusement Park" />
            <h3>Lidder Amusement Park</h3>
            <p>
              Perfect for families and children, offering rides and paddle boats
              with scenic views.
            </p>
          </div>
        </div>
      </section>

      {/* HERITAGE */}
      <section className="pahalgam-section soft-bg">
        <h2>🏛️ Heritage & Spiritual Sites</h2>

        <div className="pahalgam-grid">
          <div className="pahalgam-card">
            <img src="https://static.toiimg.com/thumb/49893630.cms?resizemode=75&width=1200&height=900" alt="Mamleshwar Temple" />
            <h3>Mamleshwar Temple</h3>
            <p>
              A 12th-century stone temple dedicated to Lord Shiva, located peacefully
              on the banks of the Lidder River.
            </p>
          </div>

          <div className="pahalgam-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyxtTwMSEpJePCOPa4Ilr1f_Vwov0ItYJCag&s" alt="Aishmuqam Shrine" />
            <h3>Aishmuqam Shrine</h3>
            <p>
              A revered Sufi shrine carved into a hill, globally known after being
              featured in the movie <em>Bajrangi Bhaijaan</em>.
            </p>
          </div>

          <div className="pahalgam-card">
            <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgAJMa_3l5_rHsMQJPwLO_-1b6EPu0NRQ1iwLEZsZsPcxbthdbOlZ36cE4M3ueEcdzRoYv-TFMPhAPaipvpBVNjN2VFkDrWDhYktMtUF6ob-bzeIa1BEWrYeu10uExBzBT6qluCEas0bhcT/w1200-h630-p-k-no-nu/Martand+Temple+1.jpg" alt="Martand Sun Temple" />
            <h3>Martand Sun Temple</h3>
            <p>
              Majestic 8th-century ruins and one of India’s finest archaeological
              heritage sites, located a short drive away.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Pahalgam;
