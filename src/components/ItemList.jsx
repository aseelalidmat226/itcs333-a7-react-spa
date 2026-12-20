export default function ItemList({ items, selectedId, onSelect }) {
  if (!items || items.length === 0) {
    return <p>No items found.</p>;
  }

  return (
    <section aria-label="Items list">
      <h2>All Items</h2>
      <ul>
        {items.map((item, index) => {
          const id = item.id ?? index;
          const label = item.name ?? item.title ?? `Item ${id}`;
          const isSelected = selectedId === id;

          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onSelect(item)}
                aria-pressed={isSelected}
              >
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
