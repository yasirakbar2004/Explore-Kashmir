import React, { useEffect } from "react";
import ExperienceCard from "../components/ExperienceCard";
import { Carousel } from "bootstrap";
import ExperienceSlider from "../components/ExperienceSlider";

const Home = () => {

    useEffect(() => {
        const carouselElement = document.querySelector("#kashmirCarousel");

        if (carouselElement) {
            new Carousel(carouselElement, {
                interval: 6000,
                ride: "carousel",
                pause: false,
                wrap: true,
            });
        }
    }, []);

    return (
        <>
            <section className="home-carousel">
                <div id="kashmirCarousel" className="carousel slide">

                    {/* INDICATORS */}
                    <div className="carousel-indicators">
                        <button data-bs-target="#kashmirCarousel" data-bs-slide-to="0" className="active"></button>
                        <button data-bs-target="#kashmirCarousel" data-bs-slide-to="1"></button>
                        <button data-bs-target="#kashmirCarousel" data-bs-slide-to="2"></button>
                        <button data-bs-target="#kashmirCarousel" data-bs-slide-to="3"></button>
                    </div>

                    {/* SLIDES */}
                    <div className="carousel-inner">

                        {/* SPRING */}
                        <div className="carousel-item active">
                            <video className="carousel-video" autoPlay loop muted playsInline>
                                <source src="src/assets/spring4.mp4" type="video/mp4" className="vedio" />
                            </video>
                            <div className="carousel-overlay">
                                <h1>Spring in Kashmir</h1>
                                <p>Tulip gardens and blooming valleys</p>
                            </div>
                        </div>

                        {/* SUMMER */}
                        <div className="carousel-item">
                            <video className="carousel-video" autoPlay loop muted playsInline>
                                <source src="src/assets/summer.mp4" type="video/mp4" />
                            </video>
                            <div className="carousel-overlay">
                                <h1>Summer in Kashmir</h1>
                                <p>Green meadows and pleasant weather</p>
                            </div>
                        </div>

                        {/* AUTUMN */}
                        <div className="carousel-item">
                            <video className="carousel-video" autoPlay loop muted playsInline>
                                <source src="src/assets/autmon.mp4" type="video/mp4" />
                            </video>
                            <div className="carousel-overlay">
                                <h1>Autumn in Kashmir</h1>
                                <p>Golden chinar trees and calm lakes</p>
                            </div>
                        </div>

                        {/* WINTER */}
                        <div className="carousel-item">
                            <video
                                className="carousel-video"
                                autoPlay
                                loop
                                muted
                                playsInline
                                onLoadedMetadata={(e) => (e.target.currentTime = 4)}
                            >
                                <source src="src/assets/winter.mp4" type="video/mp4" />
                            </video>
                            <div className="carousel-overlay">
                                <h1>Winter in Kashmir</h1>
                                <p>Snow paradise and skiing adventures</p>
                            </div>
                        </div>

                    </div>

                    {/* CONTROLS */}
                    <button className="carousel-control-prev" data-bs-target="#kashmirCarousel" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon"></span>
                    </button>

                    <button className="carousel-control-next" data-bs-target="#kashmirCarousel" data-bs-slide="next">
                        <span className="carousel-control-next-icon"></span>
                    </button>

                </div>
            </section>




           <ExperienceSlider />



            {/* WHY CHOOSE US */}
            <section className="why-us">
                <div className="container">
                    <h2 className="section-title">Why Choose Explore Kashmir</h2>

                    <div className="row mt-4">
                        <div className="col-md-4">
                            <div className="why-card1">
                                <h5>Local Experts</h5>
                                <p>We are locals who know Kashmir inside out.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="why-card2">
                                <h5>Affordable Packages</h5>
                                <p>Best prices with premium travel experience.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="why-card3">
                                <h5>Trusted & Safe</h5>
                                <p>Thousands of happy travelers across Kashmir.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

           <section className="destinations-3d">
  <div className="container text-center">
    <h2 className="section-title mb-5">Popular Destinations</h2>

    <div className="banner">
      <div className="slider" style={{ "--quantity": 6 }}>
        <div className="item" style={{ "--position": 1 }}>
          <img src="https://charzanholidays.com/wp-content/uploads/2024/08/houseboats-in-srinagar.jpg" alt="Srinagar" />
          <div className="overlay"><h5>Srinagar</h5></div>
        </div>

        <div className="item" style={{ "--position": 2 }}>
          <img src="https://vargiskhan.com/log/wp-content/uploads/2019/02/gulmarg-1.jpg" alt="Gulmarg" />
          <div className="overlay"><h5>Gulmarg</h5></div>
        </div>

        <div className="item" style={{ "--position": 3 }}>
          <img src="https://res.cloudinary.com/dyiffrkzh/image/upload/c_fill,f_auto,fl_progressive.strip_profile,g_center,h_400,q_auto,w_700/v1695446133/bbj/dz0ojdnskgdjhmmtlbbr.jpg" alt="Pahalgam" />
          <div className="overlay"><h5>Pahalgam</h5></div>
        </div>

        <div className="item" style={{ "--position": 4 }}>
          <img src="https://charzanholidays.com/wp-content/uploads/2024/10/Sonamarg-trek_Kashmir_charzan_holidays.jpg" alt="Sonmarg" />
          <div className="overlay"><h5>Sonmarg</h5></div>
        </div>

        <div className="item" style={{ "--position": 5 }}>
          <img src="data:image/jpeg;base64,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" alt="Yusmarg" />
          <div className="overlay"><h5>Yusmarg</h5></div>
        </div>

        <div className="item" style={{ "--position": 6 }}>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXOsFyeA3c0kr7OaG4R_SveWY30y24hckVhg&s" alt="Doodhpathri" />
          <div className="overlay"><h5>Doodhpathri</h5></div>
        </div>
      </div>
    </div>
  </div>
</section>


            <section className="testimonials">
                <div className="container">
                    <h2 className="section-title">What Our Travelers Say</h2>

                    <div className="row mt-4">

                        {/* Review 1 */}
                        <div className="col-md-4">
                            <div className="review-card">
                                <img
                                    src="/src/assets/avtr1.jfif"
                                    alt="Traveler in Kashmir"
                                    className="review-img"
                                />

                                <div className="review-content">
                                    <p>
                                        “Explore Kashmir planned our trip perfectly. The views, hotels,
                                        and local guides were amazing.”
                                    </p>

                                    <h6>Rahul Sharma</h6>
                                    <span>Delhi</span>

                                    <div className="stars">★★★★★</div>
                                </div>
                            </div>
                        </div>

                        {/* Review 2 */}
                        <div className="col-md-4">
                            <div className="review-card">
                                <img
                                    src="/src/assets/avtr2.jfif"
                                    alt="Couple traveling in Kashmir"
                                    className="review-img"
                                />

                                <div className="review-content">
                                    <p>
                                        “Best honeymoon experience ever. Everything was safe,
                                        comfortable, and well-organized.”
                                    </p>

                                    <h6>Ayesha Khan</h6>
                                    <span>Mumbai</span>

                                    <div className="stars">★★★★★</div>
                                </div>
                            </div>
                        </div>

                        {/* Review 3 */}
                        <div className="col-md-4">
                            <div className="review-card">
                                <img
                                    src="/src/assets/avtr3.jfif"
                                    alt="Family trip to Kashmir"
                                    className="review-img"
                                />

                                <div className="review-content">
                                    <p>
                                        “Affordable packages with premium service. Kashmir felt magical.”
                                    </p>

                                    <h6>Aman Verma</h6>
                                    <span>Bangalore</span>

                                    <div className="stars">★★★★★</div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


        </>
    );
};

export default Home;
