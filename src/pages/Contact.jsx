import { useState } from "react";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

import {
  createWhatsAppMessageLink,
  WHATSAPP_LINK,
} from "../constants/contact";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    topic: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = [
      "Hello NEXORA! I would like some guidance.",
      "",
      `Name: ${formData.name.trim()}`,
      `Topic: ${formData.topic}`,
      "",
      "Message:",
      formData.message.trim(),
    ].join("\n");

    window.location.href = createWhatsAppMessageLink(message);
  };

  return (
    <main className="contact-page">
      <section className="contact-hero" aria-labelledby="contact-title">
        <span className="section-eyebrow">LET'S TALK</span>
        <h1 id="contact-title">
          Your next step
          <br />
          starts with a <span>conversation.</span>
        </h1>
        <p>
          Tell us what you are exploring. Our guidance team can help you
          understand your college and course options.
        </p>
      </section>

      <section className="contact-content" aria-label="Contact NEXORA">
        <div className="contact-details">
          <div className="contact-section-heading">
            <span className="section-eyebrow">GET IN TOUCH</span>
            <h2>We’re here to help you find your way.</h2>
          </div>

          <a
            className="contact-method"
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-method-icon">
              <MessageCircle size={21} />
            </span>
            <span className="contact-method-copy">
              <span className="contact-method-label">WHATSAPP</span>
              <strong>Chat with our guidance team</strong>
              <span>Ask about colleges, courses, or next steps.</span>
            </span>
            <ArrowUpRight className="contact-method-arrow" size={18} />
          </a>

          <div className="contact-region">
            <span className="contact-method-icon">
              <MapPin size={21} />
            </span>
            <span className="contact-method-copy">
              <span className="contact-method-label">WHERE WE GUIDE</span>
              <strong>Kerala &amp; Karnataka</strong>
              <span>Explore institutions across both regions.</span>
            </span>
          </div>

          <p className="contact-note">
            Your message is prepared in WhatsApp. It is not saved or sent to a
            NEXORA website database.
          </p>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <span className="section-eyebrow">SEND AN ENQUIRY</span>
            <h2>How can we guide you?</h2>
            <p>Complete the form to open a message in WhatsApp.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                autoComplete="name"
                id="contact-name"
                name="name"
                onChange={handleChange}
                placeholder="Enter your name"
                required
                value={formData.name}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-topic">What would you like help with?</label>
              <select
                id="contact-topic"
                name="topic"
                onChange={handleChange}
                required
                value={formData.topic}
              >
                <option disabled value="">
                  Choose a topic
                </option>
                <option value="College options">College options</option>
                <option value="Course guidance">Course guidance</option>
                <option value="Admission enquiry">Admission enquiry</option>
                <option value="Other">Something else</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                onChange={handleChange}
                placeholder="Tell us what you’re looking for"
                required
                rows="4"
                value={formData.message}
              />
            </div>

            <button className="contact-submit" type="submit">
              Continue in WhatsApp
              <ArrowUpRight size={18} />
            </button>
            <p className="contact-form-disclaimer">
              WhatsApp will open with your message ready to review and send.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
