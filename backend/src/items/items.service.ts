import { Injectable, BadRequestException } from '@nestjs/common';

export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
}

@Injectable()
export class ItemsService {
  private items: Book[] = [];

  findAll(): Book[] {
    return this.items;
  }

  create(data: Partial<Book>): Book {
    // Дополнение 1: Отклонение пустых значений и пробелов
    if (!data.title || data.title.trim() === '') {
      throw new BadRequestException('Название книги не может быть пустым или состоять из пробелов');
    }
    
    const newItem: Book = {
      id: crypto.randomUUID(), // Ручное улучшение: использование нативного crypto
      title: data.title.trim(),
      author: data.author?.trim() || 'Неизвестный автор',
      year: data.year || new Date().getFullYear(),
    };
    
    this.items.push(newItem);
    return newItem;
  }
}