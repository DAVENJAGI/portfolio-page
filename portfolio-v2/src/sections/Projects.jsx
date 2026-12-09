import { useProjects } from '../hooks/useProjects';
import Async from '../components/Async';
import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const res = useProjects();
  return (
    <Section id="projects" title="Projects">
      <Async res={res}>
        {(list) => <ul className="list">{list.map((p) => <ProjectCard key={p.role + p.org} p={p} />)}</ul>}
      </Async>
    </Section>
  );
}
