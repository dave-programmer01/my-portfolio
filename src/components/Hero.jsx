export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-grid"></div>
      <div className="hero-orb hero-orb-1"></div>
      <div className="hero-orb hero-orb-2"></div>
      <div className="hero-orb hero-orb-3"></div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          Open to Opportunities
        </div>

        <h1 className="hero-name">
          Hi, I'm{' '}
          <span className="hero-name-gradient">Adedayo Opabunmi</span>
        </h1>

        <p className="hero-title">Full Stack Developer & Mobile App Engineer</p>

        <p className="hero-description">
          I craft beautiful, performant web and mobile applications with modern
          technologies. Passionate about turning ideas into impactful digital experiences.
        </p>

        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
            View My Work →
          </a>
          <a href="#contact" className="btn btn-outline" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
            Get In Touch
          </a>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="hero-scroll-mouse">
          <div className="hero-scroll-dot"></div>
        </div>
        <span className="hero-scroll-text">Scroll</span>
      </div>
    </section>
  );
}
