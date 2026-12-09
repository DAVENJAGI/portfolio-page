import { ArrowIcon } from './icons';

export default function CertificationItem({ c }) {
  const linkProps = c.url ? { href: c.url, target: '_blank', rel: 'noopener noreferrer' } : {};
  const Title = c.url ? 'a' : 'span';
  return (
    <li className="item">
      <div className="date">{c.year}</div>
      <div>
        <h3><Title {...linkProps}>{c.title}{c.url && <ArrowIcon />}</Title></h3>
        <div className="meta">{c.issuer}</div>
        {c.desc && <p className="d">{c.desc}</p>}
      </div>
    </li>
  );
}
