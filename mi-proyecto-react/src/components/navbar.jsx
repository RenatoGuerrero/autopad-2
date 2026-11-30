import { CartWidget } from "./CartWidget"

export function Navbar(){
    return(
        <nav>
            <div><h1>Autopad</h1>
            <ul>
                <li>Productos</li>
                <li>Nosotros</li>
                <li>Contacto</li>
                <li>Historial</li>
            </ul>
            <CartWidget />
        </div>
        </nav>


    );
}