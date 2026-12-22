
const API_URL = 'https://openlibrary.org'

export async function getBooks(search = 'javascript') {
  try {
    const response = await fetch(
      `${API_URL}/search.json?q=${encodeURIComponent(search)}&limit=20`,
    )

    if (!response.ok) {
      throw new Error('Não foi possível carregar os livros.')
    }

    const data = await response.json()

    return data.docs.map((book) => ({
      id: book.key,
      title: book.title,
      author: book.author_name?.[0] || 'Autor desconhecido',
      coverId: book.cover_i || null,
      year: book.first_publish_year || 'Ano desconhecido',
    }))
  } catch (error) {
    console.error('Erro ao buscar livros:', error)
    throw error
  }
}

export async function getBookById(id) {
  const response = await fetch(`${API_URL}${id}.json`)

  if (!response.ok) {
    throw new Error('Não foi possível carregar os detalhes do livro.')
  }

  const book = await response.json()

  return {
    id: book.key,
    title: book.title,
    description:
      typeof book.description === 'string'
        ? book.description
        : book.description?.value || 'Descrição não disponível.',
    year: book.first_publish_date || 'Ano desconhecido',
    coverId: book.covers?.[0] || null,
  }
}
