import { useSkills } from '../hooks/useSkills';
import Async from '../components/Async';
import Section from '../components/Section';

function toJson(skills) {
  const entries = Object.entries(skills).filter(([, list]) => Array.isArray(list));
  if (!entries.length) return '{}';

  const body = entries
    .map(([cat, list]) => {
      const lines = [];
      for (let i = 0; i < list.length; i += 3) {
        const pair = list.slice(i, i + 3).map((s) => `"${s}"`);
        lines.push(`    ${pair.join(', ')}`);
      }
      const values = lines.join(',\n');
      return `  "${cat}": [\n${values}\n  ]`;
    })
    .join(',\n');

  return `{\n${body}\n}`;
}

export default function Skills() {
  const res = useSkills();
  return (
    <Section id="skills" title="Skills">
      <Async res={res}>
        {(s) => (
          <pre className="sk-json" aria-label="Skills as JSON">
            {toJson(s)}
          </pre>
        )}
      </Async>
    </Section>
  );
}