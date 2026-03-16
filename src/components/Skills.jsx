const skills = [
  {
    icon: '⚛',
    title: 'Frontend',
    desc: 'Building responsive, interactive UIs with modern frameworks.',
    tags: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML/CSS'],
  },
  {
    icon: '⚙',
    title: 'Backend',
    desc: 'Designing RESTful APIs and server-side logic that scales.',
    tags: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth'],
  },
  {
    icon: '🗄',
    title: 'Databases',
    desc: 'Structuring and querying data with SQL and NoSQL solutions.',
    tags: ['PostgreSQL', 'MongoDB', 'SQL', 'Mongoose', 'Prisma'],
  },
  {
    icon: '🛠',
    title: 'Tools & DevOps',
    desc: 'Managing workflows, deployments, and version control.',
    tags: ['Git', 'GitHub', 'Vercel', 'Render', 'MongoDB Atlas', 'Neon', 'Postman', 'VS Code'],
  },
]

function Skills() {
  return (
    <section id="skills">
      <p className="section-label">Expertise</p>
      <h2 className="skills-header">Skills & tech stack</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card fade-in" key={skill.title}>
            <div className="skill-icon">{skill.icon}</div>
            <div className="skill-title">{skill.title}</div>
            <div className="skill-desc">{skill.desc}</div>
            <div className="skill-tags">
              {skill.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
