import { ArrowIcon } from './icons';
import Pills from './Pills';

export default function ProjectCard({ p }) {
  const linkProps = p.url
    ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' }
    : {};
  const Title = p.url ? 'a' : 'span';

  return (
    <li className="item">
      <div className="date">{p.period}</div>
      <div>
        <h3>
          <Title {...linkProps}>
            {p.role} · {p.org}
            {p.url && <ArrowIcon />}
          </Title>
        </h3>
        {p.type && <div className="meta">{p.type}</div>}
        <p className="d">{p.desc}</p>
        <Pills list={p.skills} />
      </div>
    </li>
  );
}