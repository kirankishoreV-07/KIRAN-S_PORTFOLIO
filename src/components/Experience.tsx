import { useRef } from 'react';
import { useReveals } from '../motion/reveals';
import { experience, recognition, worldRecord } from '../data';
import { Credentials } from './Credentials';

const DISCIPLINES = ['Agentic systems', 'Conversational AI'];
const FOCUS = [['OpenClaw', 'GitNexus', 'MCP', 'AWS EC2 & S3'], ['NLP', 'Real-time speech', 'Lip sync', '3D avatar']];

/** Scene 03. Two internships set like opening credits, then the six
 * finalist selections as a single counted roll. */
export function Experience({ motion }: { motion: boolean }) {
  const root = useRef<HTMLElement>(null);
  useReveals(root, motion);

  return (
    <section id="experience" ref={root} className="experience scene">
      <div className="wrap">
        <div className="scene-slate">
          <p className="label"><span>03</span>Practice</p>
          <p className="label">Experience, credentials &amp; recognition</p>
        </div>
        <div className="scene-head">
          <h2 className="title" data-reveal="lines">Learning by <em>building.</em></h2>
          <p className="lead" data-reveal="fade">
            Ideas become stronger through hands-on work. <strong>Two internships. Five credentials. Six finalist selections.</strong>
          </p>
        </div>

        <ol className="roles">
          {experience.map((r, i) => (
            <li className="role" key={r.org}>
              <span className="role-rule" data-reveal="rule" aria-hidden="true" />
              <div className="role-meta" data-reveal="fade">
                <span className="role-index num">0{i + 1}</span>
                <p className="label">{r.period}</p>
                <p className="label">{r.location}</p>
              </div>
              <div className="role-main">
                <p className="label role-discipline">{DISCIPLINES[i]}</p>
                <h3 className="role-title" data-reveal="lines">{r.role}</h3>
                <p className="role-org">{r.org}</p>
              </div>
              <div className="role-body" data-reveal="fade" data-reveal-delay="0.1">
                <p className="body-copy">{r.body}</p>
                <div className="tag-list">{FOCUS[i].map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              </div>
            </li>
          ))}
        </ol>

        <Credentials motion={motion} />

        <div className="recognition">
          <div className="recognition-count">
            <span className="recognition-num" data-reveal="count" data-value="6">6</span>
            <p className="label">Hackathon finalist<br />selections</p>
          </div>
          <div className="recognition-body">
            <h3 className="recognition-title" data-reveal="lines">Built to compete. <em>Selected to present.</em></h3>
            <ul className="finalists" data-reveal="stagger">
              {recognition.map((entry, i) => {
                return (
                  <li className="finalist" key={entry.name}>
                    <span className="num finalist-index">0{i + 1}</span>
                    <span className="finalist-name">{entry.name}</span>
                    <span className="finalist-venue">{entry.detail}</span>
                    <span className="finalist-badge label">{entry.badge}</span>
                  </li>
                );
              })}
            </ul>
            <p className="world-record" data-reveal="fade">
              <span className="world-record-title">{worldRecord.title}</span>
              <span>{worldRecord.detail}</span>
              <span className="num">{worldRecord.year}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
