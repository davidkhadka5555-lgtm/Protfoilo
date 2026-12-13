'use client';

import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Images } from 'lucide-react';
import { portfolio, type PortfolioProject } from '@/lib/portfolio-content';
import { Reveal, SectionIntro } from './Reveal';
import { VideoTile } from './VideoTile';

type WorkProps = {
  activeVideo: string | null;
  onPlayVideo: (id: string) => void;
  onShowMedia: (project: PortfolioProject['id']) => void;
};

const projectById = Object.fromEntries(portfolio.projects.map((project) => [project.id, project])) as Record<
  PortfolioProject['id'],
  PortfolioProject
>;
const teaser = portfolio.media.find((item) => item.id === 'kyapture-teaser')!;

function ProjectLinks({ project, onShowMedia }: { project: PortfolioProject; onShowMedia: WorkProps['onShowMedia'] }) {
  return (
    <div className="project-links">
      {project.links.map((link) => (
        <a
          key={link.href}
          className="text-link"
          href={link.href}
          {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {link.label}
          {link.external && <span className="sr-only"> (opens in a new tab)</span>}
          {link.external ? <ArrowUpRight size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
        </a>
      ))}
      <button type="button" className="text-link" onClick={() => onShowMedia(project.id)}>
        <Images size={15} aria-hidden="true" /> See related photos and clips
      </button>
    </div>
  );
}

export function Work({ activeVideo, onPlayVideo, onShowMedia }: WorkProps) {
  const kyapture = projectById.kyapture;
  const wastrika = projectById.wastrika;
  const sayapatri = projectById.sayapatri;

  return (
    <section id="work" className="work band" aria-labelledby="work-title">
      <div className="wrap">
        <SectionIntro
          id="work-title"
          kicker="Selected work"
          title="A product in progress, a team win, and a role in the community"
          detail="Each story lists what I did, where it stands, and where to see more."
        />

        <Reveal as="article" id="work-kyapture" className="feature">
          <div className="feature-media">
            <VideoTile
              item={teaser}
              active={activeVideo === teaser.id}
              onActivate={() => onPlayVideo(teaser.id)}
              sizes="(max-width: 820px) 80vw, 320px"
              className="feature-video"
            />
            <p className="feature-media-caption">Kyapture beta teaser</p>
          </div>

          <div className="feature-body">
            <div className="feature-logo glass-light">
              <Image src="/media/kyapture-logo.webp" alt="Kyapture logo" width={124} height={106} />
            </div>
            <p className="project-status"><span className="status status-product">{kyapture.status}</span></p>
            <h3>{kyapture.name}</h3>
            <p className="project-subtitle">{kyapture.subtitle}</p>
            <p className="project-description">{kyapture.description}</p>
            <dl className="facts">
              <div><dt>My role</dt><dd>{kyapture.role}</dd></div>
              <div><dt>Where it stands</dt><dd>{kyapture.outcome}</dd></div>
              <div><dt>Focus</dt><dd>{kyapture.tags.join(', ')}</dd></div>
            </dl>
            <ProjectLinks project={kyapture} onShowMedia={onShowMedia} />
          </div>
        </Reveal>

        <div className="case-grid">
          <Reveal as="article" id="work-wastrika" className="case">
            <div className="case-photo">
              <Image
                src="/media/wastrika-team.jpg"
                alt="The WASTRIKA team celebrating with certificates in front of the ABHIYAN: Designing The Future banner."
                fill
                sizes="(max-width: 820px) 92vw, 540px"
              />
            </div>
            <div className="case-body">
              <p className="project-status"><span className="status status-prototype">{wastrika.status}</span></p>
              <h3>{wastrika.name}</h3>
              <p className="project-subtitle">{wastrika.subtitle}</p>
              <p className="project-description">{wastrika.description}</p>
              <dl className="facts">
                <div><dt>Event</dt><dd>{portfolio.hackathon.event}</dd></div>
                <div><dt>Organizer</dt><dd>{portfolio.hackathon.organizer}</dd></div>
                <div>
                  <dt>My contribution</dt>
                  <dd>
                    <ul className="inline-list">
                      {wastrika.contribution.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </dd>
                </div>
                <div><dt>Team</dt><dd>{portfolio.hackathon.team.join(', ')}</dd></div>
              </dl>
              <ProjectLinks project={wastrika} onShowMedia={onShowMedia} />
            </div>
          </Reveal>

          <Reveal as="article" id="work-sayapatri" className="case" delay={0.06}>
            <div className="case-photo">
              <Image
                src="/media/posters/startup-idea-fest.jpg"
                alt="Two people standing beside the Sayapatri Group booth at Startup & Idea Fest 2026."
                fill
                sizes="(max-width: 820px) 92vw, 540px"
              />
            </div>
            <div className="case-body">
              <p className="project-status"><span className="status status-role">{sayapatri.status}</span></p>
              <h3>{sayapatri.name}</h3>
              <p className="project-subtitle">{sayapatri.subtitle}</p>
              <p className="project-description">{sayapatri.description}</p>
              <dl className="facts">
                <div><dt>Role</dt><dd>{portfolio.representation.role}</dd></div>
                <div><dt>Region</dt><dd>{portfolio.representation.region}</dd></div>
                <div><dt>Event</dt><dd>{portfolio.representation.event}</dd></div>
              </dl>
              <ProjectLinks project={sayapatri} onShowMedia={onShowMedia} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
