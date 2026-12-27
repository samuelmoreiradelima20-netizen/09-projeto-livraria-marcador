import { useEffect, useMemo, useState } from 'react'
import { getBooks } from '../services/bookService'
import BookList from '../components/organisms/BookList'
import { filterBooks } from '../utils/filterBooks'

function Books() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  const filteredBooks = useMemo(() => {
    return filterBooks(books, search)
  }, [books, search])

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

      <input
        type="text"
        placeholder="Buscar livro pelo título..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {filteredBooks.length === 0 ? (
        <div>
          <p>Nenhum livro encontrado</p>
          <button type="button" onClick={() => setSearch('')}>
            Limpar busca
          </button>
        </div>
      ) : (
        <BookList books={filteredBooks} />
      )}
    </section>
  )
}

export default Books