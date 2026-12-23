import { useEffect, useState } from 'react'
import { getBooks } from '../services/bookService'
import BookList from '../components/organisms/BookList'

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
      <BookList books={books} />
    </section>
  )
}

export default Books