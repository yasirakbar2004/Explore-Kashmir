
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import logoo from "../assets/logoo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarRef = useRef(null);
  const location = useLocation();

  // Close mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu when clicking outside the navbar
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav
      className="navbar navbar-expand-lg custom-navbar fixed-top"
      ref={navbarRef}
    >
      <div className="container">

        {/* LOGO */}
        <Link className="navbar-brand" id="logo" to="/" onClick={closeMenu}>
          <img src={logoo} alt="Explore Kashmir" height="45" />
        </Link>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-controls="navbarNav"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV LINKS */}
        <div
          className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto">

            {/* HOME */}
            <li className="nav-item">
              <Link
                className="nav-link px-3"
                id="home"
                to="/"
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>

            {/* ABOUT */}
            <li className="nav-item">
              <Link
                className="nav-link px-3"
                to="/about"
                onClick={closeMenu}
              >
                About
              </Link>
            </li>

            {/* EXPERIENCES DROPDOWN */}
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle px-3"
                to="/experiences"
                role="button"
                data-bs-toggle="dropdown"
              >
                Experiences
              </Link>

              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <Link className="dropdown-item" to="/experiences/trekking" onClick={closeMenu}>
                    Trekking
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/experiences/hidden-gems" onClick={closeMenu}>
                    Hidden Gems
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/experiences/bike-riding" onClick={closeMenu}>
                    Bike Riding
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/experiences/night-camping" onClick={closeMenu}>
                    Night Camping
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/experiences/lakes" onClick={closeMenu}>
                    Lakes & Glaciers
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/experiences/video-shoots" onClick={closeMenu}>
                    Video Shoots
                  </Link>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item fw-bold" to="/experiences/wazwan" onClick={closeMenu}>
                    Wazwan Food
                  </Link>
                </li>
              </ul>
            </li>

            {/* PACKAGES DROPDOWN */}
            <li className="nav-item dropdown dropdown-hover">
              <Link
                className="nav-link dropdown-toggle px-3"
                to="/packages"
                role="button"
              >
                Packages
              </Link>

              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <Link className="dropdown-item" to="/packages/honeymoon" onClick={closeMenu}>
                    Honeymoon Packages
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/packages/family" onClick={closeMenu}>
                    Family Packages
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/packages/adventure" onClick={closeMenu}>
                    Adventure Packages
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/packages/winter" onClick={closeMenu}>
                    Winter Special
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item" to="/packages/budget" onClick={closeMenu}>
                    Budget Packages
                  </Link>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item fw-bold" to="/packages/luxury" onClick={closeMenu}>
                    Luxury Kashmir
                  </Link>
                </li>
              </ul>
            </li>

            {/* DESTINATIONS DROPDOWN */}
            <li className="nav-item dropdown dropdown-hover">
              <Link
                className="nav-link dropdown-toggle px-3"
                to="/destinations"
                role="button"
              >
                Destinations
              </Link>

              <ul className="dropdown-menu dropdown-menu-end">
                <li><Link className="dropdown-item" to="/srinagar" onClick={closeMenu}>Srinagar</Link></li>
                <li><Link className="dropdown-item" to="/gulmarg" onClick={closeMenu}>Gulmarg</Link></li>
                <li><Link className="dropdown-item" to="/pahalgam" onClick={closeMenu}>Pahalgam</Link></li>
                <li><Link className="dropdown-item" to="/sonamarg" onClick={closeMenu}>Sonmarg</Link></li>
                <li><Link className="dropdown-item" to="/yusmarg" onClick={closeMenu}>Yusmarg</Link></li>
                <li><Link className="dropdown-item" to="/gurez" onClick={closeMenu}>Gurez Valley</Link></li>
                <li><Link className="dropdown-item" to="/doodhpathri" onClick={closeMenu}>Doodhpathri</Link></li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <Link className="dropdown-item fw-bold" to="/dallake" onClick={closeMenu}>
                    Dal Lake
                  </Link>
                </li>
              </ul>
            </li>

            {/* GALLERY */}
            <li className="nav-item">
              <Link className="nav-link px-3" to="/gallery" onClick={closeMenu}>
                Gallery
              </Link>
            </li>

            {/* CONTACT */}
            <li className="nav-item">
              <Link className="nav-link px-3" to="/contact" onClick={closeMenu}>
                Contact
              </Link>
            </li>

            {/* WHATSAPP */}
            <li className="nav-item">
              <a
                href="https://wa.me/7051238722"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="btn btn-success btn-sm px-3 mt-1 ml-2 ms-3"
              >
                WhatsApp Us
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
