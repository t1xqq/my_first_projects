import { useState, useEffect } from 'react';

export default function ItemForm({ onSubmit, initial, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setTitle(initial?.title || '');
    setDescription(initial?.description || '');
    setCompleted(initial?.completed || false);
    setErrors({});
  }, [initial]);

  const validate = () => {
    const e = {};
    if (!title.trim()) e.title = 'Название обязательно';
    if (title.length > 100) e.title = 'Не более 100 символов';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({ title: title.trim(), description, completed });
    if (!initial) {
      setTitle(''); setDescription(''); setCompleted(false);
    }
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h2>{initial ? '✏️ Редактировать' : '➕ Новый элемент'}</h2>

      <div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название *"
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </div>

      <div>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Описание"
        />
      </div>

      <label>
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
        />
        Выполнено
      </label>

      <div className="form-actions">
        <button type="submit" disabled={!title.trim()}>
          {initial ? 'Сохранить' : 'Создать'}
        </button>
        {initial && (
          <button type="button" onClick={onCancel}>Отмена</button>
        )}
      </div>
    </form>
  );
}