export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get to Know Me</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-image-wrapper animate-on-scroll">
            <div className="about-image-card">
              <div className="about-avatar">👨‍💻</div>
            </div>
            <div className="about-image-decoration"></div>
          </div>

          <div className="about-content animate-on-scroll">
            <h3>A Passionate Developer Building For Impact</h3>
            <p className="about-text">
              I'm Adedayo Opabunmi, a high school graduate with a deep passion for
              software development. From building full websites to creating mobile
              applications, I thrive on turning complex problems into elegant, user-friendly
              solutions.
            </p>
            <p className="about-text">
              My journey in tech has been self-driven and project-focused. Rather than
              waiting for traditional opportunities, I've built real-world applications
              that solve genuine problem from road safety to local service booking
              to social networking. Every project has sharpened my skills across the
              full stack.
            </p>
            <p className="about-text">
              I specialize in modern JavaScript frameworks like React and Vue.js on the
              frontend, React Native for mobile, and C# with ASP.NET and Blazor for
              robust backend systems. I'm always eager to learn, collaborate, and take
              on challenging projects.
            </p>

            <div className="about-stats">
              <div className="about-stat">
                <div className="about-stat-number">3+</div>
                <div className="about-stat-label">Projects Built</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-number">6+</div>
                <div className="about-stat-label">Technologies</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-number">2+</div>
                <div className="about-stat-label">Platforms</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
