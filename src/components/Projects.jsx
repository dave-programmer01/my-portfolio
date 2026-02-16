const projects = [
  {
    title: 'GoSafe Africa',
    category: 'Mobile Application',
    description:
      'A mobile app for checking and reporting road accidents and traffic incidents in real-time. Features an inbuilt interactive map for live updates, location-based alerts, and community reporting to help keep roads safer across Africa.',
    tech: ['React Native', 'Expo', 'Node.js', 'Maps API'],
    color: '#10b981',
    emoji: '',
  },
  {
    title: 'Serve Hub',
    category: 'Mobile Application',
    description:
      'A local service provider platform where users can discover, compare, and book professionals for various home services from cooking and cleaning to tutoring and maintenance. Features real-time booking, ratings, and service tracking.',
    tech: ['React Native', 'Expo', 'Node.js', 'REST API'],
    color: '#8b5cf6',
    emoji: '',
  },
  {
    title: 'Spotlight',
    category: 'Social Media Platform',
    description:
      'A feature-rich social media application for sharing moments, connecting with friends, and discovering trending content. Built with a modern, intuitive UI and real-time messaging capabilities.',
    tech: ['React', 'Node.js', 'Real-time Chat', 'Cloud Storage'],
    color: '#ec4899',
    emoji: '',
  },
];

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">My Recent Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-description">
            Real-world applications I've built to solve genuine problems
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`project-card animate-on-scroll animate-delay-${i + 1}`}
            >
              <div className="project-image">
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background: `linear-gradient(135deg, ${project.color}22, ${project.color}44)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '4rem',
                  }}
                >
                  {project.emoji}
                </div>
                <div className="project-image-overlay"></div>
              </div>

              <div className="project-content">
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="project-tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
