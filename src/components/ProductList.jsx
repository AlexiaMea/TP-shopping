import useCartStore from '../store/useCartStore'

export default function ProductList({ limit }) {
  const products = useCartStore((s) => s.products)
  const addToCart = useCartStore((s) => s.addToCart)

  const slice = typeof limit === 'number' ? products.slice(-limit) : products

  return (
    <div className="grid">
      {slice.map((p) => (
        <article key={p.id} className="card">
          <h3>{p.name}</h3>
          <span className="muted">{p.price.toFixed(2)} €</span>
          <button className="btn primary" onClick={() => addToCart(p.id)}>
            Ajouter au panier
          </button>
        </article>
      ))}
    </div>
  )
}
