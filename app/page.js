'use client';

import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import AchievementsTimeline from '../components/AchievementsTimeline';
import { profile } from '../data/profile';
import { additionalProjects, independentProjects, sarasProjects } from '../data/projects';
import { education, skillGroups, timelineMilestones } from '../data/resume';

function SectionHeading({ number, kicker, title, copy }) {
  return <div className="section-heading"><div className="section-meta"><span>{number}</span><p className="kicker">{kicker}</p></div><h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}</div>;
}

const featuredIndependentTitles = ['Educational Video Generator', 'College Placement Guide', 'VisionTalk', 'SafeSteps (TrustHut)'];

export default function Home() {
  const projectCount = sarasProjects.length + independentProjects.length + additionalProjects.length;
  const instituteFeatured = sarasProjects.slice(0, 2);
  const independentFeatured = independentProjects.filter(project => featuredIndependentTitles.includes(project.title));

  return <><a className="skip-link" href="#main">Skip to content</a><div className="page-shell" id="top"><Navbar /><main id="main">
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy"><p className="availability">Turpu Saandeep Sai · {profile.role}</p><h1 id="hero-title">I build practical AI products and the backends behind them.</h1><p className="intro">I’m a B.Tech student building AI applications, APIs, and full-stack products.</p><p className="hero-proof"><strong>{projectCount}</strong><span>projects across AI, data, and software</span></p><div className="hero-actions"><a className="button primary" href="#saras-work">View selected projects <ArrowDownRight aria-hidden="true" /></a><a className="button secondary" href="/resume/saandeep-resume.pdf" download>Download resume <Download aria-hidden="true" /></a></div><div className="social-row"><a href={profile.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" />GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" />LinkedIn</a><a href={`mailto:${profile.email}`}><Mail aria-hidden="true" />Email</a></div></div>
      <div className="portrait-stage"><Image src="/images/hero-portrait-transparent-v2.png" alt="Portrait of Turpu Saandeep Sai" width={1106} height={1422} priority sizes="(max-width: 900px) 78vw, 43vw" className="portrait" /><div className="portrait-caption"><span>Turpu Saandeep Sai</span><span>AI Engineer · Backend Developer</span></div></div>
    </section>

    <section className="work-section" id="saras-work"><Reveal><SectionHeading number="01" kicker="Saras AI Institute" title="Applied AI projects" copy="Projects from my AI and software engineering training." /></Reveal><div className="feature-grid">{instituteFeatured.map(project => <ProjectCard key={project.title} project={project} institute variant="case-study" showVisual={Boolean(project.image)} showResources={project.title === 'FashionNet'} />)}</div><p className="all-projects-link"><a className="button secondary" href="/projects#saras">View more AI projects <ArrowUpRight aria-hidden="true" /></a></p></section>

    <section className="independent-section" id="work"><Reveal><SectionHeading number="02" kicker="Independent projects" title="More ideas, built into working products." copy="A few selected projects showing how I approach real problems." /></Reveal><div className="feature-grid independent-feature-grid">{independentFeatured.map(project => <ProjectCard key={project.title} project={project} variant="case-study" showVisual={Boolean(project.image || project.video)} />)}</div><p className="all-projects-link"><a className="button secondary" href="/projects">View all projects <ArrowUpRight aria-hidden="true" /></a></p></section>

    <section className="approach-section" id="approach"><Reveal><SectionHeading number="03" kicker="How I work" title="How I build useful software" copy="I start with the problem, build a complete solution, then test and improve it." /></Reveal><div className="approach-grid"><Reveal><article><span>01</span><h3>Understand</h3><p>Learn who needs the product and what they need it to do.</p></article></Reveal><Reveal><article><span>02</span><h3>Plan</h3><p>Choose the right data, tools, APIs, and user flow.</p></article></Reveal><Reveal><article><span>03</span><h3>Build and test</h3><p>Connect the pieces, check edge cases, and fix what breaks.</p></article></Reveal><Reveal><article><span>04</span><h3>Deliver</h3><p>Deploy the product and make it ready for people to use.</p></article></Reveal></div></section>

    <section className="skills-section" id="skills"><Reveal><SectionHeading number="04" kicker="Technical skills" title="Tools I use to build software" copy="Grouped by the kind of work they support." /></Reveal><div className="skills-grid">{skillGroups.map(([title, evidence, skills]) => <Reveal key={title}><article className="skill-group"><h3>{title}</h3><p>{evidence}</p><ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article></Reveal>)}</div></section>

    <section className="education-section" id="education"><Reveal><SectionHeading number="05" kicker="Education" title="My education and AI training" copy="Degree study, applied AI training, and earlier academic results." /></Reveal><div className="education-timeline">{education.map((item, index) => <Reveal key={item.title} className={`education-entry ${index < 2 ? 'education-entry-primary' : ''}`}><span className="education-dot" aria-hidden="true" /><article><div><h3>{item.title}</h3><p>{item.place}</p></div><span>{item.note}</span></article></Reveal>)}</div></section>

    <section className="achievements-section" id="achievements"><Reveal><SectionHeading number="06" kicker="Achievements & experience" title="Milestones in study, projects, and competitions" copy="Awards, academic progress, projects, and technical workshops." /></Reveal><p className="milestone-intro">I run workshops on AI and emerging technologies, and enjoy learning and teaching.</p><AchievementsTimeline milestones={timelineMilestones} /></section>

    <section className="contact-section" id="contact"><Reveal><div className="contact-layout"><div><SectionHeading number="07" kicker="Internships & opportunities" title="Have an ambitious product in mind? Let’s build it well." copy="I’m looking for internships and engineering collaborations in AI, backend, and full-stack development." /><div className="contact-actions"><a className="button primary" href={`mailto:${profile.email}?subject=Internship%20or%20project%20opportunity`}>Discuss an opportunity <Mail aria-hidden="true" /></a><a className="text-link" href="/resume/saandeep-resume.pdf" download>Download resume <Download aria-hidden="true" /></a></div></div><aside className="contact-details"><a href={`mailto:${profile.email}`}><span>Email</span>{profile.email}</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><span>My Coordinates:</span>LinkedIn profile <ArrowUpRight aria-hidden="true" /></a><a href={`tel:${profile.phone.replace(/\s/g, '')}`}><span>Phone</span>{profile.phone}</a><a href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span>Explore GitHub <ArrowUpRight aria-hidden="true" /></a></aside></div></Reveal></section>
  </main><footer><div><strong>Turpu Saandeep Sai</strong><span>AI Engineer & Backend Developer</span></div><nav aria-label="Footer navigation"><a href="#saras-work">Projects</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="#contact">Contact</a></nav><span><MapPin aria-hidden="true" /> Hyderabad, India · © {new Date().getFullYear()}</span></footer></div></>;
}
