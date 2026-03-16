function Navbar() {
  return (
    <nav>
      <a href="#hero" className="nav-logo">SS.</a>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href="mailto:shakyasaman2000@gmail.com" className="btn btn-dark" style={{ fontSize: '13px', padding: '9px 20px' }}>
        Hire me →
      </a>
    </nav>
  )
}

export default Navbar
