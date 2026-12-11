import React from "react";
import "./places.css";

const places = [
  {
    title: "Shaliganga River (Milky Stream)",
    img: "https://www.nativeplanet.com/img/2023/07/untitleddesign-2023-07-29t124205-566-1690615617.jpg",
    desc: "The heart of Doodhpathri where water flows over pebbles creating a milky white foam. Visitors enjoy riverside picnics, photography, and relaxing walks across wooden bridges.",
  },
  {
    title: "Tangnar Valley",
    img: "https://www.kashmirtreks.com/wp-content/uploads/dood3-Doodhpathri.jpg",
    desc: "A peaceful valley surrounded by dense pine forests located before the main meadow. Ideal for those seeking silence and scenic nature views.",
  },
  {
    title: "Palmaidan Meadow",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZJm9Iv6j_dilYGAn9KZT7FkVS3zrBLE6OOg&s",
    desc: "A vast open meadow filled with giant stones and grazing shepherd cattle. Perfect for camping and long walks.",
  },
  {
    title: "Diskhal Meadow",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzybMrd2u6tYYcA9b6CLel6xyv5XCqu5gzDg&s",
    desc: "A hilltop meadow offering panoramic views of the Pir Panjal mountain range and the entire valley.",
  },
  {
    title: "Mujhpathri",
    img: "https://vargiskhan.com/log/wp-content/uploads/2022/04/doodhpathri-4.jpg",
    desc: "A calm secluded meadow known as the Valley of Turnips, ideal for quiet escapes and nature lovers.",
  },
];

const Doodhpathri = () => {
  return (
    <div className="doodhpathri-container">

      <h1>Doodhpathri – Places to Visit</h1>
      <p className="subtitle">
        Discover the scenic meadows, rivers, and peaceful valleys of Doodhpathri.
      </p>

      <div className="places-grid">
        {places.map((place, index) => (
          <div className="place-card" key={index}>
            <img src={place.img} alt={place.title} />
            <div className="card-content">
              <h3>{place.title}</h3>
              <p>{place.desc}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Doodhpathri;
