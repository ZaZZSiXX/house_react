import Boton from './Boton';

function Tarjeta({ titulo, descripcion }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '20px',
      borderRadius: '8px',
      margin: '10px',
      backgroundColor: '#f9f9f9'
    }}>
      <h2>{titulo}</h2>
      <p>{descripcion}</p>

        <Boton 
        titulo="Mandar"         
      />
    </div>
  );
}

export default Tarjeta;