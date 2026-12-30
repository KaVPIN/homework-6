import { useState } from 'react';
import type { Book } from '../types';

interface BookListProps {
  books: Book[];
}

export function BookList({ books }: BookListProps) {
  const [search, setSearch] = useState('');

  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  );

  if (books.length === 0) {
    return <p>Список книг пуст. Добавьте первую книгу!</p>;
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Поиск по названию или автору..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '15px', boxSizing: 'border-box' }}
      />
      <p>Всего книг: {filteredBooks.length} (из {books.length})</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredBooks.map(book => (
          <li key={book.id} style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
            <strong>{book.title}</strong> — {book.author} ({book.year})
          </li>
        ))}
      </ul>
    </div>
  );
}