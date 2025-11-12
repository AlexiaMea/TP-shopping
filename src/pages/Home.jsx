import ProductList from '../components/ProductList'
import Cart from '../components/Cart'

export default function Home(){
  return (
    <>
      <h2>Derniers produits</h2>
      <p className="muted">Ajoutez des articles depuis la liste ci-dessous.</p>
      <ProductList limit={3} />

      <h2 style={{marginTop:24}}>Panier rapide</h2>
      <Cart />
    </>
  )
}
