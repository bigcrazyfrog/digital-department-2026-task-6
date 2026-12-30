import { useEffect, useState } from 'react';
import { BookForm } from './BookForm';
import { BookList } from './BookList';
import type { Book } from './types';

export function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  async function loadBooks() {
    setLoading(true);
    setLoadError('');

    try {
      const response = await fetch('/api/books');
      if (!response.ok) {
        throw new Error('Не удалось загрузить книги.');
      }

      const books: Book[] = await response.json();
      setBooks(books);
    } catch {
      setLoadError('Не удалось загрузить книги.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadBooks();
  }, []);

  function addBook(book: Book) {
    setBooks((current) => [...current, book]);
    setQuery('');
  }

  return (
    <main>
      <h1>Полка книг</h1>
      <BookForm onAdd={addBook} disabled={loading || loadError !== ''} />

      <h2>Мои книги</h2>
      <label htmlFor="search">Поиск по названию</label>
      <input
        id="search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div aria-live="polite">
        {loading && <p>Загружаем книги…</p>}
        {loadError && (
          <>
            <p className="error">{loadError}</p>
            <button type="button" onClick={loadBooks}>Повторить загрузку</button>
          </>
        )}
        {!loading && !loadError && <BookList books={books} query={query} />}
      </div>
    </main>
  );
}
