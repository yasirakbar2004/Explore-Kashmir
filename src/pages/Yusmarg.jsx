import React from "react";
import "./places.css";

const Yusmarg = () => {
  return (
    <div className="yusmarg-page">

      <header className="yusmarg-header">
        <h1>Yusmarg – The Hidden Meadow of Kashmir</h1>
        <p>
          A peaceful valley surrounded by dense pine forests, flowing rivers,
          and scenic alpine landscapes — perfect for nature lovers.
        </p>
      </header>

      {/* PLACE 1 */}
      <section className="yusmarg-place">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2PNBqzLLagKssGklkXHOaBmUELyYGnag0pQ&s" />
        <div>
          <h2>Doodh Ganga River</h2>
          <p>
            True to its name (“River of Milk”), the water here churns into white
            froth as it crashes over rocks. A perfect spot for a riverside picnic
            or peaceful digital detox.
          </p>
          <span>Distance: 2 km walk or pony ride</span>
        </div>
      </section>

      {/* PLACE 2 */}
      <section className="yusmarg-place reverse">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQURQa9fq_JdbIK7Xk6bzCuJqf2g9rOJfE51A&s" />
        <div>
          <h2>Nilnag Lake</h2>
          <p>
            A high-altitude lake nestled within dense pine forests. The blue-tinted
            water reflects towering trees and sky, creating a magical scene.
          </p>
          <span>Distance: 4 km trek from main meadow</span>
        </div>
      </section>

      {/* PLACE 3 */}
      <section className="yusmarg-place">
        <img src="https://curlytales.com/wp-content/uploads/2023/07/Sang-e-Safed-Valley-1.jpg" />
        <div>
          <h2>Sang-e-Safed Valley</h2>
          <p>
            An oval meadow split by the Doodh Ganga stream, famous for its giant
            white boulders and breathtaking alpine scenery.
          </p>
          <span>Distance: 10 km from Yusmarg</span>
        </div>
      </section>

      {/* PLACE 4 */}
      <section className="yusmarg-place reverse">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc44MEK5rVXMIdcyf59eZDC9-g9Pr9jJ_0Pw&s" />
        <div>
          <h2>Charar-e-Sharief Shrine</h2>
          <p>
            A 600-year-old Sufi shrine dedicated to Sheikh Noor-ud-din Noorani,
            known for its spiritual calm and traditional wooden architecture.
          </p>
          <span>Located on the way to Yusmarg</span>
        </div>
      </section>

    </div>
  );
};

export default Yusmarg;
