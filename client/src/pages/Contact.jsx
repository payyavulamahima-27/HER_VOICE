
import React from "react";

function Contact() {
  return (
    <section className="section contact-section">
      <div className="section-heading">
        <h2>Contact Us</h2>
        <p>Get in touch with our project developers.</p>
      </div>

      <div className="contact-card">
        <h3>👩‍💻 Website Developers</h3>

        <div className="developer">
          <h4>Payyavula Mahima</h4>
          <p>Project Developer</p>
          <p>
            📞 Phone:{" "}
            <a href="tel:7416845816">7416845816</a>
          </p>
          <p>
            📧 Email:{" "}
            <a href="mailto:payyavulamahima@gmail.com">
              payyavulamahima@gmail.com
            </a>
          </p>
        </div>

        <hr />

        <div className="developer">
          <h4>Paleti Divya</h4>
          <p>Project Developer</p>
          <p>
            📞 Phone:{" "}
            <a href="tel:6301610637">6301610637</a>
          </p>
          <p>
            📧 Email:{" "}
            <a href="mailto:paletidivya59@gmail.com">
              paletidivya59@gmail.com
            </a>
          </p>
        </div>

        <div className="project-info">
          <h3>Project Information</h3>
          <p><strong>Project:</strong> HER VOICE</p>
          <p><strong>Purpose:</strong> Empower • Educate • Support</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;

