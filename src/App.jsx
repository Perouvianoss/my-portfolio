import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with payment integration, user authentication, and admin dashboard.',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      icon: '🛒'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates and team collaboration features.',
      tags: ['React', 'Firebase', 'Material-UI'],
      icon: '✓'
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather monitoring dashboard with interactive maps and forecasting.',
      tags: ['React', 'API Integration', 'Charts.js'],
      icon: '🌤️'
    },
    {
      title: 'Social Media Analytics',
      description: 'Analytics platform for tracking social media engagement and performance metrics.',
      tags: ['React', 'D3.js', 'REST API'],
      icon: '📊'
    },
    {
      title: 'Portfolio CMS',
      description: 'Content management system specifically designed for portfolio websites.',
      tags: ['React', 'Node.js', 'PostgreSQL'],
      icon: '📝'
    },
    {
      title: 'Fitness Tracker',
      description: 'Mobile-first fitness tracking application with workout plans and progress monitoring.',
      tags: ['React Native', 'Redux', 'Firebase'],
      icon: '💪'
    }
  ]

  const skills = [
    { name: 'Frontend Development', icon: '💻', description: 'React, Vue, Angular, HTML5, CSS3, JavaScript' },
    { name: 'Backend Development', icon: '⚙️', description: 'Node.js, Python, Java, RESTful APIs' },
    { name: 'Database', icon: '🗄️', description: 'MongoDB, PostgreSQL, MySQL, Redis' },
    { name: 'DevOps', icon: '🚀', description: 'Docker, CI/CD, AWS, Git, GitHub Actions' },
    { name: 'UI/UX Design', icon: '🎨', description: 'Figma, Responsive Design, Accessibility' },
    { name: 'Mobile Development', icon: '📱', description: 'React Native, Progressive Web Apps' }
  ]

  return (
    <div className="app">
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <nav className="nav">
            <div className="logo">GP</div>
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="container">
            <div className="hero-content">
              <p className="hero-greeting">Hi, I'm</p>
              <h1 className="hero-title">George Peroudis</h1>
              <p className="hero-subtitle">Full Stack Developer</p>
              <p className="hero-description">
                I craft exceptional digital experiences with modern web technologies.
                Passionate about creating performant, accessible, and user-friendly applications.
              </p>
              <div className="hero-cta">
                <button className="cta-primary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
                  View My Work
                </button>
                <button className="cta-secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                  Get In Touch
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about section">
          <div className="container">
            <div className="about-content">
              <div className="about-text">
                <h2>About Me</h2>
                <p>
                  I'm a passionate full-stack developer with expertise in building modern web applications.
                  With a strong foundation in both frontend and backend technologies, I bring ideas to life
                  through clean, efficient code.
                </p>
                <p>
                  My approach combines technical excellence with user-centered design, ensuring that every
                  project not only works flawlessly but also delivers an exceptional user experience.
                </p>
                <p>
                  I'm constantly learning and staying up-to-date with the latest trends in web development,
                  always seeking new challenges that push my skills to the next level.
                </p>
              </div>
              <div className="about-image">
                👨‍💻
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="skills section">
          <div className="container">
            <h2 className="section-title">Skills & Expertise</h2>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-card">
                  <div className="skill-icon">{skill.icon}</div>
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="projects section">
          <div className="container">
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article key={index} className="project-card">
                  <div className="project-image">
                    {project.icon}
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <button className="project-link">View Demo</button>
                      <button className="project-link">Source Code</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="container">
            <div className="contact-content">
              <h2>Let's Work Together</h2>
              <p>
                I'm always interested in hearing about new projects and opportunities.
                Feel free to reach out if you'd like to collaborate!
              </p>
              <div className="contact-links">
                <a href="mailto:george@example.com" className="contact-link" aria-label="Email">
                  📧
                </a>
                <a href="https://github.com/GeorgePeroudis" target="_blank" rel="noopener noreferrer" className="contact-link" aria-label="GitHub">
                  💻
                </a>
                <a href="https://linkedin.com/in/georgeperoudis" target="_blank" rel="noopener noreferrer" className="contact-link" aria-label="LinkedIn">
                  💼
                </a>
                <a href="https://twitter.com/georgeperoudis" target="_blank" rel="noopener noreferrer" className="contact-link" aria-label="Twitter">
                  🐦
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} George Peroudis. Built with React + Vite.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
