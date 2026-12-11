import Senddata from "../components/Senddata";
import "../components/Senddata.css";

const Contact = () => {
  return (
    <Senddata>
      {({ state, handleChange, handleSubmit }) => (
        <div className="contact-page">
          {/* ===== HERO SECTION ===== */}
          <section className="contact-hero">
            <h1>
              Let's Plan Your <span>Perfect Trip</span>
            </h1>
            <p>
              Ready to explore amazing destinations? Contact our travel experts
              today for a personalized consultation.
            </p>
          </section>

          {/* ===== MAIN CONTACT SECTION ===== */}
          <section className="contact-section">
            <div className="container">
              <div className="row align-items-start">

                {/* LEFT SIDE – FORM (AS IN SCREENSHOT) */}
                <div className="col-lg-7 col-md-6 mb-4">
                  <div className="contact-form-card">

                    <h3>Send us a message</h3>
                    <p className="form-subtitle">
                      Fill out the form below and we'll get back to you as soon as possible.
                    </p>

                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label>Full Name</label>
                        <input
                          type="text"
                          name="name"
                          className={`form-control ${state.errors.name ? "is-invalid" : ""}`}
                          value={state.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                        />
                        <div className="invalid-feedback">{state.errors.name}</div>
                      </div>

                      <div className="mb-3">
                        <label>Email Address</label>
                        <input
                          type="email"
                          name="email"
                          className={`form-control ${state.errors.email ? "is-invalid" : ""}`}
                          value={state.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                        />
                        <div className="invalid-feedback">{state.errors.email}</div>
                      </div>

                      <div className="mb-3">
                        <label>Subject</label>
                        <input
                          type="text"
                          name="subject"
                          className={`form-control ${state.errors.subject ? "is-invalid" : ""}`}
                          value={state.subject}
                          onChange={handleChange}
                          placeholder="Enter subject"
                        />
                        <div className="invalid-feedback">{state.errors.subject}</div>
                      </div>

                      <div className="mb-4">
                        <label>Message</label>
                        <textarea
                          name="message"
                          rows="4"
                          className={`form-control ${state.errors.message ? "is-invalid" : ""}`}
                          value={state.message}
                          onChange={handleChange}
                          placeholder="Write your message"
                        />
                        <div className="invalid-feedback">{state.errors.message}</div>
                      </div>

                      <button type="submit" className="btn btn-dark w-100">
                        Send Message
                      </button>
                    </form>

                  </div>
                </div>

                {/* RIGHT SIDE – INFO CARDS */}
                <div className="col-lg-5 col-md-6">
                  <div className="contact-info-box">
                    <h3>Get in touch</h3>
                    <p>
                      We're here to help you plan your perfect trip. Reach out to us
                      and we’ll respond within 24 hours.
                    </p>

                    <div className="info-card">
                      <span>✉️</span>
                      <div>
                        <strong>Email Us</strong>
                        <p>explorekashmir@gmail.com</p>
                      </div>
                    </div>

                    <div className="info-card">
                      <span>📞</span>
                      <div>
                        <strong>Call / WhatsApp</strong>
                        <p>+91 7006XXXXXX</p>
                      </div>
                      
                      
                    </div>
                      <div className="info-card">
                      <span>📍</span>
                      <div>
                        <strong>Visit Us</strong>
                        <p>+91 7006XXXXXX</p>
                      </div>
                      
                      
                    </div>
                      <div className="info-card">
                      <span>🕒</span>
                      <div>
                        <strong>Business Hours</strong>
                        <p>+91 7006XXXXXX</p>
                      </div>
                      
                      
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>
        </div>
      )}
    </Senddata>
  );
};

export default Contact;
