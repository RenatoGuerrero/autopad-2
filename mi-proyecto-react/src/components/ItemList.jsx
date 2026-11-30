import { Item } from './Item'

export function ItemList({ items }) {
  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '20px',
      justifyContent: 'center',
      padding: '20px'
    }}>
      {items.map((prod) => (
        <Item key={prod.id} product={prod} />
      ))}
    </div>
  )
}
