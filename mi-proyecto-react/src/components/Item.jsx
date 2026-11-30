export function Item({ product }) {
  return (
    //Estilo de cajas 
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '16px',
      width: '240px',
      textAlign: 'center',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <img
  src={product.imagen}
  alt={product.nombre_producto}
  style={{
    width: '100%',
    height: '160px',
    objectFit: 'contain',
    objectPosition: 'center'
  }}
/>
      <h3 style={{
  fontSize: '16px',
  margin: '8px 0',
  height: '40px',
  lineHeight: '20px',
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical'
}}>
  {product.nombre_producto}
</h3>
      <p style={{ color: '#666', fontSize: '13px', margin: '4px 0' }}>
        Código: {product.codigo}
      </p>
      <span style={{
        marginTop: '8px',
        backgroundColor: '#ff5757',
        color: '#29221D',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: 'bolder'
      }}>
        {product.categoria}
      </span>
    </div>
  )
}
