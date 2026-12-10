import { useEffect, useState, useCallback } from 'react';
import { fetchItems, createItem, updateItem, deleteItem, patchItem } from './api/items';
import ItemList from './components/ItemList';
import ItemForm from './components/ItemForm';
import Loader from './components/Loader';
import ErrorBanner from './components/ErrorBanner';
import './App.css';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const showSuccess = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 2500);
  };

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchItems();
      setItems(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadItems(); }, [loadItems]);

  // Авто-обновление каждые 30 секунд
  useEffect(() => {
    const id = setInterval(loadItems, 30000);
    return () => clearInterval(id);
  }, [loadItems]);

  // СОЗДАНИЕ
  const handleCreate = async (form) => {
    setError(null);
    try {
      const created = await createItem(form);
      setItems(prev => [...prev, created]);
      showSuccess('Элемент создан');
    } catch (e) {
      setError(e.message);
    }
  };

  // ОБНОВЛЕНИЕ
  const handleUpdate = async (id, form) => {
    setError(null);
    try {
      const updated = await updateItem(id, form);
      setItems(prev => prev.map(i => (i.id === id ? updated : i)));
      setEditing(null);
      showSuccess('Элемент обновлён');
    } catch (e) {
      setError(e.message);
    }
  };

  // УДАЛЕНИЕ с подтверждением + оптимистичное обновление
  const handleDelete = async (id) => {
    if (!window.confirm('Удалить элемент?')) return;
    const snapshot = items;
    setItems(prev => prev.filter(i => i.id !== id)); // оптимистично
    try {
      await deleteItem(id);
      showSuccess('Элемент удалён');
    } catch (e) {
      setItems(snapshot); // откат
      setError(e.message);
    }
  };

  // Переключение completed (оптимистично)
  const handleToggle = async (item) => {
    const snapshot = items;
    setItems(prev =>
      prev.map(i => (i.id === item.id ? { ...i, completed: !i.completed } : i))
    );
    try {
      await patchItem(item.id, { completed: !item.completed });
    } catch (e) {
      setItems(snapshot);
      setError(e.message);
    }
  };

  return (
    <div className="app">
      <h1>📋 Task Manager</h1>

      <ItemForm
        onSubmit={editing ? (data) => handleUpdate(editing.id, data) : handleCreate}
        initial={editing}
        onCancel={() => setEditing(null)}
      />

      {loading && <Loader />}
      {error && <ErrorBanner message={error} onClose={() => setError(null)} />}
      {successMsg && <div className="success">{successMsg}</div>}

      <ItemList
        items={items}
        onEdit={setEditing}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
    </div>
  );
}