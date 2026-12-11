
import summerVideo from "../../assets/summer.mp4";

export default function Summer() {
  return (
    <div className="season summer">
      <video
        className="season-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={summerVideo} type="video/mp4" />
      </video>

      <div className="overlay">
        <h1>Summer in Kashmir</h1>
        <p>Discover the beauty of green valleys and mountains</p>
      </div>
    </div>
  );
}
