import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';
import Reveal from './Reveal';
import { projectSlug } from '../data/projects';

export default function ProjectCard({ project, institute = false, showVisual = false, showResources = false, variant = 'standard' }) {
  const classes = ['project-card', `project-card-${variant}`, project.featured ? 'featured-project' : ''].filter(Boolean).join(' ');
  return <Reveal className={classes}>
    <div className="card-topline"><span>{project.kind || project.theme}</span>{institute && <span className="project-origin">Saras AI Institute</span>}</div>
    <h3>{project.title}</h3><p>{project.description}</p>{project.detail && <p className="detail">{project.detail}</p>}
    {showVisual && project.video && <div className="visual-media video-media"><iframe src={project.video} title={`${project.title} demonstration video`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>}
    {showVisual && !project.video && project.image && <div className="visual-media"><Image src={project.image} alt={`${project.title} interface`} fill sizes="(max-width: 620px) 100vw, 50vw" /></div>}
    <div className="card-bottom"><ul className="tech-list">{project.tech.map(item => <li key={item}>{item}</li>)}</ul>
      <div className="project-links"><a href={`/projects/${projectSlug(project.title)}`}><ArrowUpRight aria-hidden="true" />Details</a>{project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" />GitHub</a>}{project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true" />Live site</a>}{showResources && project.resources?.map(resource => <a key={resource.url} href={resource.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true" />{resource.label}</a>)}</div>
    </div>
  </Reveal>;
}
