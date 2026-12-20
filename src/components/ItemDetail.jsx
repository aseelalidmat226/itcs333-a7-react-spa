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
        <strong>Name:</strong> {title}
      </p>
      {item.price !== undefined && (
        <p>
          <strong>Price:</strong> ${item.price}
        </p>
      )}
      {item.description && (
        <p>
          <strong>Description:</strong> {item.description}
        </p>
      )}
      {item.id !== undefined && (
        <p>
          <strong>ID:</strong> {item.id}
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
