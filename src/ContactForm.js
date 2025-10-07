// ContactForm.js
import React, { useState } from "react";
import axios from "axios";
import "./ContactForm.css";

// Use absolute Drupal base URL to bypass dev proxy issues
const API_BASE = process.env.REACT_APP_API_BASE_URL || "http://elias-portfolio-drupal10-app.lndo.site";
const TOKEN_URL = `${API_BASE}/session/token`;
const FORM_URL = `${API_BASE}/entity/contact_message?_format=json`;

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    mail: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  // Update form data as user types
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      // 1️⃣ Try to fetch CSRF token; continue without it if the route is unavailable (404)
      let token = null;
      try {
        const tokenRes = await axios.get(TOKEN_URL);
        token = tokenRes.data;
      } catch (tokenErr) {
        if (tokenErr?.response?.status !== 404) {
          throw tokenErr;
        }
      }

      // 2️⃣ Build the contact_message entity payload (Drupal core Contact module)
      const payload = {
        contact_form: [{ target_id: "contact_me" }], // replace if your form machine name differs
        // Core fields
        name: [{ value: formData.name }],
        mail: [{ value: formData.mail }],
        subject: [{ value: formData.subject }],
        message: [{ value: formData.message }],
        // Custom fields on your contact_message bundle
        field_name: [{ value: formData.name }],
        field_email: [{ value: formData.mail }],
      };

      // 3️⃣ Send POST request to Drupal
      await axios.post(
        FORM_URL,
        payload,
        {
          headers: {
            ...(token ? { "X-CSRF-Token": token } : {}),
            "Content-Type": "application/json",
          },
        }
      );

      // 4️⃣ Success: reset form and show message
      setStatus("Message sent successfully!");
      setFormData({ name: "", mail: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      const backendMessage = err?.response?.data ? JSON.stringify(err.response.data) : "";
      setStatus(`Failed to send message. ${backendMessage}`);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="mail"
        placeholder="Email"
        value={formData.mail}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="subject"
        placeholder="Subject"
        value={formData.subject}
        onChange={handleChange}
      />
      <textarea
        name="message"
        placeholder="Message"
        value={formData.message}
        onChange={handleChange}
        required
      />
      <button type="submit">Send</button>
      <p className="status-message">{status}</p>
    </form>
  );
};

export default ContactForm;
