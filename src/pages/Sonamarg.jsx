import React from "react";
import "./places.css";

const Sonamarg = () => {
  return (
    <div className="sonamarg-page">

      <h1 className="sonamarg-title">Sonamarg – Places to Explore</h1>
      <p className="sonamarg-subtitle">
        Discover glaciers, rivers, trekking lakes, and hidden gems of the
        "Meadow of Gold".
      </p>

      {/* GLACIERS */}
      <section className="sonamarg-section">
        <h2>❄️ Glaciers & Passes</h2>

        <div className="sonamarg-grid">
          <div className="sonamarg-card">
            <img src="https://i0.wp.com/travelshoebum.com/wp-content/uploads/2017/04/dsc_9607.jpg?resize=1200%2C718&ssl=1" />
            <h3>Thajiwas Glacier</h3>
            <p>
              Covered in snow year-round and reachable via a short trek or pony ride.
              Ideal for sledding and snow play even in summer.
            </p>
          </div>

          <div className="sonamarg-card">
            <img src="https://gtcholidays.com/wp-content/uploads/2023/09/jk-sonmarg-zojilla-pass-01.jpg?w=750" />
            <h3>Zoji La Pass</h3>
            <p>
              One of the world’s most thrilling mountain passes connecting
              Kashmir to Ladakh.
            </p>
          </div>

          <div className="sonamarg-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9G_T5UoI_EaTCXQVOfwDK1O1zp0tuOx57Sg&s" />
            <h3>Zero Point</h3>
            <p>
              High-altitude snow zone offering skiing, snow biking, and rugged
              Himalayan views.
            </p>
          </div>
        </div>
      </section>

      {/* RIVERS */}
      <section className="sonamarg-section">
        <h2>🛶 Rivers & Valleys</h2>

        <div className="sonamarg-grid">
          <div className="sonamarg-card">
            <img src="https://media3.thrillophilia.com/filestore/juyxdmjf27kscvylh691bh35p8z2_14202752972_2438e0e2cc_b.jpg?w=400&dpr=2" />
            <h3>Sindh River</h3>
            <p>
              Best destination in Kashmir for white-water rafting and trout fishing.
            </p>
          </div>

          <div className="sonamarg-card">
            <img src="https://www.kashmironline.com/blog/wp-content/uploads/2023/10/unnamed-7-1.jpg" />
            <h3>Baltal Valley</h3>
            <p>
              Base camp for Amarnath Yatra with stunning mountain camping views.
            </p>
          </div>

          <div className="sonamarg-card">
            <img src="https://tripxl.com/blog/wp-content/uploads/2024/07/Nilagrad-River.jpg" />
            <h3>Nilagrad River</h3>
            <p>
              Unique reddish-tinted river believed to have medicinal properties.
            </p>
          </div>
        </div>
      </section>

      {/* TREK LAKES */}
      <section className="sonamarg-section">
        <h2>🥾 Great Lakes Trek</h2>

        <div className="sonamarg-grid">
          <div className="sonamarg-card">
            <img src="https://brownchinarkashmir.com/wp-content/uploads/2025/02/Vishansar_Lake_brown_chinar_kashmir.webp" />
            <h3>Vishansar & Krishansar</h3>
            <p>
              Twin turquoise lakes surrounded by alpine flowers and brown trout.
            </p>
          </div>

          <div className="sonamarg-card">
            <img src="https://travelsolution.dukekashmirtravels.com/sphoto/132/gadsar-lake.jpg" />
            <h3>Gadsar Lake</h3>
            <p>
              The famous “Lake of Flowers” known for floating ice and pristine beauty.
            </p>
          </div>

          <div className="sonamarg-card">
            <img src="https://cdn.tripuntold.com/media/photos/location/2023/05/09/1c5f986f-a5b7-4fd0-a12c-9f6bd7c4e3f5.jpg" />
            <h3>Gangabal Lake</h3>
            <p>
              A sacred high-altitude lake located beneath Mount Harmukh.
            </p>
          </div>
        </div>
      </section>

      {/* HIDDEN GEMS */}
      <section className="sonamarg-section">
        <h2>🏡 Hidden Gems</h2>

        <div className="sonamarg-grid">
          <div className="sonamarg-card">
            <img src="https://i.pinimg.com/736x/79/75/c3/7975c36b1575f15b9309eb73f102e592.jpg" />
            <h3>Sarbal Village</h3>
            <p>
              The last village before the high mountains begin, offering authentic
              Kashmiri culture.
            </p>
          </div>

          <div className="sonamarg-card">
            <img src="https://media3.thrillophilia.com/filestore/9hjvi68p5u54q6kwyke6k601xzmj_Table%20top.jpg?w=400&dpr=2" />
            <h3>Table Top</h3>
            <p>
              A scenic plateau offering a bird’s-eye view of Sonamarg valley.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Sonamarg;
