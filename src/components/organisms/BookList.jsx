import { Link } from 'react-router-dom'
function BookList({ books }) {
  return (
    <div className="book-list">
      {books.map((book) => (
        <article key={book.id}>
          <a href={`/livros/${book.id}`}>
            <img
              src={book.image}
              alt={`Capa do livro ${book.title}`}
              width="120"
            />

            <h3>{book.title}</h3>
          </a>

          <p>Autor: {book.author}</p>
          <p>Categoria: {book.category}</p>
          <p>
            Preço:{' '}
            {book.price.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </p>
          <p>Estoque: {book.stock}</p>
        </article>
      ))}
    </div>
  )
}

export default BookList