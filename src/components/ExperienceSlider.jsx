import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./ExperienceSlider.css";

const experiences = [
  {
    title: "Hidden Gems",
    desc: "Explore untouched valleys and secret spots away from crowds",
    image: "/src/assets/autmon.jfif",
  },
  {
    title: "Bike Riding",
    desc: "Ride through scenic mountain roads and valleys",
    image: "/src/assets/bike.jfif",
  },
  {
    title: "Glaciers & Lakes",
    desc: "Visit breathtaking glaciers and crystal-clear lakes",
    image: "/src/assets/lake.jpeg",
  },
  {
    title: "Night Camping",
    desc: "Bonfire nights with music and starry skies",
    image: "/src/assets/camp.jfif",
  },
  {
    title: "Video Shoots",
    desc: "Perfect cinematic locations for reels & films",
    image: "/src/assets/shoot.jfif",
  },
  {
    title: "Wazwan Food",
    desc: "Taste authentic Kashmiri royal cuisine",
    image: "/src/assets/wazwan.jfif",
  },
];

export default function ExperienceSlider() {
  const settings = {
    centerMode: true,
    infinite: true,
    centerPadding: "40px",
    slidesToShow: 3,
    speed: 2500,
    autoplay: true,
    autoplaySpeed: 1000,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          centerPadding: "20px",
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          centerPadding: "10px",
        },
      },
    ],
  };

  return (
    <section className="experience-section">
      <div className="container">
        <h2 className="section-title">Experiences in Kashmir</h2>
        <p className="section-subtitle">
          Discover adventure, culture, food & hidden beauty of Kashmir
        </p>

        <Slider {...settings}>
          {experiences.map((item, index) => (
            <div key={index} className="px-2">
              <div className="experience-card">
                <img src={item.image} alt={item.title} />
                <div className="card-body">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
