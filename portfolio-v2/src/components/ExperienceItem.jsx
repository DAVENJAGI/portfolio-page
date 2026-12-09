import Pills from './Pills';

export default function ExperienceItem({ j }) {
  return (
    <li className="item">
      <div className="date">{j.period}</div>
      <div>
        <h3>{j.role} · {j.org}</h3>
        <div className="meta">{j.type}</div>
        <p className="d">{j.desc}</p>
        <Pills list={j.skills} />
      </div>
    </li>
  );
}
