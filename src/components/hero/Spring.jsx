
import springVideo from "../../assets/spring4.mp4";

export default function Spring() {
  return (
    <div className="season spring">

      <video
        className="season-video"
        autoPlay
        muted
        loop
        playsInline
        controls
      >
        <source src={springVideo} type="video/mp4" />
      </video>

      <div className="overlay">
        <h1>Spring in Kashmir</h1>
        <p>Where flowers bloom and life begins</p>
      </div>

    </div>
  );
}
