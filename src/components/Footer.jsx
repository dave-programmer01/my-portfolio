export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <a href="#home" className="footer-logo">
          AO<span style={{ color: 'var(--accent-blue)' }}>.</span>
        </a>

        <p className="footer-text">
          © {year} Adedayo Opabunmi. Built with React & passion.
        </p>

        <div className="footer-links">
          <a href="#about" className="footer-link">About</a>
          <a href="#projects" className="footer-link">Projects</a>
          <a href="#contact" className="footer-link">Contact</a>
        </div>
      </div>
    </footer>
  );
}
