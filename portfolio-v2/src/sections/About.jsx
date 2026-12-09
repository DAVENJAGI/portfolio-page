import { useProfile } from '../hooks/useProfile';
import Async from '../components/Async';
import Section from '../components/Section';
import ActivityGraph from '../components/ActivityGraph';

// SETS THE ABOUT PART
export default function About() {
  const res = useProfile();
  return (
    <Section id="about" title="About">
      <Async res={res}>
        {(p) => <div>{p.about.map((t, i) => <p key={i} dangerouslySetInnerHTML={{ __html: t }} />)}</div>}
      </Async>
      {/* <ActivityGraph />*/}
    </Section>
  );
}
