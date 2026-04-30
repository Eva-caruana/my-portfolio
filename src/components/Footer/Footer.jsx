import "./Footer.css";

const links = [
  { label: "GitHub", href: "https://github.com/Eva-caruana" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/eva-caruana-4b417b13b/",
  },
  { label: "Email", href: "mailto:evacaruanac@gmail.com" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <p className="footer-copy">
            © {year} Eva Caruana — Développeuse Web Fullstack
          </p>
        </div>
        <div className="footer-links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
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
