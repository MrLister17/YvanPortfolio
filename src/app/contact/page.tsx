import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { ContactActions } from "@/components/contact-actions";
import { portfolioConfig } from "@/config/portfolio";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contact Yvan Ramirez about applied AI, machine-learning, full-stack, mobile, or collaboration opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="contact-page section-shell">
      <div className="contact-intro"><span className="eyebrow">Contact</span><h1>Get in <em>touch.</em></h1><p>Email me about a role, a project, or a collaboration. If you’d rather message me on LinkedIn, you can reach me there too.</p><ContactActions /></div>
      <div className="contact-panel"><span className="eyebrow">Direct channels</span><a href={`mailto:${portfolioConfig.email}`}><span><Mail /> Email<small>{portfolioConfig.email}</small></span><ArrowUpRight /></a><a href={portfolioConfig.githubUrl} target="_blank" rel="noreferrer"><span><GithubIcon /> GitHub<small>@MrLister17</small></span><ArrowUpRight /></a><a href={portfolioConfig.linkedInUrl} target="_blank" rel="noreferrer"><span><LinkedinIcon /> LinkedIn<small>Lester Yvan P. Ramirez</small></span><ArrowUpRight /></a><div className="contact-boundary"><span className="status-dot" /><p>Open to project inquiries, roles, and collaboration.</p></div></div>
    </section>
  );
}
