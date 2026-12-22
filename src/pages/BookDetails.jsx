
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBookById } from '../services/bookService'
import { useCart } from '../contexts/CartContext'

function BookDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadBook() {
      try {
        const data = await getBookById(`/works/${id}`)
        setBook(data)
      } catch {
        setError('Não foi possível carregar este livro.')
      } finally {
        setLoading(false)
      }
    }

    loadBook()
  }, [id])

  if (loading) return <p>Carregando detalhes...</p>
  if (error) return <p>{error}</p>

  return (
    <section>
      <Link to="/livros">Voltar ao catálogo</Link>

      <h2>{book.title}</h2>

      {book.coverId && (
        <img
          src={`https://covers.openlibrary.org/b/id/${book.coverId}-L.jpg`}
          alt={`Capa do livro ${book.title}`}
        />
      )}

      <p>Ano: {book.year}</p>
      <p>{book.description}</p>

      <button onClick={() => addToCart(book)}>
        Adicionar à sacola
      </button>
    </section>
  )
}

export default BookDetails
