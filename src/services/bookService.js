const API_URL = 'https://api-livraria.coolify.fps92.dev'

export async function getBooks() {
  try {
    const response = await fetch(`${API_URL}/books`)

    if (!response.ok) {
      throw new Error('Não foi possível carregar os livros.')
    }

    const data = await response.json()

    const books = Array.isArray(data) ? data : data.value

    if (!Array.isArray(books)) {
      throw new Error('Formato de resposta da API inválido.')
    }

    return books
  } catch (error) {
    console.error('Erro ao buscar livros:', error)
    throw error
  }
}

export async function getBookById(id) {
  try {
    const response = await fetch(`${API_URL}/books/${id}`)

    if (!response.ok) {
      throw new Error('Não foi possível carregar os detalhes do livro.')
    }

    return await response.json()
  } catch (error) {
    console.error('Erro ao buscar detalhes do livro:', error)
    throw error
  }
}