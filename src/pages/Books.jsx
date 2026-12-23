import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBooks } from '../services/bookService'

function Books() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadBooks() {
      try {
        const data = await getBooks()
        setBooks(data)
      } catch {
        setError('Não foi possível carregar os livros.')
      } finally {
        setLoading(false)
      }
    }

    loadBooks()
  }, [])

  if (loading) return <p>Carregando livros...</p>
  if (error) return <p>{error}</p>
  if (books.length === 0) return <p>Nenhum livro encontrado.</p>

  return (
    <section>
      <h2>Nosso catálogo</h2>

      {books.map((book) => (
        <article key={book.id}>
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
            Preço: {book.price.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </p>
          <p>Estoque: {book.stock}</p>
        </article>
      ))}
    </section>
  )
}

export default Books