import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section>
      <h2>Página não encontrada</h2>
      <p>Desculpe, não encontramos a página que você procura.</p>
      <Link to="/livros">Voltar para os livros</Link>
    </section>
  )
}

export default NotFound