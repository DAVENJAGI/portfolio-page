export default function Section({ id, title, children }) {
  return (
    <section id={id} className="sec" aria-label={title}>
      <h2 className="mh">{title}</h2>
      {children}
    </section>
  );
}
