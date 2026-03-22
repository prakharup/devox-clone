import React from "react";

export default function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-left">
          <h2>Let's Build Something Great 🚀</h2>
          <p>
            Tell us about your project and we’ll get back within 24 hours.
          </p>
        </div>

        <form className="contact-form">
          <input placeholder="Your Name" />
          <input placeholder="Email Address" />
          <input placeholder="Company (optional)" />
          <textarea placeholder="Describe your project..." rows="5"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}