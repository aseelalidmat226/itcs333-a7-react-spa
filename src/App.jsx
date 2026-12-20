import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

const API_URL = '/api/items';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function fetchItems() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(API_URL);
      if (!res.ok) {
        throw new Error(`Failed to fetch items (${res.status})`);
      }
      const data = await res.json();
      setItems(Array.isArray(data) ? data : data.items ?? []);
    } catch (err) {
      setError(err?.message || 'Error loading items.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  async function handleAddItem(newItem) {
    setIsSubmitting(true);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      });
      if (!res.ok) {
        throw new Error(`Failed to add item (${res.status})`);
      }
      const created = await res.json();
      setItems((prev) => [...prev, created?.id ? created : { ...newItem, ...created }]);
      await fetchItems();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main>
      <h1>Items</h1>

      <AddItemForm onAdd={handleAddItem} isSubmitting={isSubmitting} />

      {loading && <p role="status">Loading items...</p>}
      {!loading && error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <div>
          <ItemList
            items={items}
            selectedId={selectedItem?.id}
            onSelect={(item) => setSelectedItem(item)}
          />
          <ItemDetail
            item={selectedItem}
            onClear={() => setSelectedItem(null)}
          />
        </div>
      )}
    </main>
  );
}
