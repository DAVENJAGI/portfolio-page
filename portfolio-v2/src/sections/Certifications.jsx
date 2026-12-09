import { useCertifications } from '../hooks/useCertifications';
import Async from '../components/Async';
import Section from '../components/Section';
import CertificationItem from '../components/CertificationItem';

export default function Certifications() {
  const res = useCertifications();
  return (
    <Section id="certifications" title="Certifications">
      <Async res={res}>
        {(list) => <ul className="list">{list.map((c) => <CertificationItem key={c.title} c={c} />)}</ul>}
      </Async>
    </Section>
  );
}
