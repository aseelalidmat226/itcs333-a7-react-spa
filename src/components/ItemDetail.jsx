export default function ItemDetail({ item, onClear }) {
  if (!item) {
    return (
      <section aria-label="Item details">
        <h2>Item Details</h2>
        <p>Select an item to view its details.</p>
      </section>
    );
  }

  const title = item.name ?? item.title ?? `Item ${item.id ?? ''}`;

  return (
    <section aria-label="Item details">
      <h2>Item Details</h2>
      <p>
        <span>Name:</span> <span>{title}</span>
      </p>
      {item.price !== undefined && (
        <p>
          <span>Cost:</span> <span>${item.price}</span>
        </p>
      )}
      {item.description && (
        <p>
          <span>Description:</span> <span>{item.description}</span>
        </p>
      )}
      {item.id !== undefined && (
        <p>
          <span>ID:</span> <span>{item.id}</span>
        </p>
      )}
      {onClear && (
        <button type="button" onClick={onClear}>
          Close
        </button>
      )}
    </section>
  );
}
