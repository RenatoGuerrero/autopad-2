import './App.css'
import { Navbar } from './components/navbar'
import { ItemListContainer } from './components/ItemListContainer'

function App() {
  return (
    <div>
      <h1>Mi Tienda Online</h1>
    <Navbar/>
    <ItemListContainer greeting="Bienvenido a Autopad, Tienda Virtual a tu servicio"/>
    </div>
    
  )
}

export default App
