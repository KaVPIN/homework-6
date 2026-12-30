import { useState } from 'react';
import type { Book } from '../types';

interface BookFormProps {
  onBookAdded: (book: Book) => void;
  onError: (msg: string) => void;
}

export function BookForm({ onBookAdded, onError }: BookFormProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      onError('Название не может быть пустым');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author, year: new Date().getFullYear() }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Ошибка сервера: ${response.status} ${errorData}`);
      }

      const newBook: Book = await response.json();
      onBookAdded(newBook);
      setTitle('');
      setAuthor('');
    } catch (err: any) {
      onError(err.message || 'Не удалось подключиться к серверу. Проверьте, запущен ли NestJS.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Добавить книгу</h3>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Название книги *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          style={{ width: '100%', padding: '8px', marginBottom: '5px', boxSizing: 'border-box' }}
        />
        <input
          type="text"
          placeholder="Автор"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          disabled={isSubmitting}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Добавление...' : 'Добавить'}
      </button>
    </form>
  );
}