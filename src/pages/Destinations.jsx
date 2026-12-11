import React from "react";
const Destinations = () => {
  return (
    <>
      {/* HERO */}
      <section className="destinations-hero">
        <div className="container text-center">
          <h1>Top Destinations in Kashmir</h1>
          <p>Explore the most beautiful places of paradise on earth</p>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="destinations-section">
        <div className="container">
          <div className="row">

            {/* 1 */}
            <div className="col-md-4 mb-4">
              <div className="destination-card srinagar">
                <div className="destination-overlay">
                  
                  <p>Dal Lake • Houseboats • Gardens</p>
                </div>
              </div>
            </div>

            {/* 2 */}
            <div className="col-md-4 mb-4">
              <div className="destination-card gulmarg">
                <div className="destination-overlay">
                  <h5>Gulmarg • </h5>
                  <p>Snow • Skiing • Gondola</p>
                </div>
              </div>
            </div>

            {/* 3 */}
            <div className="col-md-4 mb-4">
              <div className="destination-card pahalgam">
                <div className="destination-overlay">
                  <h5>Pahalgam • </h5>
                  <p>Valleys • River • Nature</p>
                </div>
              </div>
            </div>

            {/* 4 */}
            <div className="col-md-4 mb-4">
              <div className="destination-card sonmarg">
                <div className="destination-overlay">
                  <h5>Sonmarg • </h5>
                  <p>Glaciers • Meadows</p>
                </div>
              </div>
            </div>

            {/* 5 */}
            <div className="col-md-4 mb-4">
              <div className="destination-card doodhpatri">
                <div className="destination-overlay">
                  <h5>Doodhpathri • </h5>
                  <p>Meadows • Peace</p>
                </div>
              </div>
            </div>

            {/* 6 */}
            <div className="col-md-4 mb-4">
              <div className="destination-card yusmarg">
                <div className="destination-overlay">
                  <h5>Yusmarg • </h5>
                  <p>Forests • Calm • Nature</p>
                </div>
              </div>
            </div>

            {/* 7 */}
            <div className="col-md-4 mb-4">
              <div className="destination-card gurez">
                <div className="destination-overlay">
                  <h5>Gurez Valley • </h5>
                  <p>Mountains • Culture</p>
                </div>
              </div>
            </div>

            {/* 8 */}
            <div className="col-md-4 mb-4">
              <div className="destination-card tulip">
                <div className="destination-overlay">
                  <h5>Tulip Garden • </h5>
                  <p>Spring • Flowers</p>
                </div>
              </div>
            </div>

            {/* 9 */}
            <div className="col-md-4 mb-4">
              <div className="destination-card dal">
                <div className="destination-overlay">
                  <h5>Dal Lake • </h5>
                  <p>Shikara • Sunset</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Destinations;
