function About() {
  return (
    <section id="about">
      <p className="section-label">About me</p>
      <div className="about-grid">
        <div>
          <h2 className="about-headline">Building things for the web, one line at a time.</h2>
          <p className="about-text">
            I&apos;m Saman Shakya, a Full Stack Developer from Kathmandu, Nepal. I specialize in building
            type-safe, scalable web applications — from pixel-perfect React frontends to robust Node.js
            APIs and well-structured databases.
          </p>
          <p className="about-text">
            My focus is on scalable logic and API design using the MERN stack, PostgreSQL, TypeScript,
            and Prisma. I enjoy the challenge of building systems that are clean, maintainable, and
            built to last.
          </p>
          <p className="about-text">
            I&apos;m constantly pushing commits, learning new patterns, and turning ideas into working
            software — one pull request at a time.
          </p>
        </div>
        <div>
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-num">1+</div>
              <div className="stat-label">Years of experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">6+</div>
              <div className="stat-label">Projects completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">5+</div>
              <div className="stat-label">Technologies mastered</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">∞</div>
              <div className="stat-label">Lines of code written</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
