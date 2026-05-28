const skillGroups = [
  {
    category: 'Languages',
    items: ['Java', 'C', 'SQL']
  },
  {
    category: 'Frontend',
    items: ['React', 'HTML', 'CSS']
  },
  {
    category: 'Frameworks & Tools',
    items: ['Spring Boot', 'Thymeleaf', 'Git', 'MongoDB', 'Bubble.io']
  },
]

function Skills() {
  return (
    <div className="skills">
      <h2>Skills</h2>
      <p className="section-subtitle">Technologies I work with</p>

      {skillGroups.map(group => (
        <div key={group.category} className="skill-group">
          <p className="skill-category">{group.category}</p>
          <div className="skills-grid">
            {group.items.map(skill => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Skills