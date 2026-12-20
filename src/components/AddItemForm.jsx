import { useState } from 'react';

export default function AddItemForm({ onAdd, isSubmitting }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Name is required.');
      return;
    }

    setError('');
    try {
      await onAdd({
        name: trimmedName,
        description: description.trim(),
      });
      setName('');
      setDescription('');
    } catch (err) {
      setError(err?.message || 'Failed to add item.');
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Add item form">
      <h2>Add Item</h2>

      <div>
        <label htmlFor="item-name">Name</label>
        <input
          id="item-name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={isSubmitting}
        />
      </div>

      <div>
        <label htmlFor="item-description">Description</label>
        <input
          id="item-description"
          name="description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isSubmitting}
        />
      </div>

      {error && <p role="alert">{error}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Add Item'}
      </button>
    </form>
  );
}
