import React, { Component } from "react";
import "./All.css";

export default class VideoShoots extends Component {
  render() {
    return (
      <div className="video-wrapper">
        {/* HERO VIDEO */}
        <section className="video-hero">
          <video autoPlay muted loop playsInline>
            <source src="/src/assets/shoot.mp4" type="video/mp4" />
          </video>

          <div className="hero-overlay">
            <h1>Video Shoots in Kashmir</h1>
            <p>
              Cinematic reels, vlogs, drone films, and adventure storytelling
              from the heart of the Himalayas.
            </p>
          </div>
        </section>

        {/* VIDEO CATEGORIES */}
        <section className="video-categories container">
          <h2>Explore Video Styles</h2>

          <div className="category-grid">
            <div className="video-card">
              <span className="tag">Adrenaline</span>
              <h3>The Biker’s POV</h3>
              <p>
                GoPro helmet footage through Sinthan Top curves, dusty Warwan
                trails, and engine roars near Zojila.
              </p>
            </div>

            <div className="video-card">
              <span className="tag">Soulful</span>
              <h3>The Trekker’s Journey</h3>
              <p>
                Time-lapse tents at Gangabal & Tarsar Marsar, wildflowers,
                sunrise on Mt. Harmukh.
              </p>
            </div>

            <div className="video-card">
              <span className="tag">Authentic</span>
              <h3>Hidden Gems & Culture</h3>
              <p>
                Portraits of locals, shepherds at Googaldoro, wooden villages,
                steaming samovars.
              </p>
            </div>

            <div className="video-card">
              <span className="tag">Scale</span>
              <h3>Aerial / Drone Gallery</h3>
              <p>
                Top-down Mughal Road shots, Satsar Lakes, glaciers, and massive
                landscapes.
              </p>
            </div>
          </div>
        </section>

        {/* INFO SECTION */}
        <section className="video-info container">
          <div className="info-box">
            <h3>🎥 Equipment We Use</h3>
            <p>
              Captured in <strong>4K / 60fps</strong> using DJI Drones, GoPro Hero
              12/13, and Sony Alpha mirrorless cameras.
            </p>
          </div>

          <div className="info-box">
            <h3>🤝 Services for Clients</h3>
            <p>
              Planning a trip? We offer professional videographers to join your
              trek or bike ride and capture your journey cinematically.
            </p>
          </div>

          <div className="info-box">
            <h3>⚠️ Safety & Permissions</h3>
            <p>
              All drone operations follow local regulations and Army permissions,
              especially in sensitive border areas like Gurez.
            </p>
          </div>
        </section>

        {/* CHECKLIST */}
        <section className="video-checklist container">
          <h2>Shoot Checklist (For Our Team)</h2>
          <ul>
            <li>Transition shots: boots on grass, tires splashing water</li>
            <li>Tent setup, zipping bags, lighting bonfires</li>
            <li>Natural soundscapes: rivers, wind, fire crackle</li>
            <li>Slow motion: kahwa pouring, flags waving, clouds moving</li>
          </ul>
        </section>

        {/* CTA */}
        <section className="video-cta">
          <h2>Want a Custom Video Shoot?</h2>
          <p>
            Tell us your route, trek, or bike trip — we’ll create a cinematic
            memory for you.
          </p>
          <button>Request a Custom Video Shoot</button>
        </section>
      </div>
    );
  }
}


    