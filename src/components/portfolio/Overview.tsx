'use client';

import { KeyboardEvent, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Image as ImageIcon, Play } from 'lucide-react';
import { portfolio, type PortfolioMedia } from '@/lib/portfolio-content';
import { Reveal } from './Reveal';

const views = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'media', label: 'Media' },
] as const;
type ViewId = (typeof views)[number]['id'];

const photoCount = portfolio.media.filter((item) => item.type === 'image').length;
const videoCount = portfolio.media.length - photoCount;
const skillCount = portfolio.skills.reduce((total, group) => total + group.items.length, 0);

type OverviewProps = {
  onOpenMedia: (item: PortfolioMedia) => void;
};

export function Overview({ onOpenMedia }: OverviewProps) {
  const [active, setActive] = useState<ViewId>('projects');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const reduceMotion = useReducedMotion();

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = -1;
    if (event.key === 'ArrowRight') next = (index + 1) % views.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + views.length) % views.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = views.length - 1;
    if (next < 0) return;
    event.preventDefault();
    const id = views[next].id;
    setActive(id);
    tabRefs.current[id]?.focus();
  }

  return (
    <section id="overview" className="overview" aria-labelledby="overview-title">
      <div className="overview-light" aria-hidden="true" />
      <div className="wrap">
        <div className="overview-head">
          <Reveal>
            <p className="section-kicker">Overview</p>
            <h2 id="overview-title">The portfolio at a glance</h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="section-detail">
              Switch views to see what I’m working on, the tools I use, how the journey has gone so far, and the
              photos and clips behind it.
            </p>
          </Reveal>
        </div>

        <Reveal className="console glass-dark">
          <div className="console-bar">
            <div className="segmented segmented-dark" role="tablist" aria-label="Overview views">
              {views.map((view, index) => {
                const selected = active === view.id;
                return (
                  <button
                    key={view.id}
                    ref={(el) => {
                      tabRefs.current[view.id] = el;
                    }}
                    id={`overview-tab-${view.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`overview-panel-${view.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(view.id)}
                    onKeyDown={(event) => onTabKey(event, index)}
                  >
                    {selected && (
                      <motion.span
                        layoutId="overview-tab"
                        className="segmented-thumb"
                        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="segmented-label">{view.label}</span>
                  </button>
                );
              })}
            </div>
            <dl className="console-totals">
              <div><dt>Projects</dt><dd>{portfolio.projects.length}</dd></div>
              <div><dt>Skills</dt><dd>{skillCount}</dd></div>
              <div><dt>Media</dt><dd>{portfolio.media.length}</dd></div>
            </dl>
          </div>

          <div
            id={`overview-panel-${active}`}
            role="tabpanel"
            aria-labelledby={`overview-tab-${active}`}
            tabIndex={0}
            className="console-panel"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                {active === 'projects' && (
                  <ul className="console-projects">
                    {portfolio.projects.map((project) => (
                      <li key={project.id}>
                        <div className="cp-name">
                          <h3>{project.name}</h3>
                          <span className={`status status-${project.kind}`}>{project.status}</span>
                        </div>
                        <dl className="cp-facts">
                          <div><dt>Role</dt><dd>{project.role}</dd></div>
                          <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>
                        </dl>
                        <a className="cp-link" href={`#work-${project.id}`}>
                          Read the story <span className="sr-only">of {project.name}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {active === 'skills' && (
                  <div className="console-skills">
                    {portfolio.skills.map((group) => (
                      <div key={group.name} className="skill-col">
                        <h3>
                          {group.name}
                          <span>{group.items.length}</span>
                        </h3>
                        <ul>
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {active === 'journey' && (
                  <>
                    <ol className="console-journey">
                      {portfolio.journey.map((step, index) => (
                        <li key={step.label}>
                          <span className="cj-step" aria-hidden="true">{index + 1}</span>
                          <h3>{step.label}</h3>
                          <p>{step.detail}</p>
                        </li>
                      ))}
                    </ol>
                    <a className="cp-link cj-more" href="#story">
                      Read the full story <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </>
                )}

                {active === 'media' && (
                  <div className="console-media">
                    <p className="cm-summary">
                      {photoCount} photos and {videoCount} videos from events, the team, and the Kyapture teaser.
                      Videos load only when you press play.
                    </p>
                    <ul>
                      {portfolio.media.map((item) => (
                        <li key={item.id}>
                          <button type="button" onClick={() => onOpenMedia(item)}>
                            <span className="cm-icon" aria-hidden="true">
                              {item.type === 'image' ? <ImageIcon size={15} /> : <Play size={15} />}
                            </span>
                            <span className="cm-text">
                              <strong>{item.title}</strong>
                              <span>
                                {item.type === 'image' ? 'Photo' : `Video${item.size ? `, ${item.size}` : ''}`}
                                {' · '}
                                {item.caption}
                              </span>
                            </span>
                            <span className="cm-action">{item.type === 'image' ? 'View photo' : 'Go to video'}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
