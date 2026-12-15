import React from 'react';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin,
  Code2, BrainCircuit, Database, Sparkles, ExternalLink, Download,
  GraduationCap, Award, Menu
} from 'lucide-react';

const projects = [
  {
    number: '01',
    title: 'Marine Debris Detection',
    type: 'Computer Vision · Environmental AI',
    description: 'An AI-based system to detect and classify marine debris in underwater images using a Vision Transformer, with pollution severity assessment for environmental monitoring.',
    tags: ['Python', 'Vision Transformer', 'Deep Learning'],
    icon: '🌊'
  },
  {
    number: '02',
    title: 'AI in Drug Discovery',
    type: 'Generative AI · Research',
    description: 'Explored molecular generation and drug design using Transformers and diffusion models, as part of a macro-equivariant diffusion approach.',
    tags: ['Python', 'PyTorch', 'Transformers', 'Diffusion Models'],
    icon: '🧬'
  },
  {
    number: '03',
    title: 'RAG Chatbot',
    type: 'Generative AI · Full Stack',
    description: 'A retrieval-augmented generation workflow that retrieves relevant information from a knowledge base and uses an LLM to generate context-grounded answers.',
    tags: ['Python', 'FastAPI', 'ChromaDB', 'OpenAI'],
    icon: '✨'
  },
  {
    number: '04',
    title: 'Social Media Platform',
    type: 'Full-Stack Development',
    description: 'Built a full-stack social platform with JWT authentication, posts, likes, comments, username search, and real-time messaging. Implemented notifications with Redis and Celery and used PostgreSQL for data management.',
    tags: ['Node.js', 'JWT', 'Socket.IO', 'Redis', 'PostgreSQL'],
    icon: '💬'
  },
  {
    number: '05',
    title: 'Gravity Lights',
    type: 'Prototype · Sustainable Technology',
    description: 'Designed a prototype that generates light using gravity: a manually lifted weight slowly descends to produce energy that powers an LED.',
    tags: ['Prototype', 'Energy', 'Innovation'],
    icon: '💡'
  }
];

const skillGroups = [
  { icon: Code2, title: 'Programming & Web', skills: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'HTML', 'CSS', 'React', 'Node.js'] },
  { icon: BrainCircuit, title: 'AI & Machine Learning', skills: ['Artificial Intelligence', 'Machine Learning', 'Regression', 'Classification', 'ANN', 'CNN', 'Transformers', 'NLP'] },
  { icon: Database, title: 'Data & Tools', skills: ['MongoDB', 'PostgreSQL', 'Redis', 'ChromaDB'] }
];

function App() {
  return (
    <div className="site-shell">
      <div className="glow glow-one" /><div className="glow glow-two" />
      <header className="navbar">
        <a className="brand" href="#home"><span className="brand-mark">GV</span><span>Gopu Varshini</span></a>
        <nav>
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#achievements">Achievements</a>
        </nav>
        <a className="nav-contact" href="#contact">Let's connect <ArrowUpRight size={15}/></a>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO INTERNSHIP OPPORTUNITIES</div>
            <h1>Building ideas<br/>into <span className="gradient-text">intelligent</span><br/>experiences.</h1>
            <p className="hero-sub">Hi, I'm <strong>Gopu Varshini</strong> — an AI &amp; Machine Learning student and developer who enjoys building useful applications and exploring intelligent technologies.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={17}/></a>
              <a className="button button-secondary" href="/resume.docx" download><Download size={16}/> Download resume</a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/gopuvarshini14-creator" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/></a>
              <a href="https://www.linkedin.com/in/gopuvarshini018902316" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a>
              <a href="mailto:varshinigopu14@gmail.com" aria-label="Email"><Mail size={19}/></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a"></div><div className="orbit orbit-b"></div>
            <div className="profile-card">
              <div className="profile-top"><span>PORTFOLIO / 2026</span><Sparkles size={17}/></div>
              <div className="avatar">GV</div>
              <h2>Gopu Varshini</h2>
              <p>AI &amp; ML Student · Developer</p>
              <div className="profile-divider"></div>
              <div className="profile-meta"><span><MapPin size={14}/> Hyderabad, India</span><span><GraduationCap size={15}/> B.Tech · AIML</span></div>
              <div className="cgpa"><span>ACADEMIC PERFORMANCE</span><strong>9.5 <small>/ 10 CGPA</small></strong></div>
            </div>
            <div className="float-chip chip-ai"><BrainCircuit size={16}/> AI / ML</div>
            <div className="float-chip chip-code"><Code2 size={16}/> Developer</div>
          </div>
          <div className="scroll-note"><span></span> SCROLL TO EXPLORE</div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <div className="about-grid">
            <h2 className="section-heading">Curious by nature.<br/><span className="muted-heading">Driven to build.</span></h2>
            <div className="about-text">
              <p>I'm a third-year B.Tech student at <strong>Keshav Memorial Institute of Technology</strong>, specializing in Artificial Intelligence and Machine Learning.</p>
              <p>I enjoy creating web applications, experimenting with AI concepts, and solving problems through technology. I'm eager to learn from real-world challenges and contribute to meaningful projects.</p>
              <div className="about-facts"><div><strong>9.5</strong><span>CGPA</span></div><div><strong>5</strong><span>Featured projects</span></div><div><strong>2028</strong><span>Expected graduation</span></div></div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-label">02 / WHAT I WORK WITH</div>
          <div className="section-intro"><h2 className="section-heading">Skills &amp; <span className="gradient-text">technologies.</span></h2><p>A growing toolkit for turning ideas into practical solutions.</p></div>
          <div className="skills-grid">
            {skillGroups.map(group => { const Icon = group.icon; return <article className="skill-card" key={group.title}><div className="skill-icon"><Icon size={21}/></div><h3>{group.title}</h3><div className="tags">{group.skills.map(skill => <span className="tag" key={skill}>{skill}</span>)}</div></article>; })}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-label">03 / SELECTED WORK</div>
          <div className="section-intro"><h2 className="section-heading">Projects that turn<br/><span className="muted-heading">curiosity into creation.</span></h2><p>A selection of academic and personal projects across AI, software, and innovation.</p></div>
          <div className="projects-grid">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className="project-card-top"><span className="project-number">{project.number} / 05</span><span className="project-emoji">{project.icon}</span></div>
              <div className="project-type">{project.type}</div><h3>{project.title}</h3><p>{project.description}</p>
              <div className="tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
            </article>)}
          </div>
          <p className="project-note">Project links can be added here when your repositories or live demos are ready.</p>
        </section>

        <section className="section achievements-section" id="achievements">
          <div className="section-label">04 / MILESTONES</div>
          <div className="section-intro"><h2 className="section-heading">Achievements &amp;<br/><span className="muted-heading">recognition.</span></h2></div>
          <div className="achievement-list">
            <div className="achievement"><div className="achievement-icon"><Award size={21}/></div><div><h3>Queen Scholarship</h3><p>Selected at the national level by Smile Foundation.</p></div><span className="achievement-arrow">↗</span></div>
            <div className="achievement"><div className="achievement-icon"><BrainCircuit size={21}/></div><div><h3>AI/ML Workshop — IIT Hyderabad</h3><p>Certificate of participation in an AI/ML workshop.</p></div><span className="achievement-arrow">↗</span></div>
            <div className="achievement"><div className="achievement-icon"><Code2 size={21}/></div><div><h3>GirlScript Summer of Code 2026</h3><p>Contributor to an open-source community program.</p></div><span className="achievement-arrow">↗</span></div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-label">05 / GET IN TOUCH</div>
          <div className="contact-panel">
            <div><p className="contact-kicker">HAVE AN OPPORTUNITY OR AN IDEA?</p><h2>Let's build<br/><span className="gradient-text">something great.</span></h2><p className="contact-desc">I'm open to internship opportunities, collaborations, and conversations about technology.</p></div>
            <div className="contact-links">
              <a href="mailto:varshinigopu14@gmail.com"><Mail size={18}/><span>varshinigopu14@gmail.com</span><ArrowUpRight size={16}/></a>
              <a href="tel:+917893112584"><Phone size={18}/><span>+91 78931 12584</span><ArrowUpRight size={16}/></a>
              <a href="https://www.linkedin.com/in/gopuvarshini018902316" target="_blank" rel="noreferrer"><Linkedin size={18}/><span>LinkedIn profile</span><ArrowUpRight size={16}/></a>
              <a href="https://github.com/gopuvarshini14-creator" target="_blank" rel="noreferrer"><Github size={18}/><span>GitHub profile</span><ArrowUpRight size={16}/></a>
            </div>
          </div>
        </section>
      </main>
      <footer><a className="brand" href="#home"><span className="brand-mark">GV</span><span>Gopu Varshini</span></a><span>Designed &amp; built with curiosity. © 2026</span><a href="#home" className="back-top">Back to top ↑</a></footer>
    </div>
  );
}

export default App;
