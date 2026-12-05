import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Github, Linkedin,
  Instagram, Menu, Moon, Sun, X, Code2, Layers3, Server, Database,
  Send, Sparkles, BriefcaseBusiness, GraduationCap, ExternalLink
} from 'lucide-react';

const profile = {
  name: 'Olahanmi Wealth Olaoye',
  brand: 'The Great Man Concept',
  role: 'Fullstack Software Developer',
  intro: 'I build more than ideas. I build digital products that solve real-world problems.',
  email: 'olujidewealth3@gmail.com',
  github: 'https://github.com/Wealth777',
  linkedin: 'https://www.linkedin.com/in/wealth-olaoye-55b56b27a',
  instagram: 'https://www.instagram.com/thegreatman_concept?hvrq=eHFhcjRoeG9jNzJ5'
};

const projects = [
  {
    slug: 'campustrade',
    name: 'CampusTrade',
    type: 'E-commerce platform',
    year: '2026',
    featured: true,
    number: '01',
    description: 'A student-focused marketplace concept connecting campus vendors with buyers.',
    contribution: 'Fullstack development',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit'],
    github: 'https://github.com/Wealth777/school-management-system',
    accent: 'lime'
  },
  {
    slug: 'pixhaven',
    name: 'PixHaven',
    type: 'Image gallery',
    year: '2025',
    featured: true,
    number: '02',
    description: 'An image gallery project built around browsing and presenting visual content.',
    contribution: 'Personal project',
    stack: ['JavaScript', 'Firebase'],
    github: 'https://github.com/Wealth777/PixHaven_Gallary_with_firebase',
    accent: 'blue'
  },
  {
    slug: 'calculator',
    name: 'Calculator',
    type: 'Utility application',
    year: '2025',
    featured: true,
    number: '03',
    description: 'A browser-based calculator project focused on interactive calculations.',
    contribution: 'Personal project',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Wealth777/codealpha-calculator-project',
    accent: 'red'
  },
  {
    slug: 'fintrack',
    name: 'FinTrack',
    type: 'Finance application',
    year: '2025',
    featured: false,
    number: '04',
    description: 'A finance tracking project. My contribution focused on frontend development.',
    contribution: 'Frontend Developer',
    stack: ['React'],
    github: 'https://github.com/Wealth777/FinTrack',
    accent: 'violet'
  },
  {
    slug: 'school-management-system',
    name: 'School Management System',
    type: 'Education platform',
    year: '2026',
    featured: false,
    number: '05',
    description: 'A collaborative school management project focused on coordinating school workflows.',
    contribution: 'Project Management and Backend Development',
    stack: ['Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/Wealth777/school-management-system',
    accent: 'orange'
  }
];

const skills = [
  ['HTML', 'Advanced'], ['CSS', 'Advanced'], ['Bootstrap', 'Advanced'],
  ['JavaScript', 'Advanced'], ['React.js', 'Advanced'], ['Node.js', 'Advanced'],
  ['Express.js', 'Advanced'], ['MongoDB', 'Advanced'], ['Mongoose', 'Advanced'],
  ['REST API Development', 'Advanced'], ['Redux Toolkit', 'Advanced'], ['Git & GitHub', 'Advanced']
];

function Header({ theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const links = [['Home', '/'], ['About', '/about'], ['Projects', '/projects'], ['Journal', '/journal'], ['Contact', '/contact']];
  return <header className="site-header">
    <div className="nav-wrap">
      <Link to="/" className="wordmark" onClick={() => setOpen(false)} aria-label="The Great Man Concept home"><span className="wordmark-mark">T</span><span>TGMC<span className="wordmark-dot">.</span></span></Link>
      <button className="icon-btn mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle colour theme">{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button>
      </nav>
    </div>
  </header>;
}

function Footer() {
  return <footer className="footer"><div className="footer-top"><Link to="/" className="wordmark"><span className="wordmark-mark">T</span><span>TGMC<span className="wordmark-dot">.</span></span></Link><p>Building useful things with code.</p><a className="back-top" href="#top">Back to top ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} The Great Man Concept</span><span>Designed and developed by Olahanmi Wealth Olaoye</span></div></footer>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function ProjectCard({ project, index }) {
  return <motion.article className={`project-card accent-${project.accent}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: index * .06 }}>
    <Link to={`/projects/${project.slug}`} className="project-visual" aria-label={`View ${project.name} details`}>
      <span className="project-number">{project.number} / PROJECT</span>
      <div className="visual-shape"><span>{project.name.slice(0, 1)}</span></div>
      <span className="visual-open"><ArrowUpRight size={22} /></span>
      <span className="visual-type">{project.type}</span>
    </Link>
    <div className="project-info"><div><h3><Link to={`/projects/${project.slug}`}>{project.name}</Link></h3><p>{project.description}</p></div><span className="project-year">{project.year}</span></div>
    <div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
  </motion.article>;
}

function Home() {
  const featured = projects.filter(project => project.featured);
  return <>
    <main id="top">
      <section className="hero section-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.div className="availability" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><span className="status-dot" /> OPEN TO MEANINGFUL OPPORTUNITIES</motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>I build digital<br /><span className="outline-text">solutions</span> that<br />move ideas forward<span className="red-dot">.</span></motion.h1>
            <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }}>{profile.intro}</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}><Link to="/projects" className="button button-primary">Explore my work <ArrowUpRight size={18} /></Link><Link to="/contact" className="button button-quiet">Let's talk <ArrowRight size={17} /></Link></motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}>
            <div className="art-grid" /><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core"><span>W</span></div><span className="art-label label-top">THINK / BUILD / IMPROVE</span><span className="art-label label-bottom">FULLSTACK DEVELOPER · NG</span><span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
          </motion.div>
        </div>
        <div className="hero-meta"><span>BASED IN NIGERIA</span><span>SCROLL TO EXPLORE <ArrowDown size={14} /></span><span>AVAILABLE FOR REMOTE WORK</span></div>
      </section>
      <section className="intro-strip"><div className="strip-inner"><span className="eyebrow">A LITTLE ABOUT MY APPROACH</span><p>From the first idea to the final endpoint, I care about <em>how things work</em>, <em>how people use them</em>, and <em>the problems they solve</em>.</p><Link to="/about" className="text-link">More about me <ArrowUpRight size={16} /></Link></div></section>
      <section className="section-shell projects-section"><SectionHeading eyebrow="SELECTED WORK / 01—03" title="A few things I've built." text="A selection of projects that reflect my approach to product development and problem solving." /><div className="project-grid">{featured.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div><div className="section-end"><span>MORE EXPERIMENTS, MORE SOLUTIONS.</span><Link to="/projects" className="button button-outline">View all projects <ArrowRight size={17} /></Link></div></section>
      <section className="capabilities-section"><div className="section-shell"><SectionHeading eyebrow="WHAT I BRING / 02" title="From interface to infrastructure." text="I work across the stack, connecting thoughtful interfaces with dependable backend systems." /><div className="capability-grid"><article><Code2 /><span>01 / FRONTEND</span><h3>Interfaces with purpose.</h3><p>Building responsive, accessible interfaces with React and modern JavaScript.</p></article><article><Server /><span>02 / BACKEND</span><h3>Systems that work.</h3><p>Designing APIs, application logic and backend services with Node.js and Express.</p></article><article><Database /><span>03 / DATA</span><h3>Structured information.</h3><p>Working with MongoDB and Mongoose to model and manage application data.</p></article></div></div></section>
      <section className="cta-section section-shell"><span className="eyebrow">HAVE A PROBLEM TO SOLVE?</span><h2>Let's build something<br /><span className="outline-text">that matters.</span></h2><Link to="/contact" className="button button-primary">Start a conversation <ArrowUpRight size={18} /></Link></section>
    </main>
  </>;
}

function About() {
  return <main className="page-shell section-shell"><div className="page-intro"><span className="eyebrow">ABOUT / THE PERSON BEHIND THE CODE</span><h1>Curious by nature.<br /><span className="outline-text">Developer by choice.</span></h1><p>I'm Olahanmi Wealth Olaoye, a fullstack software developer focused on building practical digital products and solving real-world problems.</p></div>
    <div className="about-layout"><section className="about-story"><SectionHeading eyebrow="MY STORY" title="Learning, building, improving." /><p>I began learning software development in 2023. Since then, I've continued developing my skills through personal projects, collaborative work, client websites and teaching experience.</p><p>My approach is grounded in problem solving, creativity, honesty and loyalty. I enjoy understanding how a product should work, planning its structure and turning the idea into a working application.</p><p>I'm currently studying Software Engineering at SQI College of ICT and Computer Science at the University of Ilesa, where I'm in 400 level.</p><div className="value-row"><span>PROBLEM SOLVING</span><span>SYSTEM ARCHITECTURE</span><span>PRODUCT DEVELOPMENT</span></div></section>
    <aside className="about-facts"><div><span className="eyebrow">01 / EXPERIENCE</span><h3>Assistant Instructor</h3><p>SQI College of ICT · Two internships, three months each.</p><small>Supported the lead instructor in teaching HTML, CSS, Bootstrap, JavaScript, React.js and Node.js.</small></div><div><span className="eyebrow">02 / EDUCATION</span><h3>Computer Science</h3><p>University of Ilesa · 400 Level</p><small>Software Engineering studies at SQI College of ICT.</small></div><div><span className="eyebrow">03 / CLIENT WORK</span><h3>Website Development</h3><p>FUNKY KITCHEN and El-lumina Cakes and More.</p><small>Website development work for both businesses.</small></div></aside></div>
    <section className="skills-section"><SectionHeading eyebrow="TOOLS OF THE TRADE" title="My technical toolkit." text="Technologies I work with across frontend, backend and database development." /><div className="skills-grid">{skills.map(([name, level]) => <div className="skill-item" key={name}><span>{name}</span><span className="skill-level">{level}</span></div>)}</div></section>
    <section className="education-line"><GraduationCap /><div><span className="eyebrow">CURRENTLY LEARNING</span><h3>Next.js and Vue.js</h3><p>Continuously expanding my frontend development toolkit.</p></div></section>
  </main>;
}

function Projects() {
  return <main className="page-shell section-shell"><div className="page-intro"><span className="eyebrow">PROJECT ARCHIVE / SELECTED BUILDS</span><h1>Work in<br /><span className="outline-text">progress and practice.</span></h1><p>Personal projects, collaborative builds and client website work. Each project includes a clear note about my contribution.</p></div><div className="project-grid all-projects">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div><div className="client-work"><span className="eyebrow">CLIENT WEBSITE WORK</span><h2>FUNKY KITCHEN</h2><p>Website development.</p><div className="client-divider" /><h2>El-lumina Cakes and More</h2><p>Website development.</p></div></main>;
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <main className="page-shell section-shell"><h1>Project not found.</h1><Link to="/projects" className="text-link">Back to projects <ArrowRight size={16} /></Link></main>;
  return <main className="page-shell section-shell detail-page"><Link to="/projects" className="back-link"><ArrowLeft size={16} /> All projects</Link><span className="eyebrow">PROJECT / {project.number}</span><h1>{project.name}<span className="red-dot">.</span></h1><p className="detail-lead">{project.description}</p><div className={`detail-visual accent-${project.accent}`}><div className="visual-shape"><span>{project.name.slice(0, 1)}</span></div><span>{project.type.toUpperCase()}</span></div><div className="detail-columns"><section><span className="eyebrow">OVERVIEW</span><h2>About the project</h2><p>{project.description}</p><p><strong>My contribution:</strong> {project.contribution}.</p></section><section><span className="eyebrow">TECHNOLOGY</span><div className="tag-row detail-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div><a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">View source on GitHub <Github size={17} /></a></section></div></main>;
}

function Journal() {
  return <main className="page-shell section-shell"><div className="page-intro"><span className="eyebrow">JOURNAL / NOTES FROM THE BUILD</span><h1>Thinking out<br /><span className="outline-text">loud.</span></h1><p>Technical writing and lessons from building software will live here.</p></div><div className="empty-journal"><Sparkles /><h2>Articles are on the way.</h2><p>I'm preparing practical notes on development, architecture and lessons from real projects.</p></div></main>;
}

function Contact() {
  return <main className="page-shell section-shell contact-page"><div className="page-intro"><span className="eyebrow">CONTACT / LET'S CONNECT</span><h1>Have something<br /><span className="outline-text">worth building?</span></h1><p>I'm open to full-time roles, remote opportunities, internships, freelance projects, contracts and collaborations.</p></div><div className="contact-layout"><div><span className="eyebrow">DIRECT CHANNELS</span><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a><a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram /> Instagram</a></div></div><div className="contact-note"><BriefcaseBusiness /><h3>What are you looking to build?</h3><p>Share the problem, opportunity or idea. I'll get back to you through email.</p><a className="button button-primary" href={`mailto:${profile.email}?subject=Portfolio%20enquiry`}>Send an email <Send size={17} /></a></div></div></main>;
}

function NotFound() {
  return <main className="page-shell section-shell not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>Wrong turn<span className="red-dot">.</span></h1><p>The page you're looking for isn't here.</p><Link to="/" className="button button-primary">Return home <ArrowRight size={17} /></Link></main>;
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('tgm-theme') || 'dark');
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('tgm-theme', theme); }, [theme]);
  return <div className="app"><Header theme={theme} setTheme={setTheme} /><AnimatePresence mode="wait"><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/projects" element={<Projects />} /><Route path="/projects/:slug" element={<ProjectDetail />} /><Route path="/journal" element={<Journal />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes></AnimatePresence><Footer /></div>;
}