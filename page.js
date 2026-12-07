import Image from 'next/image';

/* ------------------------------------------------------------------
   EDIT THIS BLOCK: replace every "TODO" with your real details.
------------------------------------------------------------------- */
const profile = {
  name: 'Tristan Vendiola',
  role: 'IT student and game developer',
  intro:
    'I study information technology, build games and console apps, and keep a convenience store and a computer shop running day to day. Outside of work I train as an emergency medical responder and firefighter.',
  welcome: 'Welcome to my site. Have a look around and say hello.',
  email: 'tristanvendiola5@gmail.com',
  facebook: 'https://facebook.com/TODO-username',
  github: 'https://github.com/TODO-username',
  linkedin: 'https://www.linkedin.com/in/TODO-username',
};

const education = [
  {
    school: 'Adamson University',
    program: 'BSIT',
    notes: [
      'Currently taking IT101 and Fundamentals of Programming.',
      'Final project: a C# console app with Admin, Warehouse and User roles that manages products, orders and users.',
    ],
  },
];

const interests = [
  { title: 'Gaming', text: 'I play a lot of games, and it is what pushed me into making my own.' },
  { title: 'Game development', text: 'I like turning game ideas into working prototypes.' },
  { title: 'Emergency response', text: 'Firefighting and emergency medical responder training keep me calm and practical under pressure.' },
  { title: 'Cooking', text: 'Cooking is how I unwind, and it is one more thing I learn by doing.' },
];

const skills = [
  { group: 'Languages', items: ['C#', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Frameworks', items: ['.NET (console apps)', 'React', 'Next.js'] },
  { group: 'Tools', items: ['VS Code', 'Git and GitHub', 'Vercel'] },
  { group: 'Real-world', items: ['Store operations', 'Computer shop monitoring', 'Basic troubleshooting', 'First aid'] },
];
/* ------------------------------------------------------------------ */

const projects = [
  {
    title: 'Warehouse and orders console app',
    text: 'A role-based app for Admin, Warehouse and User accounts that manages products, orders and users.',
    tags: ['C#', '.NET', 'VS Code'],
    href: 'https://github.com/TODO-username/TODO-repo',
  },
  {
    title: 'This website',
    text: 'A responsive personal site with five sections, built with Next.js and deployed on Vercel.',
    tags: ['Next.js', 'React', 'CSS'],
    href: 'https://github.com/TODO-username/TODO-repo',
  },
];

const nav = [
  ['home', 'Home'],
  ['education', 'Education'],
  ['about', 'About me'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
];

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <a className="brand" href="#home">TV</a>
        <nav aria-label="Main">
          <ul>
            {nav.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        <section id="home" className="hero">
          <div className="hero-text">
            <p className="welcome">{profile.welcome}</p>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <p className="intro">{profile.intro}</p>
            <ul className="facts" aria-label="What I do">
              {['IT student', 'Game developer', 'Store manager', 'Emergency medical responder'].map((f) => <li key={f}>{f}</li>)}
            </ul>
            <div className="actions">
              <a className="btn primary" href="#contact">Get in touch</a>
              <a className="btn" href="#skills">See my skills</a>
            </div>
          </div>
          <Image
            className="avatar"
            src="/Tan.jpg"
            alt="Tristan Vendiola in firefighter gear, sitting on the back of a fire truck and holding a yellow helmet"
            width={800}
            height={800}
            priority
          />
        </section>

        <section id="education">
          <h2>Education</h2>
          {education.map((e) => (
            <article className="edu" key={e.school}>
              <h3>{e.school}</h3>
              <p className="meta">{e.program}</p>
              <ul>
                {e.notes.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section id="about">
          <h2>About me</h2>
          <p className="lead">
            My days split between school work, running a convenience store and watching over a
            computer shop. The rest goes to games, cooking and emergency response and volunteer firefighting.
          </p>
          <div className="grid">
            {interests.map((i) => (
              <article key={i.title}>
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <h3>{s.group}</h3>
                <ul className="chips">
                  {s.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article className="project" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <a href={p.href} target="_blank" rel="noopener noreferrer">View on GitHub</a>
              </article>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p className="lead">The quickest way to reach me is by email.</p>
          <ul className="links">
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a href={profile.facebook} target="_blank" rel="noopener noreferrer">Facebook: Tristan Vendiola</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
