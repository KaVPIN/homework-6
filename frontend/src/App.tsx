import { useState, useEffect } from 'react';
import type { Book } from './types';
import { BookForm } from './components/BookForm';
import { BookList } from './components/BookList';

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/items');
      if (!response.ok) {
        throw new Error(`Ошибка загрузки: ${response.status}`);
      }
      const data: Book[] = await response.json();
      setBooks(data);
    } catch (err: any) {
      setError('Не удалось загрузить книги. Сервер недоступен.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleBookAdded = (newBook: Book) => {
    setBooks(prev => [...prev, newBook]);
    setError(null);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Моя коллекция книг</h1>
      
      {error && (
        <div style={{ background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>
          ⚠️ {error}
        </div>
      )}

      <BookForm onBookAdded={handleBookAdded} onError={setError} />

      {loading ? (
        <p>Загрузка списка книг...</p>
      ) : (
        <BookList books={books} />
      )}
    </div>
  );
}

export default App;