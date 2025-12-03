import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [items, setItem] = useState([])
  const [product, setProduct] = useState('')
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerProductos();
  }, []);

  const obtenerProductos = async () => {
    try {
      const res = await fetch("http://localhost:3000/productos");
      const data = await res.json();
      setItem(data)
    } catch (error) {
      console.error("Error al obtener items:", error);
    } finally {
      setCargando(false);
    }
  };

  const addProduct = async (e) => {
    e.preventDefault();

    if (product.trim() === '') return;

    const nuevoProducto = {
      id: crypto.randomUUID(),
      productName: product.toUpperCase().trim(),
      checked: false
    };

    try {
      const res = await fetch('http://localhost:3000/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoProducto)
      });

      const data = await res.json();
      console.log("Respuesta backend:", data);

      await obtenerProductos()

      setProduct('');
    } catch (error) {
      console.error("Error agregando producto:", error);
    }
  };

  const createHandleRemoveItem = (id) => async () => {
    try {
      const res = await fetch('http://localhost:3000/productos', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });

      const data = await res.json();
      console.log("Respuesta backend:", data);

      await obtenerProductos()

    } catch (error) {
      console.error("Error agregando producto:", error);
    }
  }

  const createHandleCheckProduct = (id) => async () => {

    try {
      const res = await fetch('http://localhost:3000/productos', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });

      const data = await res.json();
      console.log("Respuesta backend:", data);

      await obtenerProductos()

    } catch (error) {
      console.error("Error agregando producto:", error);
    }
  }

  if (cargando) return <p>Cargando usuarios...</p>;

  return (
    <>
      <section className="container">
        <h2>Lista De Compras</h2>
        <div className='addProductContainer'>
          <form>
            <input type="text" className='addProductInput' placeholder='Escribe un producto.' value={product} onChange={(e) => setProduct(e.target.value)} />
            <button className='addProductBtn' onClick={addProduct}>Agregar</button>
          </form>
        </div>

        <div className='listaContainer'>
          <ul>
            {
              items.length === 0 ? (
                <p>
                  <strong>No hay productos en la lista.</strong>
                </p>
              ) : (
                items.map((item) => (
                  <li key={item.id}>
                    <span className={item.checked ? 'crossedOut' : ''}>{item.productName}</span>
                    <div className='accionsContainer'>
                      {
                        !item.checked ? (
                          <button onClick={createHandleRemoveItem(item.id)}>Eliminar</button>
                        ) : ('')
                      }

                      <button onClick={createHandleCheckProduct(item.id)}>
                        {!item.checked ? 'Check' : 'Uncheck'}
                      </button>
                    </div>
                  </li>
                ))
              )
            }
          </ul>
        </div>
      </section>
    </>
  )
}

export default App
