import { useExperience } from '../hooks/useExperience';
import Async from '../components/Async';
import Section from '../components/Section';
import ExperienceItem from '../components/ExperienceItem';

export default function Education() {
  const res = useExperience();
  return (
    <Section id="education" title="Education">
      <Async res={res}>
        {(x) => (
          <ol className="list">
            {x.education.map((e) => (
              <ExperienceItem key={e.role + e.org} j={e} />
            ))}
          </ol>
        )}
      </Async>
    </Section>
  );
}