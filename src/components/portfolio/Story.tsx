import { portfolio } from '@/lib/portfolio-content';
import { Reveal } from './Reveal';

const principles = [
  { title: 'Make it useful', detail: 'Start with the people and problem behind an idea.' },
  { title: 'Keep exploring', detail: 'Learn by building, testing, and sharing the work.' },
];

export function Story() {
  return (
    <section id="story" className="story band" aria-labelledby="story-title">
      <div className="wrap story-grid">
        <Reveal className="story-main">
          <p className="section-kicker">Story</p>
          <h2 id="story-title">Build with care. Stay curious.</h2>
          <p className="story-lead">{portfolio.about}</p>
          <ul className="principles">
            {principles.map((item) => (
              <li key={item.title} className="neu-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="story-journey" delay={0.08}>
          <h3 className="journey-title">The journey so far</h3>
          <ol className="timeline">
            {portfolio.journey.map((step, index) => (
              <li key={step.label}>
                <span className="timeline-dot" aria-hidden="true">{index + 1}</span>
                <div>
                  <h4>{step.label}</h4>
                  <p>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
