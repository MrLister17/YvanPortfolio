import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { portfolioConfig } from "@/config/portfolio";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";

// Drawn from the résumé skill groups; each names the projects where it was used.
const skillGroups = [
  { title: "AI and evaluation", skills: ["RAG and source grounding", "LLM prototyping and fine-tuning", "ROUGE-L and semantic similarity", "RAGAS-style evaluation"], project: "Fitness Buddy, GMA Research Assistant" },
  { title: "Full-stack development", skills: ["Python and FastAPI", "React, Next.js, and TypeScript", "PostgreSQL and pgvector", "Kotlin and Jetpack Compose"], project: "Hatian, GMA Research Assistant, Fitness Buddy" },
  { title: "Research automation", skills: ["Power Automate and Office Scripts", "Copilot Studio agents", "Workbook validation and export", "Traceable review workflows"], project: "GMA DataReady, GMA Research Assistant" },
];

// The two UL Solutions roles, then the degree. Older campus jobs live on the experience page.
const timeline = [
  ...experience.slice(0, 2).map((item) => ({ period: item.period, title: item.role, place: item.organization, detail: item.points[0] })),
  { period: "Aug 2022 – Jul 2026", title: "BS Computer Science", place: portfolioConfig.school, detail: `Graduated with a specialization in ${portfolioConfig.specialization}.` },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      <section id="selected-work" className="section-shell section-block home-section">
        <Reveal className="home-section-heading">
          <h2>Selected projects</h2>
          <p>Tools for splitting bills, searching regulations, and coaching workouts.</p>
        </Reveal>
        <div className="project-list" data-reveal-group="">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
        <div className="section-link"><Link className="text-link" href="/projects">All projects <ArrowRight /></Link></div>
      </section>

      <section className="section-shell section-block home-section">
        <Reveal className="home-section-heading">
          <h2>Experience</h2>
        </Reveal>
        <ol className="timeline" data-reveal-group="">
          {timeline.map((item) => (
            <li key={`${item.title}-${item.period}`}>
              <span className="timeline-period">{item.period}</span>
              <div>
                <h3>{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="section-link"><Link className="text-link" href="/experience">Full experience <ArrowRight /></Link></div>
      </section>

      <section className="section-shell section-block home-section">
        <Reveal className="home-section-heading">
          <h2>Skills</h2>
        </Reveal>
        <div className="skill-columns" data-reveal-group="">
          {skillGroups.map((group) => (
            <article key={group.title}>
              <h3>{group.title}</h3>
              <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              <small>Used in {group.project}</small>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
