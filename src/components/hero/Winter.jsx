
import winterVideo from "../../assets/winter.mp4";

export default function Winter() {
  return (
    <div className="season winter">
      <video
        className="season-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={winterVideo} type="video/mp4" />
      </video>

      <div className="overlay">
        <h1>Winter in Kashmir</h1>
        <p>Experience the magic of snow-covered mountains</p>
      </div>
    </div>
  );
}
