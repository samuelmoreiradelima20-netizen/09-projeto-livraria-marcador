import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

function Bag() {
  const { cart, removeFromCart } = useCart()

  const total = cart.reduce((sum, book) => sum + book.price, 0)

  return (
    <section>
      <h2>Minha sacola</h2>

      {cart.length === 0 ? (
        <p>Sua sacola está vazia.</p>
      ) : (
        <>
          {cart.map((book) => (
            <article key={book.id}>
              <h3>{book.title}</h3>

              <img
                src={book.image}
                alt={`Capa do livro ${book.title}`}
                width="100"
              />

              <p>Autor: {book.author}</p>
              <p>Categoria: {book.category}</p>

              <p>
                Preço: {book.price.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}
              </p>

              <button onClick={() => removeFromCart(book.id)}>
                Remover da sacola
              </button>
            </article>
          ))}

          <h3>
            Total: {total.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </h3>

          <Link to="/livros">Continuar comprando</Link>
        </>
      )}
    </section>
  )
}

export default Bag