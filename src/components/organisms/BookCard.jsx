import { Link } from 'react-router-dom'

function BookCard({ book }) {
  return (
    <article>
      <Link to={`/livros/${book.id}`}>
        <img
          src={book.image}
          alt={`Capa do livro ${book.title}`}
          width="120"
        />

        <h3>{book.title}</h3>
      </Link>

      <p>Autor: {book.author}</p>
      <p>Categoria: {book.category}</p>
      <p>
        Lançamento:{' '}
        {new Date(book.releaseDate).toLocaleDateString('pt-BR')}
      </p>
      <p>
        Preço:{' '}
        {book.price.toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        })}
      </p>

      <Link to={`/livros/${book.id}`}>Ver detalhes</Link>

      <button type="button">Adicionar à sacola</button>
    </article>
  )
}

export default BookCard