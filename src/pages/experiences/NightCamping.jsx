import React from "react";
import "./All.css";

const NightCamping = () => {
  const camps = [
    {
      title: "Gurez Valley",
      vibe: "Riverside Camping",
      image: "https://mlzecrn87ohy.i.optimole.com/cb:5Ezi.1f8f5/w:1024/h:683/q:mauto/ig:avif/https://kashmirtravelogue.com/wp-content/uploads/2024/04/Gurez-Trip-1.jpg",
      description:
        "Fall asleep to the roar of the Kishanganga River at Dawar or Patalwan. Habba Khatoon Peak towers above, and the Milky Way lights up the sky. Evenings are best spent around a traditional bonfire with local Dard-Shina music.",
    },
    {
      title: "Tosamaidan",
      vibe: "The Star-Gazer’s Meadow",
      image: "https://aquaterra.in/wp-content/uploads/2022/08/Tosamaidan-Doodhpatri-14.jpg",
      description:
        "An endless green carpet with zero light pollution. Tosamaidan is perfect for astrophotography and makes you feel like the only soul under a massive dome of stars.",
    },
    {
      title: "Aru Valley, Pahalgam",
      vibe: "Pine Forest Camping",
      image: "https://cdn1.tripoto.com/media/filter/nl/img/2380291/Image/1699952202_nichnai_campsite_1.jpg.webp",
      description:
        "Camp near the Lidder River surrounded by tall conifers. The scent of pine needles, flowing water, and cool mountain air make Aru the most relaxing camping experience.",
    },
    {
      title: "Diskhal",
      vibe: "The High-Altitude Ridge",
      image: "https://go100miles.com/wp-content/uploads/2024/06/15471ca0-6f4d-4a5e-ab4f-b388005b2c90_Doodhpathri-8.webp",
      description:
        "A serious camping destination above Doodhpathri. Trek to the ridge where forests end and wake up above the clouds with a 360° view of snowy Pir Panjal peaks like Mt. Tatakooti.",
    },
    {
      title: "Bangus Valley",
      vibe: "The Ecological Escape",
      image: "https://images.pexels.com/photos/13856936/pexels-photo-13856936.jpeg",
      description:
        "Camping here feels like a National Geographic documentary. No permanent structures, pure wilderness, and rare Himalayan birds greeting you at sunrise.",
    },
    {
      title: "Warwan Valley",
      vibe: "The Digital Detox Camp",
      image: "https://cvsqtgaxsa.cloudimg.io/https://images.prismic.io/indiahike/d1ffa4f0-8043-4782-9160-ec2537633620_Warwan+valley_Ankit_July+2022_+%28141%29.jpg?w=600&q=50&org_if_sml=1",
      description:
        "The most remote camping experience in Kashmir. Camp near Inshan or Sukhnai villages with zero mobile signal. Nights are spent sharing stories with shepherds under massive glaciers.",
    },
    {
      title: "Sonamarg",
      vibe: "Thajiwas Glacier Base",
      image: "https://wanderon-images.gumlet.io/blogs/new/2024/10/camping-at-sonmarg.jpg",
      description:
        "Pitch your tent near the Thajiwas Glacier. Even in summer, the air is freezing and bonfires are essential. The contrast of white ice and dark sky is unforgettable.",
    },
    {
      title: "Naranag",
      vibe: "Ancient Ruins & Riverside",
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
      description:
        "Camp near 8th-century temple ruins beside the Wangath River. Moonlight on ancient stone structures creates a mystical and spiritual atmosphere.",
    },
  ];

  return (
    <div className="night-wrapper">
      <div className="container" id="container">
        <h1 className="night-title">Night Camping in Kashmir</h1>
        <p className="night-subtitle">
          Sleep under starlit skies, beside rivers, glaciers, forests, and
          forgotten valleys.
        </p>
      </div>

      {camps.map((camp, index) => (
        <section
          className="night-section"
          style={{ backgroundImage: `url(${camp.image})` }}
          key={index}
        >
          <div className="night-overlay">
            <div className="container">
              <span className="night-vibe">{camp.vibe}</span>
              <h2>{camp.title}</h2>
              <p>{camp.description}</p>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default NightCamping;
