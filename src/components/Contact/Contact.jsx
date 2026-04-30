import { useState } from "react";
import "./Contact.css";

const initialForm = { name: "", email: "", message: "" };

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // 'idle' | 'sending' | 'success' | 'error'

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/.netlify/functions/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm(initialForm);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="section-container">
        <div className="section-header">
          <span className="section-num">04</span>
          <p className="section-label">Contact</p>
          <h2 className="section-title">Parlons-en.</h2>
          <div className="section-separator"></div>
        </div>

        <div className="contact-content">
          <div className="contact-intro">
            <p>
              Vous recherchez une développeuse pour une alternance ou un stage ?
              N'hésitez pas à me contacter, je serai ravie d'échanger avec vous.
            </p>
            <a
              href="mailto:evacaruanac@gmail.com"
              className="contact-email-link"
            >
              evacaruanac@gmail.com
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="name" className="contact-field-label">
                Nom
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="contact-input"
                placeholder="Nom"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="email" className="contact-field-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="contact-input"
                placeholder="Email"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="message" className="contact-field-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                className="contact-textarea"
                placeholder="Message"
                rows={5}
              />
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Envoi..." : "Envoyer →"}
            </button>

            {status === "success" && (
              <p className="contact-success">
                Message envoyé ! Je vous réponds bientôt.
              </p>
            )}
            {status === "error" && (
              <p className="contact-error">
                Une erreur est survenue. Écrivez-moi directement:
                evacaruanac@gmail.com
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
