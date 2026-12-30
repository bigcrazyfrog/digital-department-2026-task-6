import { BadRequestException, Injectable } from '@nestjs/common';
import type { Book } from './book';

@Injectable()
export class BooksService {
  private readonly books: Book[] = [];
  private nextId = 1;

  findAll(): Book[] {
    return this.books;
  }

  create(title: unknown): Book {
    if (typeof title !== 'string' || title.trim() === '') {
      throw new BadRequestException('Введите название книги');
    }

    const book = { id: this.nextId, title: title.trim() };
    this.books.push(book);
    this.nextId++;
    return book;
  }
}
