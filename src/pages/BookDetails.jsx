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
        const data = await getBookById(id)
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
  if (!book) return <p>Livro não encontrado.</p>

  return (
    <section>
      <Link to="/livros">Voltar ao catálogo</Link>

      <h2>{book.title}</h2>

      <img
        src={book.image}
        alt={`Capa do livro ${book.title}`}
      />

      <p>Autor: {book.author}</p>
      <p>Categoria: {book.category}</p>
      <p>Data de lançamento: {new Date(book.releaseDate).toLocaleDateString('pt-BR')}</p>
      <p>{book.description}</p>

      <p>
        Preço: {book.price.toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        })}
      </p>

      <p>Estoque: {book.stock}</p>

     <button
  onClick={() => {
    console.log('Livro enviado para a sacola:', book)
    addToCart(book)
  }}
  disabled={book.stock === 0}
>
        {book.stock === 0 ? 'Sem estoque' : 'Adicionar à sacola'}
      </button>
    </section>
  )
}

export default BookDetails