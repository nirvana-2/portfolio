const experiences = [
  {
    dates: '2026',
    company: 'Bidhee Pvt. Limited',
    role: 'Software Development Intern',
    desc: 'Contributed to real-world software projects at Bidhee Pvt. Limited, gaining hands-on experience in professional development workflows and team collaboration.',
    bullets: [
      'Worked on full-stack features using modern web technologies',
      'Collaborated with senior developers following Agile practices',
      'Participated in code reviews and improved code quality across the codebase',
      'Gained experience with production-level deployment and version control',
    ],
  },
  {
    dates: '2024',
    company: 'Pihu Technologies',
    role: 'Software Development Intern',
    desc: 'Built a full-stack Canteen Management System as the primary intern project — handling everything from database design to UI implementation.',
    bullets: [
      'Designed and developed a Canteen Management System from scratch',
      'Implemented features including menu management, order tracking, and billing',
      'Built the backend with Node.js and Express with a MongoDB/SQL database',
      'Created a responsive frontend UI using React.js',
    ],
  },
]

function Experience() {
  return (
    <section id="experience">
      <p className="section-label">Work history</p>
      <h2 className="exp-header">Experience</h2>
      <div className="exp-list">
        {experiences.map((exp) => (
          <div className="exp-item fade-in" key={exp.company}>
            <div className="exp-meta">
              <div className="exp-dates">{exp.dates}</div>
              <div className="exp-company">{exp.company}</div>
            </div>
            <div>
              <h3 className="exp-role">{exp.role}</h3>
              <p className="exp-desc">{exp.desc}</p>
              <ul className="exp-bullets">
                {exp.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
