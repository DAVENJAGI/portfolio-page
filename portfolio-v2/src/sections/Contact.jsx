import { useProfile } from '../hooks/useProfile';
import { useCopy } from '../hooks/useCopy';
import { asset } from '../utils/assets';
import Async from '../components/Async';
import Section from '../components/Section';

export default function Contact() {
  const res = useProfile();
  const { copied, error, copy } = useCopy();
  return (
    <Section id="contact" title="Contact">
      <Async res={res}>
        {(p) => (
          <div>
            <h3 className="cta">Let’s build something.</h3>
            <p>{p.contactText}</p>
            <div className="btns">
              <a className="btn pri" href={`mailto:${p.email}`}>Say hello</a>
              <button className="btn" type="button" onClick={() => copy(p.email)}>
                {copied ? 'Email copied ✓' : 'Copy email'}
              </button>
              {p.resume && (
                <a className="btn" href={asset(p.resume)} target="_blank" rel="noopener noreferrer">Download résumé</a>
              )}
            </div>
            {error && <p className="err">Couldn’t copy. Email me at {p.email}</p>}
          </div>
        )}
      </Async>
    </Section>
  );
}
