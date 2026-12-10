export default function ItemList({ items, onEdit, onDelete, onToggle }) {
  if (!items.length) {
    return <p className="empty">Пока пусто. Создайте первый элемент 👆</p>;
  }

  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.id} className={item.completed ? 'done' : ''}>
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => onToggle(item)}
          />
          <div className="content">
            <strong>{item.title}</strong>
            {item.description && <p>{item.description}</p>}
            <small>{new Date(item.createdAt).toLocaleString()}</small>
          </div>
          <div className="actions">
            <button onClick={() => onEdit(item)}>✏️</button>
            <button onClick={() => onDelete(item.id)}>🗑️</button>
          </div>
        </li>
      ))}
    </ul>
  );
}