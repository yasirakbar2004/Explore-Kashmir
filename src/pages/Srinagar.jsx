import React from "react";
import "./places.css";

const Srinagar = () => {
  const srinagarPlaces = [
    {
      id: "dal-lake",
      name: "Dal Lake",
      image: "https://www.jktdc.co.in/img/places/dal.jpg",
      desc: "The most famous attraction of Srinagar, known for shikara rides, houseboats, floating gardens, and beautiful sunsets.",
    },
    {
      id: "nishat-bagh",
      name: "Nishat Bagh",
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/7a/66/d8/when-shah-jahan-saw-the.jpg?w=900&h=500&s=1",
      desc: "One of the largest Mughal gardens in Kashmir, offering panoramic views of Dal Lake and the Zabarwan mountains.",
    },
    {
      id: "shalimar-bagh",
      name: "Shalimar Bagh",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCO2AIT0rO7L4ywSt5R7KNfnzLYVeym8JJkA&s",
      desc: "A royal Mughal garden built by Emperor Jahangir, famous for fountains, terraces, and Persian-style design.",
    },
    {
      id: "chashme-shahi",
      name: "Chashme Shahi",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoWlZ3N8XijETDMkvZM5yDO2Nj9iADV06alw&s",
      desc: "A historic Mughal garden with natural spring water, known for its peaceful atmosphere and scenic views.",
    },
    {
      id: "shankaracharya",
      name: "Shankaracharya Temple",
      image: "https://pbs.twimg.com/media/GgtAd9NaoAANHl3.jpg",
      desc: "An ancient hilltop temple offering breathtaking panoramic views of Srinagar city and Dal Lake.",
    },
    {
      id: "hazratbal",
      name: "Hazratbal Shrine",
      image: "https://s7ap1.scene7.com/is/image/incredibleindia/hazratbal-mosque-srinagar-jammu--kashmir-4-musthead-hero?qlt=82&ts=1726816008289",
      desc: "A sacred Muslim shrine located on the banks of Dal Lake, known for its peaceful surroundings and white marble structure.",
    },
  ];

  return (
    <div className="places-page">
      {/* HERO */}
      <section className="places-hero">
        <h1>Srinagar – Places to Visit</h1>
        <p>
          Srinagar, the heart of Kashmir, is famous for its lakes, Mughal gardens,
          temples, shrines, and rich cultural heritage.
        </p>
      </section>

      {/* PLACES */}
      <section className="places-grid">
        {srinagarPlaces.map((place) => (
          <div className="place-card" id={place.id} key={place.id}>
            <img src={place.image} alt={place.name} />

            <div className="place-content">
              <h3>{place.name}</h3>
              <p>{place.desc}</p>
              <button>Plan Visit</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Srinagar;
