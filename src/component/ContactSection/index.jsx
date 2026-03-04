import React, { useState } from "react";
import "./index.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 👉 apna WhatsApp number yaha daalo (country code ke saath, no +)
    const phoneNumber = "917999531689";

    const text = `Hello Suraj 👋

Name: ${form.name}
Email: ${form.email}
Message: ${form.message}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="contact-section py-5" id="contact">
      <div className="container">
        <h2 className="text-center mb-4 section-title">Contact Me</h2>

        <form className="contact-card mx-auto p-4" onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            name="email"
            type="email"
            placeholder="Your Email"
            onChange={handleChange}
            required
          />

          <textarea
            className="form-control mb-3"
            name="message"
            rows="4"
            placeholder="Your Message"
            onChange={handleChange}
            required
          ></textarea>

          <button className="btn btn-success w-100 fw-semibold">
            💬 Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;