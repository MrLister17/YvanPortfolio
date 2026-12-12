import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { ProtectedPortrait } from "@/components/protected-portrait";
import { portfolioConfig } from "@/config/portfolio";

export function HomeHero() {
  return (
    <section className="hero section-shell" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="hero-overline">{portfolioConfig.name}</p>
        <h1 id="home-title">Applied AI for<br className="hero-desktop-break" /> <em>research teams</em></h1>
        <p className="hero-lede">
          I’m a research analyst at UL Solutions. I build full-stack tools that help teams find regulatory information, review sources, and validate workbooks.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/contact"><Mail aria-hidden="true" /> Get in touch</Link>
          <a className="button button-secondary" href="#selected-work">View my work <ArrowRight aria-hidden="true" /></a>
        </div>
        <div className="hero-social">
          <a href={portfolioConfig.githubUrl} target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
          <a href={portfolioConfig.linkedInUrl} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn</a>
        </div>
      </div>
      <figure className="hero-profile">
        <div className="hero-portrait">
          <ProtectedPortrait alt="Graduation portrait of Yvan Ramirez" sizes="(max-width: 760px) 92vw, (max-width: 1050px) 580px, 35vw" priority />
        </div>
        <figcaption className="hero-profile-caption">
          <span>{portfolioConfig.currentRole.title} · {portfolioConfig.currentRole.company}</span>
          <Link className="text-link" href="/resume">View résumé <ArrowRight aria-hidden="true" /></Link>
        </figcaption>
      </figure>
    </section>
  );
}
