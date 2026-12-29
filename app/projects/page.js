import Navbar from '../../components/Navbar';
import ProjectCard from '../../components/ProjectCard';
import { additionalProjects, independentProjects, projectSlug, sarasProjects } from '../../data/projects';

export const metadata = {
  title: 'All Projects — Turpu Saandeep Sai',
  description: 'Saras AI Institute and independent software projects by Turpu Saandeep Sai.',
};

const allProjects = [...sarasProjects, ...independentProjects, ...additionalProjects];
const instituteProjects = new Set(sarasProjects);

const projectGroups = [
  {
    id: 'saras',
    kicker: '01 · SOURCE CODE',
    title: 'Projects with GitHub repositories',
    projects: allProjects.filter(project => project.github),
  },
  {
    kicker: '02 · LIVE DEMOS',
    title: 'Projects you can try online',
    projects: allProjects.filter(project => !project.github && project.demo),
  },
  {
    kicker: '03 · PROJECT RESOURCES',
    title: 'Notebooks and shared project files',
    projects: allProjects.filter(project => !project.github && !project.demo && project.resources?.length),
  },
  {
    kicker: '04 · MORE PROJECTS',
    title: 'Other project work',
    projects: allProjects.filter(project => !project.github && !project.demo && !project.resources?.length),
  },
];

function ProjectGrid({ projects }) {
  return <div className="all-projects-grid">{projects.map(project => <ProjectCard key={project.title} project={project} institute={instituteProjects.has(project)} showResources variant="archive" />)}</div>;
}

export function generateStaticParams() {
  return allProjects.map(project => ({ slug: projectSlug(project.title) }));
}

export default function ProjectsPage() {
  return <><a className="skip-link" href="#main">Skip to projects</a><div className="page-shell" id="top"><Navbar /><main id="main" className="all-projects-page">
    <section className="all-projects-intro"><p className="kicker">PROJECT ARCHIVE · {allProjects.length} PROJECTS</p><h1>All projects</h1><p>Start with public repositories and demos, then browse notebooks, shared files, and the rest of my project work.</p><a className="text-link" href="/">← Back to resume</a></section>
    {projectGroups.map(group => <section className="all-projects-section" id={group.id} key={group.kicker}><div className="section-heading"><p className="kicker">{group.kicker} · {group.projects.length} PROJECTS</p><h2>{group.title}</h2></div><ProjectGrid projects={group.projects} /></section>)}
  </main><footer><div><strong>Turpu Saandeep Sai</strong><span>AI Engineer & Backend Developer</span></div><nav aria-label="Footer navigation"><a href="/#top">Home</a><a href="/#skills">Skills</a><a href="/#education">Education</a><a href="/#contact">Contact</a></nav><span>© {new Date().getFullYear()}</span></footer></div></>;
}
