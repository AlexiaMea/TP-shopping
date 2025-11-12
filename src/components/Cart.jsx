import useCartStore from '../store/useCartStore'

export default function Cart(){
  const { cart, products, addToCart, removeFromCart, clearCart, total } = useCartStore()

  const lines = cart.map((l) => {
    const p = products.find((pr) => pr.id === l.id)
    return p ? { ...p, quantity: l.quantity, lineTotal: p.price * l.quantity } : null
  }).filter(Boolean)

  if (lines.length === 0) {
    return (
      <div className="card">
        <p className="muted">Votre panier est vide.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            <th>Produit</th>
            <th>Prix</th>
            <th>Qté</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {lines.map((l) => (
            <tr key={l.id}>
              <td>{l.name}</td>
              <td>{l.price.toFixed(2)} €</td>
              <td>
                <div className="qty">
                  <button className="btn" onClick={() => removeFromCart(l.id)}>–</button>
                  <span>{l.quantity}</span>
                  <button className="btn" onClick={() => addToCart(l.id)}>+</button>
                </div>
              </td>
              <td>{l.lineTotal.toFixed(2)} €</td>
              <td>
                <button className="btn" onClick={() => { 
                  for(let i=0;i<l.quantity;i++) removeFromCart(l.id)
                }}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="row" style={{justifyContent:'space-between', marginTop:12}}>
        <button className="btn" onClick={clearCart}>Vider le panier</button>
        <strong>Total : {total().toFixed(2)} €</strong>
      </div>
    </div>
  )
}
