import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Book } from './types';

type BookFormProps = {
  onAdd: (book: Book) => void;
  disabled: boolean;
};

export function BookForm({ onAdd, disabled }: BookFormProps) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = title.trim();
    if (!name) {
      setError('Введите название книги.');
      return;
    }

    setError('');
    setSending(true);
    try {
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: name }),
      });
      if (!response.ok) {
        throw new Error('Не удалось добавить книгу.');
      }

      const book: Book = await response.json();
      onAdd(book);
      setTitle('');
    } catch {
      setError('Не удалось добавить книгу. Попробуйте ещё раз.');
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">
          Название книги
          <input
            id="title"
            placeholder="Например, Белый Клык"
            value={title}
            disabled={sending}
            aria-describedby={error ? 'form-error' : undefined}
            onChange={(event) => {
              setTitle(event.target.value);
              setError('');
            }}
          />
        </label>
        <button type="submit" disabled={disabled || sending}>
          {sending ? 'Добавляем…' : 'Добавить'}
        </button>
      </form>
      {error && <p id="form-error" className="error" role="alert">{error}</p>}
    </>
  );
}
