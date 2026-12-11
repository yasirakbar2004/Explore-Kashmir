import React from "react";

const ExperienceCard = ({ title, desc, image }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="experience-card">
        <img src={image} alt={title} />
        <div className="experience-overlay">
          <h5>{title}</h5>
          <p>{desc}</p>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
