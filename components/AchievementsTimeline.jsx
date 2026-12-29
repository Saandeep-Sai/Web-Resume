'use client';

import { Award, BookOpen, GraduationCap, Presentation, Rocket, School, Trophy, Users } from 'lucide-react';

const iconByName = { school: School, book: BookOpen, graduation: GraduationCap, users: Users, rocket: Rocket, award: Award, trophy: Trophy, presentation: Presentation };

export default function AchievementsTimeline({ milestones }) {
  return <>
  <p className="milestone-scroll-hint">Scroll horizontally to explore the full timeline <span aria-hidden="true">→</span></p>
  <div className="milestone-scroll" tabIndex="0" aria-label="Horizontally scrollable academic achievements and experience timeline on larger screens"><div className="milestone-timeline">
    <div className="milestone-line" aria-hidden="true" />
    <div className="milestone-track">{milestones.map((milestone, index) => {
      const Icon = iconByName[milestone.icon] || Trophy;
      const isTop = index % 2 === 0;
      return <article key={`${milestone.year}-${milestone.title}`} className={`milestone ${isTop ? 'milestone-top' : 'milestone-bottom'} ${milestone.featured ? 'milestone-featured' : ''}`}>
        <div className="milestone-card"><div className="milestone-icon"><Icon aria-hidden="true" /></div><div><h3>{milestone.title}</h3><p className="milestone-place">{milestone.place}</p><p>{milestone.description}</p></div></div>
        <div className="milestone-stem" aria-hidden="true" /><span className="milestone-node" aria-hidden="true" /><time>{milestone.year}</time>
      </article>;
    })}</div><span className="timeline-arrow" aria-hidden="true" />
  </div></div>
  </>;
}
