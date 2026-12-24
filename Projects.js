"use client";
import { useState } from "react";
import { projects } from "../data/content";
export default function Projects() {
  const [area, setArea] = useState("All");
  return (<>
    <div className="mb-6 flex gap-2">
      {["All","AI","IoT"].map(a => <button key={a} aria-pressed={area===a} onClick={() => setArea(a)} className={`rounded-full border border-line px-4 py-1 ${area===a ? "bg-navy text-white" : ""}`}>{a}</button>)}
    </div>
    <div className="grid gap-5 md:grid-cols-2">
      {projects.filter(p => area==="All" || p.area===area).map(p => (
        <article key={p.name} className="rounded-lg border border-line bg-card p-6 transition-colors hover:border-blue">
          {p.image && <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="mb-4 rounded"/>}
          <h3 className="text-2xl">{p.name}</h3>
          <p className="mt-2 text-muted">{p.summary}</p>
          {p.details && <details className="mt-3"><summary className="cursor-pointer text-blue">Read more</summary><p className="mt-2">{p.details}</p></details>}
          {p.repo && <a href={p.repo} className="mt-3 inline-block text-blue underline">View on GitHub</a>}
        </article>
      ))}
    </div>
  </>);
}
