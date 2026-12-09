export default function Async({ res, children }) {
  if (res.loading) return <p>Loading…</p>;
  if (res.error) return <p className="err">Couldn’t load this section: {res.error}</p>;
  return children(res.data);
}
