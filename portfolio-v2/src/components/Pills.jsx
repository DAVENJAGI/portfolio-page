export default function Pills({ list }) {
  const items = Array.isArray(list) ? list : list ? [list] : [];
  if (items.length === 0) return null;
  return (
    <ul className="pills">
      {items.map((tag, i) => (
        <li key={`${tag}-${i}`}>{tag}</li>
      ))}
    </ul>
  );
}