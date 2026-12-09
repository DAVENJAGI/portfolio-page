import { ICONS } from './icons';

export default function SocialLinks({ links }) {
  return links.map((l) => {
    const Icon = ICONS[l.kind];
    return (
      <a key={l.kind} href={l.url} target="_blank" rel="noopener noreferrer" aria-label={l.label}>
        {Icon && <Icon />}
      </a>
    );
  });
}
