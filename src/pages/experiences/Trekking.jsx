import React from "react";
import "./All.css";
const Trekking = () => {
  const treks = [
    {
      title: "Kashmir Great Lakes (KGL)",
      image:
        "https://himalayandaredevils.com/storage/uploads/6981c1f264baf.jpg",
      description: (
        <>
          <p>
            Known as the <strong>“Poster Child of Indian trekking”</strong>, this
            trek showcases turquoise alpine lakes and dramatic mountain passes.
          </p>
          <ul>
            <li><strong>Duration:</strong> 8 Days / 7 Nights</li>
            <li><strong>Distance:</strong> ~74 km</li>
            <li><strong>Max Altitude:</strong> 4,200 m (Gadsar Pass)</li>
            <li><strong>Difficulty:</strong> Moderate to Difficult</li>
            <li><strong>Base Camp:</strong> Sonamarg (Shitkadi)</li>
          </ul>
          <p>
            <strong>Highlights:</strong> Vishansar, Krishansar, Gadsar, Satsar,
            Gangabal & Nundkol Lakes, wild iris meadows, maple forests, and
            panoramic views from Gadsar Pass.
          </p>
          <p>
            <strong>Route:</strong> Srinagar → Sonamarg → Nichnai → Vishansar →
            Gadsar → Satsar → Gangabal → Naranag
          </p>
        </>
      ),
    },
    {
      title: "Tarsar Marsar Trek",
      image:
        "https://himalayandaredevils.com/storage/uploads/680a05679b8a2.webp",
      description: (
        <>
          <p>
            Famous for its almond-shaped twin lakes and luxury lake-side camping.
          </p>
          <ul>
            <li><strong>Duration:</strong> 7 Days / 6 Nights</li>
            <li><strong>Distance:</strong> ~48 km</li>
            <li><strong>Max Altitude:</strong> 4,100 m</li>
            <li><strong>Difficulty:</strong> Moderate</li>
            <li><strong>Base Camp:</strong> Aru Valley (Pahalgam)</li>
          </ul>
          <p>
            <strong>Highlights:</strong> Camping right beside Tarsar Lake, lush
            Lidderwat meadows, pine forests of Aru, and peaceful solitude.
          </p>
          <p>
            <strong>Route:</strong> Aru → Lidderwat → Shekwas → Tarsar →
            Sundarsar → Marsar → Homwas → Aru
          </p>
        </>
      ),
    },
    {
      title: "Warwan Valley Trek",
      image:
        "https://brownchinarkashmir.com/wp-content/uploads/2025/03/Warwan-Valley_brown_chinar_kashmir.webp",
      description: (
        <>
          <p>
            A rare <strong>Trans-Himalayan trek</strong> connecting Ladakh’s dry
            deserts to Kashmir’s lush forests.
          </p>
          <ul>
            <li><strong>Duration:</strong> 10 Days</li>
            <li><strong>Distance:</strong> 90–100 km</li>
            <li><strong>Max Altitude:</strong> 4,400 m (Lomvilad Pass)</li>
            <li><strong>Difficulty:</strong> Difficult</li>
          </ul>
          <p>
            <strong>Highlights:</strong> Glacier walking, dramatic landscape
            transitions, and authentic Warwan village culture.
          </p>
          <p>
            <strong>Route:</strong> Panikhar (Ladakh) → Inshan (Kashmir)
          </p>
        </>
      ),
    },
    {
      title: "Naranag – Gangabal Trek",
      image:
        "https://alpinelakestrek.com/wp-content/uploads/2025/07/a0796-nundkhol-stream.jpg",
      description: (
        <>
          <p>
            A short but high-impact trek dominated by Mt. Harmukh, the
            “Matterhorn of Kashmir”.
          </p>
          <ul>
            <li><strong>Duration:</strong> 4–5 Days</li>
            <li><strong>Distance:</strong> ~32 km</li>
            <li><strong>Max Altitude:</strong> 3,600 m</li>
            <li><strong>Difficulty:</strong> Moderate</li>
            <li><strong>Base Camp:</strong> Naranag Village</li>
          </ul>
          <p>
            <strong>Highlights:</strong> Gangabal Lake, ancient Naranag temple
            ruins, and trout fishing (permit required).
          </p>
        </>
      ),
    },
    {
      title: "Gurez Valley (Patalwansar Lakes) Trek",
      image:
        "https://i0.wp.com/offbeatexplorers.com/wp-content/uploads/2018/10/DSC_0361.jpg?w=750&ssl=1",
      description: (
        <>
          <p>
            A border-zone trek that feels like stepping into a forgotten kingdom.
          </p>
          <ul>
            <li><strong>Duration:</strong> 6 Days</li>
            <li><strong>Distance:</strong> 38–40 km</li>
            <li><strong>Max Altitude:</strong> 3,900 m</li>
            <li><strong>Difficulty:</strong> Moderate</li>
            <li><strong>Base Camp:</strong> Dawar (Gurez)</li>
          </ul>
          <p>
            <strong>Highlights:</strong> Habba Khatoon Peak, LoC views, untouched
            alpine meadows, and extreme solitude.
          </p>
        </>
      ),
    },
  ];

  return (
    <div className="container mt-5 pt-5">
      <h1 className="text-center mb-4">Trekking in Kashmir</h1>
      <p className="text-center mb-5">
        Discover breathtaking trekking routes through alpine lakes, glaciers,
        valleys, and remote Himalayan landscapes.
      </p>

      {treks.map((trek, index) => (
        <div className="row align-items-center mb-5" key={index}>
          {index % 2 === 0 ? (
            <>
              <div className="col-md-6">
                <h3>{trek.title}</h3>
                {trek.description}
              </div>
              <div className="col-md-6">
                <img
                  src={trek.image}
                  alt={trek.title}
                  className="img-fluid rounded shadow"
                />
              </div>
            </>
          ) : (
            <>
              <div className="col-md-6">
                <img
                  src={trek.image}
                  alt={trek.title}
                  className="img-fluid rounded shadow"
                />
              </div>
              <div className="col-md-6">
                <h3>{trek.title}</h3>
                {trek.description}
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default Trekking;
