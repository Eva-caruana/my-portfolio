import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // 'idle' | 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState("");

  // onChange fonction for inputs
  const handleChange = (setter) => {
    return (ev) => {
      setter(ev.target.value);
    };
  };

  // function activated with send input
  const handleSubmit = async (ev) => {
    //avoid page refresh
    ev.preventDefault();
    // activate sendind status
    setStatus("sending");

    try {
      //send form infos to netlify function, JSON.stringify convert the object in Json to send it
      const res = await fetch("/.netlify/functions/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, email: email, message: message }),
      });
      //if success empty inputs
      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        // iff err on read error msg received by function and display it
        const data = await res.json();
        setErrorMsg(data.error || "Une erreur est survenue.");
        setStatus("error");
      }
      // iff fail error msg
    } catch (err) {
      setErrorMsg("Une erreur est survenue.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="section-container">
        <div className="section-header">
          <span className="section-num">04</span>
          <p className="section-label">Contact</p>
          <h2 className="section-title">Parlons-en.</h2>
          <div className="section-separator"></div>
        </div>
        {/* left column */}
        <div className="contact-content">
          <div className="contact-intro">
            <p>
              Vous recherchez une développeuse pour une alternance ou un stage ?
              N'hésitez pas à me contacter, je serai ravie d'échanger avec vous.
            </p>
          </div>
          {/* Right column */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="name" className="contact-field-label">
                Nom
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={handleChange(setName)}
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
                value={email}
                onChange={handleChange(setEmail)}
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
                value={message}
                onChange={handleChange(setMessage)}
                required
                className="contact-textarea"
                placeholder="Message"
                rows={5}
              />
            </div>

            <button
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
                {errorMsg} Écrivez-moi directement à evacaruanac@gmail.com
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
