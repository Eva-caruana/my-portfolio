import "./Footer.css";

const links = [
  { label: "GitHub", href: "https://github.com/Eva-caruana" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/eva-caruana-4b417b13b/",
  },
  { label: "Email", href: "mailto:evacaruanac@gmail.com" },
];

const Footer = () => {
  //Dynamic date display
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <p className="footer-copy">
            © {year} Eva Caruana — Développeuse Web &amp; Mobile FullStack
          </p>
        </div>
        <div className="footer-links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              // Open external links (http) in a new tab — mailto links stay in the same tab
              target={link.href.startsWith("http") ? "_blank" : undefined}
              // noreferrer prevents the external site from knowing where the visitor came from
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              className="footer-link"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
