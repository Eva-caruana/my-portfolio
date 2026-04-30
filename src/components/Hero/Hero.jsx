import "./Hero.css";
import evaImg from "../../assets/img/eva.webp";

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-disponible">
              <span className="hero-dot"></span>
              DISPONIBLE — ALTERNANCE &amp; STAGE
            </p>

            <h1 className="hero-name">
              Eva
              <br />
              Caruana
            </h1>

            <div className="hero-separator"></div>

            <p className="hero-tagline">
              <span>Développeuse web &amp; mobile en reconversion,</span>
              <span>sensibilité e-commerce et UX.</span>
            </p>

            <p className="hero-stack">
              React · Node.js · React Native · JavaScript
            </p>

            <div className="hero-ctas">
              <a href="#projects" className="hero-btn-primary">
                Voir mes projets
              </a>
              <a href="#contact" className="hero-btn-secondary">
                Me contacter
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/Eva-caruana"
                target="_blank"
                rel="noreferrer"
                className="hero-social-link"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/eva-caruana-4b417b13b/"
                target="_blank"
                rel="noreferrer"
                className="hero-social-link"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img src={evaImg} alt="Eva Caruana" className="hero-photo" />
            <div className="hero-image-border"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
