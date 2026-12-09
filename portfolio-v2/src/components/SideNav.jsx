import { NAV } from '../constants';

export default function SideNav({ active }) {
  return (
    <nav className="nav" aria-label="Sections">
      {NAV.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}><i />{label}</a>
      ))}
    </nav>
  );
}
