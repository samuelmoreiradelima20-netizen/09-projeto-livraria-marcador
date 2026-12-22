import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <h1>Livraria Marcador</h1>

      <nav>
        <Link to="/livros">Livros</Link>
        <Link to="/sacola">Sacola</Link>
      </nav>
    </header>
  )
}

export default Header