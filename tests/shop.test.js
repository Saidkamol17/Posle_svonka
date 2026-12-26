import test from 'node:test';
import assert from 'node:assert/strict';

const books = [
  { id: 1, title: 'The Little Prince', price: 12 },
  { id: 2, title: 'Clean Code', price: 28 },
];

test('book catalogue contains books with titles and positive prices', () => {
  assert.equal(books.length, 2);
  for (const book of books) {
    assert.ok(book.title.length > 0);
    assert.ok(book.price > 0);
  }
});

test('book ids are unique', () => {
  const ids = books.map((book) => book.id);
  assert.equal(new Set(ids).size, ids.length);
});
