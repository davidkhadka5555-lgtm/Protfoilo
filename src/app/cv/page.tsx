'use client';

import { ArrowLeft, Printer } from 'lucide-react';
import { portfolio } from '@/lib/portfolio-content';

export default function CVPage() {
  return (
    <main id="main-content" className="cv-page">
      <div className="cv-toolbar"><a href="/"><ArrowLeft size={15} /> Back to portfolio</a><button onClick={() => window.print()}><Printer size={15} /> Print / save PDF</button></div>
      <article className="cv-sheet">
        <div className="cv-draft">WORKING PROFILE <span>·</span> COMPLETE MISSING DETAILS BEFORE SHARING AS A CV</div>
        <header><h1>{portfolio.name}</h1><p>{portfolio.title}</p><a href={`mailto:${portfolio.email}`}>{portfolio.email}</a></header>
        <section><h2>Profile</h2><p>{portfolio.about}</p></section>
        <section><h2>Skills</h2>{portfolio.skills.map((group) => <div className="cv-skill-row" key={group.name}><strong>{group.name}</strong><span>{group.items.join(' · ')}</span></div>)}</section>
        <section><h2>Selected milestones</h2><div className="cv-entry"><h3>Hackathon winner · WASTRIKA</h3><p>{portfolio.hackathon.event}</p><span>Sayapatri Group of Companies · Team prototype</span><ul>{portfolio.hackathon.contribution.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="cv-entry"><h3>Outreach Officer · Koshi Province</h3><p>Sayapatri Group</p><span>Province representation, including at an ICT Awards 2026 pre-event</span></div></section>
        <section><h2>Projects</h2>{portfolio.projects.filter((project) => project.kind !== 'role').map((project) => <div className="cv-entry" key={project.id}><h3>{project.name}</h3><p>{project.subtitle}</p><span>{project.description}</span></div>)}</section>
        <aside>Before using this as a complete CV, add confirmed education, dates, and any other experience or certifications you want included.</aside>
      </article>
      <style jsx>{`@media print { .cv-toolbar, .site-header, .site-footer { display: none !important; } body { background: white !important; } .cv-page { padding: 0 !important; } .cv-sheet { box-shadow: none !important; border: 0 !important; } }`}</style>
    </main>
  );
}
