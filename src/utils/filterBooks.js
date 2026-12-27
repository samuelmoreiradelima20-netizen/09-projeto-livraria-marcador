export function filterBooks(books, search) {
  return books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()),
  )
}