//Se realizan los import
import { useState, useEffect } from 'react'
import products from '../data/products.json'
import { ItemList } from './ItemList'
//Promesa para conseguir productos con Timeout
const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products)
    }, 1000)
  })
}
//Se usa el useEffect para mostrar los productos luego de que pase el segundo del Timeout
export function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
//useEffect con [] porque se renderiza cada que el usuario entre a ver los productos del catalogo
  useEffect(() => {
    getProducts()
      .then((res) => setItems(res))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>{greeting}</h2>
      {loading ? (
        <p>Cargando productos...</p>
      ) : (
        <ItemList items={items} />
      )}
    </div>
  )
}
