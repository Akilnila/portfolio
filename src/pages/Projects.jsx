const projects = [
  {
    title: 'QuizWeb',
    description:
      'A full-stack web-based quiz platform built with Spring Boot. Features user authentication, admin controls, live quiz sessions, a leaderboard, and result tracking. Includes separate dashboards for admins and players.',
    tech: ['Java', 'Spring Boot', 'Thymeleaf', 'HTML/CSS', 'MVC Architecture'],
    github: 'https://github.com/Akilnila/QuizWeb',
    status: 'completed',
  },
  {
    title: 'Powerloom Management System',
    description:
      'A management system for powerloom operations handling production tracking, inventory management, and operational data with a NoSQL database backend.',
    tech: ['Java', 'MongoDB'],
    github: 'https://github.com/Akilnila/powerloom-management-system',
    status: 'completed',
  },
]

function Projects() {
  return (
    <div className="projects">
      <h2>Projects</h2>
      <p className="projects-subtitle">Things I've built</p>

      {projects.map(p => (
        <div key={p.title} className="project-card">
          <div className="project-header">
            <h3>{p.title}</h3>
            <span className={`project-status ${p.status}`}>
              {p.status === 'completed' ? '✓ Completed' : '🔧 In Progress'}
            </span>
          </div>

          <p className="project-desc">{p.description}</p>

          <div className="project-tech">
            {p.tech.map(t => (
              <span key={t} className="tech-tag">{t}</span>
            ))}
          </div>

          <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
            View on GitHub →
          </a>
        </div>
      ))}
    </div>
  )
}

export default Projects