import test from 'node:test';
import assert from 'node:assert/strict';
import { books, formatPrice } from '../src/books.js';

test('catalog has six books with unique ids', () => {
  assert.equal(books.length, 6);
  assert.equal(new Set(books.map((book) => book.id)).size, 6);
});

test('each book has valid details and a positive price', () => {
  for (const book of books) {
    assert.ok(book.title);
    assert.ok(book.author);
    assert.ok(book.category);
    assert.ok(book.price > 0);
  }
});

test('price formatter includes Uzbek sum currency', () => {
  assert.match(formatPrice(89000), /сум/);
  assert.match(formatPrice(89000), /89/);
});
