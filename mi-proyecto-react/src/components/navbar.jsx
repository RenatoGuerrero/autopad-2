import { CartWidget } from "./CartWidget"

export function Navbar(){
    return(
        <nav>
            <div >
            <ul style={{
                display: 'flex',
      flexWrap: 'wrap',
      gap: '20px',
      justifyContent: 'flex-end',
      padding: '20px', listStyle: 'none'
            }} >
                <li>Productos</li>
                <li>Nosotros</li>
                <li>Contacto</li>
                <li>Historial</li>
                <li><CartWidget /></li>
            </ul>
            
        </div>
        </nav>


    );
}