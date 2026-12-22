
import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

function Bag() {
  const { cart, removeFromCart } = useCart()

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

              {book.coverId && (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`}
                  alt={`Capa do livro ${book.title}`}
                  width="100"
                />
              )}

              <p>Ano: {book.year}</p>

              <button onClick={() => removeFromCart(book.id)}>
                Remover da sacola
              </button>
            </article>
          ))}

          <Link to="/livros">Continuar comprando</Link>
        </>
      )}
    </section>
  )
}

export default Bag
