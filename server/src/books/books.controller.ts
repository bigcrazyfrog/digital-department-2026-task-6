import { Body, Controller, Get, Post } from '@nestjs/common';
import { BooksService } from './books.service';
import type { Book } from './book';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body('title') title: unknown): Book {
    return this.booksService.create(title);
  }
}
