import { useState } from 'react'

const projects = [
  {
    emoji: '🏠',
    bg: '#eef0f8',
    title: 'Real Estate App',
    desc: 'A modern real estate application for browsing, listing, and managing properties. Built with a type-safe TypeScript stack for a smooth, scalable experience.',
    tags: ['TypeScript', 'React', 'Node.js'],
    github: 'https://github.com/nirvana-2/real-estate-app',
    live: 'https://hamronepali-real-estate.vercel.app',
    credentials: [
      { role: 'Admin', email: 'admin@hamrorealestate.com', password: 'password123' },
      { role: 'Landlord', email: 'rajesh.sharma@gmail.com', password: 'password123' },
      { role: 'Tenant', email: 'priya.gurung@gmail.com', password: 'password123' },
    ],
  },
  {
    emoji: '🛒',
    bg: '#f0ede8',
    title: 'E-Commerce Project',
    desc: 'A full-featured e-commerce platform with product listings, cart management, and checkout flow built with JavaScript and the MERN stack.',
    tags: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/nirvana-2/e-commerce-project',
    live: 'https://e-commerce-project-eta-dun.vercel.app',
    credentials: [
      { role: 'Admin', email: 'admin@myshop.com', password: 'admin123' },
      { role: 'User', email: 'saman@example.com', password: 'user1234' },
    ],
  },
  {
    emoji: '🍽',
    bg: '#eaf0e8',
    title: 'Canteen Management System',
    desc: 'A complete canteen management system built during my internship at Pihu Technologies — featuring menu management, order tracking, and billing.',
    tags: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/nirvana-2/Canteen-management-system',
    live: 'https://canteen-management-system-rho.vercel.app',
    credentials: [
      { role: 'Admin', email: 'admin@canteen.com', password: 'admin123' },
      { role: 'Staff', email: 'staff@canteen.com', password: 'staff123' },
      { role: 'Student', email: 'saman@canteen.com', password: 'student123' },
    ],
  },
  {
    emoji: '💸',
    bg: '#f0ece8',
    title: 'Expense Splitter',
    desc: 'A full-stack MERN application for splitting expenses among friends and groups — track who owes what with a clean, intuitive interface.',
    tags: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/nirvana-2/expense-tracking-app-expense-splitter-',
    live: 'https://expense-tracking-app-expense-splitt.vercel.app',
    credentials: [
      { role: 'Saman Shakya', email: 'saman@example.com', password: 'password123' },
      { role: 'Priya Sharma', email: 'priya@example.com', password: 'password123' },
      { role: 'Rahul Thapa', email: 'rahul@example.com', password: 'password123' },
    ],
  },
  {
    emoji: '✅',
    bg: '#ece8f0',
    title: 'Todo List App',
    desc: 'A todo app with a complete backend and database — not just a frontend exercise. Full CRUD with persistent storage and a clean UI.',
    tags: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/nirvana-2/toDo-list',
    live: 'https://to-do-list-sigma-taupe-18.vercel.app',
    credentials: null,
  },
  {
    emoji: '⚙',
    bg: '#f8eef0',
    title: 'Backend CMS',
    desc: 'The backend API for the Canteen Management System — RESTful API built with Node.js and Express, handling all business logic and data operations.',
    tags: ['JavaScript', 'Node.js', 'Express', 'REST API'],
    github: 'https://github.com/nirvana-2/backend-cms',
    live: null,
    credentials: null,
  },
]

function CredentialsModal({ project, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-row">
            <span className="modal-emoji">{project.emoji}</span>
            <div>
              <h3 className="modal-title">{project.title}</h3>
              <p className="modal-subtitle">Demo credentials to log in</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-creds">
          <table className="creds-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Email</th>
                <th>Password</th>
              </tr>
            </thead>
            <tbody>
              {project.credentials.map((cred, i) => (
                <tr key={i}>
                  <td><span className="cred-role">{cred.role}</span></td>
                  <td><span className="cred-email">{cred.email}</span></td>
                  <td><code className="cred-pass">{cred.password}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="modal-footer">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="modal-live-btn"
          >
            Open Live Demo →
          </a>
        </div>
      </div>
    </div>
  )
}

function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  const handleLiveClick = (project) => {
    if (project.credentials) {
      setActiveProject(project)
    } else {
      window.open(project.live, '_blank')
    }
  }

  return (
    <section id="projects">
      <p className="section-label">Selected work</p>
      <h2 className="projects-header">Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card fade-in" key={project.title}>
            <div className="project-img" style={{ background: project.bg }}>
              {project.emoji}
            </div>
            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="skill-tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-footer">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  GitHub →
                </a>
                {project.live && (
                  <button
                    className="project-link live-btn"
                    onClick={() => handleLiveClick(project)}
                  >
                    Live Demo →
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeProject && (
        <CredentialsModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  )
}

export default Projects
