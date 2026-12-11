import React from "react";
import "./places.css";

const places = [
  {
    title: "Habba Khatoon Peak",
    img: "https://wanderon-images.gumlet.io/blogs/new/2024/08/habba-khatoon.jpg",
    desc: "Iconic pyramid-shaped mountain named after Kashmiri poetess Habba Khatoon. A crystal stream flows at its base.",
  },
  {
    title: "Razdan Pass",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShKQRtemKn84oLfQwsE-RItP7K8YGjz1eOiw&s",
    desc: "Gateway to Gurez at 11,672 ft offering panoramic Himalayan views.",
  },
  {
    title: "Dawar Town",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3NAMIDmYTKp0mBBrQb9PzqNI4zxhJeizfmA&s",
    desc: "The cultural heart of Gurez known for traditional wooden houses.",
  },
  {
    title: "Tulail Valley",
    img: "https://acmekashmirtravels.com/images/Tulail.jpg",
    desc: "Remote untouched valley famous for lush meadows and trout fishing.",
  },
  {
    title: "Kishanganga River",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrOOFRmuUSbaKyMXB5oA_5zG-npAJk6uOhhA&s",
    desc: "The turquoise lifeline of Gurez perfect for camping and photography.",
  },
];

const Gurez = () => {
  return (
    <div className="gurez-page">

      <h1>Explore Gurez Valley</h1>
      <p className="subtitle">
        Discover one of the most remote and breathtaking valleys in Kashmir.
      </p>

      <div className="explore-list">
        {places.map((place, index) => (
          <div className="explore-item" key={index}>
            <img src={place.img} alt={place.title} />

            <div className="explore-content">
              <h3>{place.title}</h3>
              <p>{place.desc}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Gurez;
