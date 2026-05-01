import "./About.css";

const infos = [
  {
    label: "Formation",
    value: "Concepteur Développeur d'Applications - RNCP niv. 6",
  },
  { label: "École", value: "Le Reacteur - Bootcamp" },
  { label: "Disponibilité", value: "Stage ou alternance 18 mois" },
  { label: "Localisation", value: "France" },
  { label: "Email", value: "evacaruanac@gmail.com" },
];

const About = () => {
  return (
    <section id="about" className="about">
      <div className="section-container">
        <div className="section-header">
          <span className="section-num">01</span>
          <p className="section-label">À propos</p>
          <h2 className="section-title">Qui suis-je ?</h2>
          <div className="section-separator"></div>
        </div>

        <div className="about-content">
          <div className="about-bio">
            <p>
              Après plusieurs années à analyser les comportements d'achat et
              travailler avec des équipes e-commerce, j'ai choisi de passer au
              développement web pour aller plus loin dans la conception produit.
            </p>
            <p>
              Aujourd'hui, je conçois et développe des interfaces en React et
              React Native, qui ne sont pas seulement visuelles, mais pensées
              pour répondre à des enjeux concrets : compréhension utilisateur,
              fluidité des parcours et logique derrière chaque interaction.
            </p>
            <p>
              Je recherche une{" "}
              <strong className="about-highlight">alternance de 18 mois</strong>{" "}
              au rythme de 1 semaine école et 3 semaines entreprise ou un{" "}
              <strong className="about-highlight">stage</strong> pour continuer
              à apprendre et contribuer à des projets ambitieux.
            </p>
          </div>

          <div className="about-infos">
            {infos.map((info) => (
              <div key={info.label} className="about-info-item">
                <span className="about-info-label">{info.label}</span>
                <span className="about-info-value">{info.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
