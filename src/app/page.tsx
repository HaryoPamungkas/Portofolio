import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import { site, about, skills, projects, experience, education, certificates } from "@/data/site";

const initials = site.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export default function Home() {
  return (
    <>
      <Navbar name={site.name} />
      <main id="top">
        <section className="hero container">
          <div className="hero-text">
            <p className="hello">Hello, I&apos;m</p>
            <h1>{site.name}</h1>
            <p className="tagline">{site.tagline}</p>
            <div className="cta">
              <a href="#projects" className="btn primary">View projects</a>
              <a href="#contact" className="btn">Contact me</a>
            </div>
          </div>
          <div className="avatar" aria-hidden={!site.avatar}>
            {site.avatar ? <img src={site.avatar} alt={`Photo of ${site.name}`} /> : <span>{initials}</span>}
          </div>
        </section>

        <section id="about" className="section container">
          <h2>About me</h2>
          <div className="about">
            <div>{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <dl className="facts">
              {about.facts.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="skills" className="section container">
          <h2>Skills</h2>
          <div className="grid skills">
            {skills.map((g) => (
              <div key={g.group} className="card">
                <h3>{g.group}</h3>
                <ul className="tags">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section container">
          <h2>Projects</h2>
          <div className="grid projects">
            {projects.map((p) => (
              <article key={p.title} className="card project">
                <div className="p-head">
                  <h3>{p.title}</h3>
                  <time>{p.year}</time>
                </div>
                <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="links">
                  {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Demo</a>}
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">Source code</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section container">
          <h2>Experience</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.period}>
                <div className="t-head">
                  <h3>{e.role} <span>at {e.company}</span></h3>
                  <time>{e.period}</time>
                </div>
                <ul>{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="education" className="section container">
          <h2>Education &amp; Certificates</h2>
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.school}>
                <div className="t-head">
                  <h3>{e.school}</h3>
                  <time>{e.period}</time>
                </div>
                <p className="muted edu">{e.degree}{e.note ? `. ${e.note}` : ""}</p>
              </li>
            ))}
          </ol>
          <div className="grid certs">
            {certificates.map((c) => (
              <div key={c.name} className="card">
                <h3>{c.name}</h3>
                <p className="muted cert-meta">{c.issuer}, {c.year}</p>
                <p className="cert-desc">{c.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section container">
          <h2>Contact</h2>
          <div className="contact">
            <div>
              <p>Interested in working together or have a question? Send me a message or reach out directly.</p>
              <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
              <ul className="socials">
                {site.socials.map((s) => (
                  <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
                ))}
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="footer container">© {new Date().getFullYear()} {site.name}</footer>
    </>
  );
}
