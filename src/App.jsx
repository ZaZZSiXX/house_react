// src/App.jsx
import Tarjeta from './components/Tarjeta';

function App() {
  return (
    <div>
      <h1>Mi Galería de Casas</h1>
      
      {/* Usamos el componente varias veces con distintos datos */}
      <Tarjeta 
        titulo="Casa de Campo" 
        descripcion="Una casa acogedora con chimenea." 
      />
      <Tarjeta 
        titulo="Piso Céntrico" 
        descripcion="Ideal para nómadas digitales." 
      />
    </div>
  );
}

export default App;