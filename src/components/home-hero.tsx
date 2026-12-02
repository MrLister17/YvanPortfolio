import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { portfolioConfig } from "@/config/portfolio";

export function HomeHero() {
  return (
    <section className="hero section-shell" aria-labelledby="home-title">
      <div className="hero-copy">
        <div className="hero-overline hero-sequence-1">
          <span>{portfolioConfig.name}</span>
          <span>{portfolioConfig.currentRole.title}, {portfolioConfig.currentRole.company}</span>
        </div>
        <h1 id="home-title" className="hero-sequence-2">
          <span>Hi, I’m Yvan.</span>
          <em>I build with AI.</em>
        </h1>
        <p className="hero-lede hero-sequence-3">
          I build full-stack applications and automate research workflows. At UL Solutions, I turn research requirements into tools that help teams review, validate, and find information.
        </p>
        <div className="hero-actions hero-sequence-4">
          <Link className="button" href="/contact"><Mail aria-hidden="true" /> Get in touch</Link>
          <a className="button button-secondary" href="#selected-work">View my work <ArrowRight aria-hidden="true" /></a>
        </div>
        <div className="hero-social hero-sequence-5">
          <a href={portfolioConfig.githubUrl} target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
          <a href={portfolioConfig.linkedInUrl} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn</a>
        </div>
      </div>
      <div className="hero-sequence-visual hero-profile">
        <span className="hero-profile-mark" aria-hidden="true">{portfolioConfig.initials}</span>
        <div>
          <span className="eyebrow">Focus areas</span>
          <ul className="hero-focus">
            <li>Applied AI</li>
            <li>Full-stack development</li>
            <li>Research automation</li>
          </ul>
        </div>
        <Link className="text-link" href="/resume">View résumé <ArrowRight aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
