function Hero() {
  return (
    <section id="hero">
      <div className="hero-tag">
        <span className="hero-dot"></span>
        Available for new opportunities
      </div>
      <h1 className="hero-name">
        Saman<br /><em>Shakya.</em>
      </h1>
      <p className="hero-sub">
        Full Stack Developer building type-safe, scalable web apps with the MERN stack, Next.js & PostgreSQL. Focused on scalable logic & API design. Based in Kathmandu, Nepal.
      </p>
      <div className="hero-cta">
        <a href="#projects" className="btn btn-dark">View my work →</a>
        <a href="#contact" className="btn btn-outline">Get in touch</a>
      </div>
      <div className="hero-scroll">
        <span className="scroll-line"></span>
        Scroll to explore
      </div>
    </section>
  )
}

export default Hero
