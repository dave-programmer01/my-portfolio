import { useEffect, useRef } from 'react';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: '🌐',
    iconClass: 'frontend',
    description: 'Building responsive, modern user interfaces',
    skills: [
      { name: 'HTML & CSS', level: 90, color: 'blue' },
      { name: 'JavaScript', level: 85, color: 'purple' },
      { name: 'React.js', level: 85, color: 'cyan' },
      { name: 'Vue.js', level: 75, color: 'green' },
      { name: 'Next.js', level: 75, color: 'pink' },
    ],
  },
  {
    title: 'Mobile Development',
    icon: '📱',
    iconClass: 'mobile',
    description: 'Cross-platform mobile applications',
    skills: [
      { name: 'React Native', level: 85, color: 'cyan' },
      { name: 'Expo', level: 80, color: 'blue' },
      { name: 'Mobile UI/UX', level: 75, color: 'purple' },
    ],
  },
  {
    title: 'Backend Development',
    icon: '⚙️',
    iconClass: 'backend',
    description: 'Scalable server-side solutions',
    skills: [
      { name: 'C#', level: 80, color: 'green' },
      { name: 'ASP.NET', level: 75, color: 'blue' },
      { name: 'Blazor', level: 70, color: 'purple' },
      { name: 'Node.js', level: 80, color: 'cyan' },
    ],
  },
];

export default function Skills() {
  const gridRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.skill-bar');
            bars.forEach((bar) => {
              bar.style.width = bar.dataset.level + '%';
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (gridRef.current) observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">What I Work With</span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-description">
            A diverse toolkit spanning frontend, mobile, and backend development
          </p>
        </div>

        <div className="skills-grid" ref={gridRef}>
          {skillCategories.map((category, i) => (
            <div
              key={category.title}
              className={`skill-category animate-on-scroll animate-delay-${i + 1}`}
            >
              <div className={`skill-category-icon ${category.iconClass}`}>
                {category.icon}
              </div>
              <h3>{category.title}</h3>
              <p className="skill-category-description">{category.description}</p>

              <div className="skill-list">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-info">
                      <span className={`skill-dot ${skill.color}`}></span>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                    <div className="skill-bar-wrapper">
                      <div
                        className="skill-bar"
                        data-level={skill.level}
                        style={{ width: 0 }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
