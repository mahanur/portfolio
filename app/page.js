import Nav from "../components/Nav";
import Projects from "../components/Projects";
import * as c from "../data/content";
import { User, Award } from "lucide-react";

const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-6xl border-t border-line px-5 py-16">
    <h2 className="mb-8 text-3xl md:text-4xl">{title}</h2>{children}
  </section>
);
const Card = ({ children }) => <article className="rounded-lg border border-line bg-card p-6">{children}</article>;

export default function Home() {
  return (<>
    <Nav/>
    <main>
      <div id="home" className="bg-navy text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[3fr_2fr]">
          <div>
            <h1 className="text-5xl md:text-7xl">Mahanur Alam</h1>
            <p className="mt-4 text-xl text-cyan">MSc Robotics and Automation student and Allan & Nesta Ferguson Scholar</p>
            <p className="mt-4 max-w-xl">I want to use AI, machine learning, robotics and education to make a meaningful difference in people’s lives.</p>
            <ul className="mt-6 space-y-1 border-l-2 border-cyan pl-4 text-sm">{c.roles.map(r => <li key={r}>{r}</li>)}</ul>
            <a href="#research" className="mt-8 inline-block rounded bg-white px-5 py-3 font-semibold text-navy">View my research</a>
          </div>
          {c.photo ? <img src={c.photo} alt="Mahanur Alam" className="aspect-[4/5] w-full max-w-sm rounded-t-full object-cover"/> :
            <div className="flex aspect-[4/5] w-full max-w-sm flex-col items-center justify-center rounded-t-full border border-cyan"><User size={64}/><p className="mt-3">Your photograph</p></div>}
        </div>
      </div>
      <Section id="about" title="About me"><div className="max-w-2xl space-y-4 text-lg">{c.about.map(p => <p key={p}>{p}</p>)}</div></Section>
      <Section id="education" title="Education and scholarship">
        <ol className="space-y-8 border-l-2 border-blue pl-6">{c.education.map(e => (
          <li key={e.school}><p className="text-blue">{e.when}</p><h3 className="text-2xl">{e.school}</h3><p className="font-semibold">{e.what}</p>{e.notes.map(n => <p key={n} className="text-muted">{n}</p>)}</li>))}
        </ol>
      </Section>
      <Section id="research" title="Research and publications">
        <div className="grid gap-5 md:grid-cols-2">{c.papers.map(p => (
          <Card key={p.doi}><p className="text-blue">{p.role}</p><h3 className="mt-1 text-2xl">{p.title}</h3><p className="mt-2 text-muted">{p.venue}</p>
            <p className="mt-3 text-sm">{p.tags.join(", ")}</p>
            <a className="mt-3 block break-all text-blue underline" href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer">DOI: {p.doi}</a></Card>))}
        </div>
      </Section>
      <Section id="projects" title="Projects"><Projects/></Section>
      <Section id="learning" title="What I am learning">
        <p className="mb-6 text-muted">Interests I am actively developing, not completed qualifications.</p>
        <div className="grid gap-8 md:grid-cols-3">{Object.entries(c.learning).map(([g, items]) => (
          <div key={g}><h3 className="mb-3 text-xl">{g}</h3><ul className="space-y-1 text-muted">{items.map(i => <li key={i}>{i}</li>)}</ul></div>))}
        </div>
      </Section>
      <Section id="teaching" title="Empowering the Next Generation Through Technology">
        <blockquote className="mb-8 rounded-lg bg-navy p-8 font-serif text-2xl text-white md:text-4xl">Empowering young minds through technology, education, and equal opportunities.</blockquote>
        <p className="mb-8 max-w-2xl text-lg">I believe access to technology education should not depend on where someone lives or what their family can afford.</p>
        <div className="grid gap-5 md:grid-cols-2">{c.teaching.map(t => (
          <Card key={t.org}><h3 className="text-2xl">{t.org}</h3><p className="font-semibold">{t.role}</p><p className="text-blue">{t.when}</p><p className="mt-3 text-muted">{t.text}</p></Card>))}
        </div>
      </Section>
      <Section id="achievements" title="Achievements">
        <ul className="space-y-3">{c.achievements.map(a => <li key={a} className="flex gap-3"><Award aria-hidden="true" className="shrink-0 text-blue"/>{a}</li>)}</ul>
      </Section>
      <Section id="contact" title="Contact">
        <p className="mb-6 max-w-xl">I welcome conversations with researchers, academics, recruiters and collaborators.</p>
        <div className="flex flex-wrap gap-3">{Object.entries(c.links).map(([name, url]) => url
          ? <a key={name} href={url} className="rounded border border-blue px-5 py-2 text-blue">{name}</a>
          : <span key={name} className="rounded border border-dashed border-line px-5 py-2 text-muted">{name} (add link)</span>)}
        </div>
      </Section>
    </main>
    <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} Mahanur Alam</footer>
  </>);
}
