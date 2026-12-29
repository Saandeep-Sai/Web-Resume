import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { notFound } from 'next/navigation';
import Navbar from '../../../components/Navbar';
import { additionalProjects, independentProjects, projectSlug, sarasProjects } from '../../../data/projects';

const projects = [...sarasProjects, ...independentProjects, ...additionalProjects];

export function generateStaticParams() {
  return projects.map(project => ({ slug: projectSlug(project.title) }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find(item => projectSlug(item.title) === slug);
  return project ? { title: `${project.title} — Turpu Saandeep Sai`, description: project.description } : {};
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find(item => projectSlug(item.title) === slug);
  if (!project) notFound();

  return <><a className="skip-link" href="#main">Skip to project</a><div className="page-shell" id="top"><Navbar /><main id="main" className="project-detail-page">
    <a className="text-link project-back" href="/projects"><ArrowLeft aria-hidden="true" /> All projects</a>
    <article className="project-detail">
      <p className="kicker">{project.kind || project.theme}{project.featured ? ' · FEATURED' : ''}</p>
      <h1>{project.title}</h1>
      <p className="project-detail-description">{project.description}</p>
      {project.detail && <p className="project-detail-extra">{project.detail}</p>}
      {project.image && <div className="project-detail-image"><Image src={project.image} alt={`${project.title} project preview`} fill sizes="(max-width: 800px) 100vw, 760px" priority /></div>}
      {project.video && <div className="project-detail-video"><iframe src={project.video} title={`${project.title} demonstration video`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>}
      <section className="project-detail-section"><h2>Technology used</h2><ul className="tech-list">{project.tech.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section className="project-detail-section"><h2>Project links</h2><div className="project-detail-links">
        {project.github && <a className="button secondary" href={project.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" />GitHub repository <ArrowUpRight aria-hidden="true" /></a>}
        {project.demo && <a className="button secondary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true" />Live project <ArrowUpRight aria-hidden="true" /></a>}
        {project.resources?.map(resource => <a className="button secondary" key={resource.url} href={resource.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true" />{resource.label} <ArrowUpRight aria-hidden="true" /></a>)}
        {!project.github && !project.demo && !project.resources?.length && <p>There is no public repository or live demo linked for this project yet.</p>}
        {!project.github && (project.demo || project.resources?.length > 0) && <p>A public GitHub repository is not listed for this project.</p>}
      </div></section>
    </article>
  </main><footer><div><strong>Turpu Saandeep Sai</strong><span>AI Engineer & Backend Developer</span></div><nav aria-label="Footer navigation"><a href="/">Home</a><a href="/projects">All projects</a><a href="/#contact">Contact</a></nav><span>© {new Date().getFullYear()}</span></footer></div></>;
}
