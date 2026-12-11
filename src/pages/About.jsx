import React from "react";


const About = () => {
  return (
    <>
   

      {/* ABOUT CONTENT */}
      <section className="about-content">
        <div className="container">
          <div className="row align-items-center">

            {/* TEXT */}
            <div className="col-md-6">
              <h2>Who We Are</h2>
              <p>
                Explore Kashmir is a locally owned travel company dedicated to
                providing authentic and unforgettable travel experiences across
                the beautiful valleys of Kashmir.
              </p>

              <p>
                Being locals, we understand Kashmir beyond tourist spots.
                From serene Dal Lake to the snow-covered slopes of Gulmarg,
                we curate journeys that connect you with nature, culture,
                and real Kashmiri hospitality.
              </p>
            </div>

            {/* IMAGE PLACEHOLDER */}
            <div className="col-md-6">
              <div className="about-image"></div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-features">
        <div className="container">
          <h2 className="text-center mb-4">Why Choose Explore Kashmir</h2>

          <div className="row">
            <div className="col-md-4">
              <div className="feature-card1">
                <h5>Local Expertise</h5>
                <p>We are born and raised in Kashmir.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card2">
                <h5>Affordable Packages</h5>
                <p>Best prices with premium services.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card3">
                <h5>Safe & Trusted</h5>
                <p>Thousands of happy travelers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
