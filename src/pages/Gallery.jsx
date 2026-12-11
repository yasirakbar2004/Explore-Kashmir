import React from "react";

import galleryData from "../data/galleryData";

const Gallery = () => {
  return (
    <>
      

      {/* GALLERY GRID */}
      <section className="gallery-section">
        <div className="container">
          <div className="row">

            {galleryData.map((item) => (
              <div className="col-md-4 mb-4" key={item.id}>
                <div className="gallery-card">
                  <img src={item.image} alt={item.title} />
                  <div className="gallery-overlay">
                    <h6>{item.title}</h6>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
