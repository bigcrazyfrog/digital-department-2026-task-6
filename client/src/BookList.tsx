import type { Book } from './types';

type BookListProps = {
  books: Book[];
  query: string;
};

export function BookList({ books, query }: BookListProps) {
  if (books.length === 0) {
    return <p>На полке пока пусто. Добавьте первую книгу.</p>;
  }

  const search = query.trim().toLowerCase();
  const matches = books.filter((book) => book.title.toLowerCase().includes(search));
  matches.sort((a, b) => a.title.localeCompare(b.title, 'ru'));

  if (matches.length === 0) {
    return <p>По вашему запросу ничего не найдено.</p>;
  }

  return (
    <ul>
      {matches.map((book) => (
        <li key={book.id}>{book.title}</li>
      ))}
    </ul>
  );
}
