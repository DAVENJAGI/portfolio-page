import { useProfile } from '../hooks/useProfile';
import { asset } from '../utils/assets';
import Async from './Async';
import Avatar from './Avatar';
import SideNav from './SideNav';
import SocialLinks from './SocialLinks';
import ThemeToggle from './ThemeToggle';
import { MapPin } from 'lucide-react';
import { FileText } from 'lucide-react';

export default function Sidebar({ active }) {
  const res = useProfile();
  return (
    <header className="side">
      <div>
        <Async res={res}>
          {(p) => (
            <div>
              <Avatar name={p.name} photo={p.photo} alt={p.photoAlt} />
              <h1>{p.name}</h1>
              <h2>{p.headline}</h2>
              <p className="tag">{p.tagline}</p>
              {p.location &&  (
                <>
                  <div className="location-row" style={{marginTop: "5px"}}>
                    <MapPin size={16} style={{ color: '#6b7280', flexShrink: 0 }}  />
                    <span className="loc">{p.location}</span>
                  </div>
                </>
              )}
              {p.openToWork && <div className="otw"><span className="pulse" />Open to opportunities</div>}
              {p.resume && (
                <div className="btns">
                  <a className="btn" href={asset(p.resume)} target="_blank" rel="noopener noreferrer">
                    <FileText size={15} /> Résumé
                  </a>
                </div>
              )}
            </div>
          )}
        </Async>
        <SideNav active={active} />
      </div>
      <div className="soc">
        <Async res={res}>{(p) => <SocialLinks links={p.links} />}</Async>
        <ThemeToggle />
      </div>
    </header>
  );
}
