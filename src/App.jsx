import './App.css'

function App() {
  return (
    <>
      <nav>
        <h3>Cerine</h3>

        <ul>
          <li>About</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero">
        <h1>Hello, I'm Cerine</h1>

        <h2>Junior Full-Stack Developer & CS Graduate</h2>

        <p>
          I build modern, responsive, and user-friendly web experiences.
        </p>

        <div className="hero-buttons">

          <a
            href="https://github.com/batachcerine-netizen"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>Visit My GitHub</button>
          </a>

          <a
            href="https://www.linkedin.com/in/cerine-batach-075a25301/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="secondary-btn">
              LinkedIn
            </button>
          </a>

        </div>
      </section>

      <section className="about">
        <h2>About Me</h2>

        <p>
          I'm a Computer Systems graduate passionate about development,
          UI design, and building responsive web applications using modern
          technologies like React, JavaScript, PHP, and Java.
        </p>
      </section>

      <section className="skills">
        <h2>Skills</h2>

        <div className="skill-list">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>PHP</span>
          <span>Java</span>
          <span>MySQL</span>
          <span>Responsive Design</span>
          <span>Git & GitHub</span>
        </div>
      </section>

      <section className="projects">
        <h2>Projects</h2>

        <p className="projects-text">
          Explore my web, mobile, and software development projects on GitHub.
        </p>

        <a
          href="https://github.com/batachcerine-netizen"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="github-btn">
            View My Projects
          </button>
        </a>
      </section>

      <section className="contact">
        <h2>Contact</h2>
        <p> Feel free to contact me through email or social media.</p>

        <p>Email: batachcerine@gmail.com</p>

        <div className="hero-buttons">

          <a
            href="https://github.com/batachcerine-netizen"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>GitHub</button>
          </a>

          <a
            href="https://www.linkedin.com/in/cerine-batach-075a25301/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="secondary-btn">
              LinkedIn
            </button>
          </a>

        </div>
      </section>
    </>
  )
}

export default App