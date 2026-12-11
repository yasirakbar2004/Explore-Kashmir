import React from "react";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">

          {/* Brand Info */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Explore Kashmir</h5>
            <p className="footer-text">
              Discover Kashmir like a local. We provide the best tour
              experiences across Srinagar, Gulmarg, Pahalgam & Sonmarg.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#">Packages</a></li>
              <li><a href="#">Gallery</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Contact Us</h5>
            <p className="footer-text">📞 +91 7780890311</p>
            <p className="footer-text">📍 Kashmir, India</p>
            <a
              href="https://wa.me/917780890311"
              target="_blank"
              className="btn btn-success btn-sm"
            >
              WhatsApp Us
            </a>
          </div>

        </div>

        <hr />

        <div className="text-center footer-bottom">
          © {new Date().getFullYear()} Explore Kashmir. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
