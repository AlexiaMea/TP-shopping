import ProductList from '../components/ProductList'
import Cart from '../components/Cart'

export default function Catalog(){
  return (
    <>
      <h2>Catalogues</h2>
      <ProductList />
      <h2 style={{marginTop:24}}>Votre panier</h2>
      <Cart />
    </>
  )
}
