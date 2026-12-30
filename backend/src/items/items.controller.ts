import { Controller, Get, Post, Body } from '@nestjs/common';
import { ItemsService, type Book } from './items.service.js';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  findAll(): Book[] {
    return this.itemsService.findAll();
  }

  @Post()
  create(@Body() data: Partial<Book>): Book {
    return this.itemsService.create(data);
  }
}