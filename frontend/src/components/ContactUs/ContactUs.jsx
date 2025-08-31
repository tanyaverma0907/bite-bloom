import React from 'react';
import './ContactUs.css';

const ContactUs = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic (e.g. send data to API)
    alert('Message sent!');
  };

  return (
    <section className="contact-container">
      <h2>Contact Us</h2>
      <p>Have questions or need help with your order? We'd love to hear from you!</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Your Name" name="name" required />
        <input type="email" placeholder="Your Email" name="email" required />
        <textarea placeholder="Your Message" name="message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default ContactUs;
