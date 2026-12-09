import { useExperience } from '../hooks/useExperience';
import Async from '../components/Async';
import Section from '../components/Section';
import ExperienceItem from '../components/ExperienceItem';

export default function Experience() {
  const res = useExperience();
  return (
    <Section id="experience" title="Experience">
      <Async res={res}>
        {(x) => (
          <ol className="list">
            {x.work.map((j) => (
              <ExperienceItem key={j.role + j.org} j={j} />
            ))}
          </ol>
        )}
      </Async>
    </Section>
  );
}