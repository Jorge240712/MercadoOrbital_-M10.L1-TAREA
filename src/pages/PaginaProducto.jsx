import "./PaginaProducto.css";
// TODO 1.1 · Importa useParams de "react-router".
import { Link, useNavigate, useParams } from "react-router";
// TODO 3.1 · Importa useState y useEffect de "react". Agrega Link al import de "react-router" (lo usa el mensaje de error).
import { useState, useEffect } from "react";

// Página de la dirección "/producto/:id". Una sola página sirve para todas las piezas:
// lo que cambia es el número que viene en la URL.
// Recibe la lista del catálogo (para el precio y la imagen) y la función del carrito.
function PaginaProducto({ productos, onAgregar }) {
    // TODO 1.2 · Lee el parámetro de la URL: const { id } = useParams();
    const { id } = useParams();
    // TODO 3.2 · Tres estados: ficha (null), cargando (true) y error (""), igual que en FichaProducto de la Misión 39.
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [ficha, setFicha] = useState(null);
    // TODO 3.3 · async function cargarFicha(): igual que en FichaProducto, pero la dirección usa el id de la URL:
    //            fetch(`/api/fichas/${id}.json`)
    async function cargarFicha() {
        setCargando(true);
        setError("");

        try {
            const response = await fetch(`/api/fichas/${id}.json`);

            if (!response.ok) {
                throw new Error(`El servidor respondió ${response.status}`);
            }

            const datos = await response.json();
            setFicha(datos);
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }
    // TODO 3.4 · useEffect que llame a cargarFicha(). El arreglo de dependencias es [id], no [].
    useEffect(() => {
        cargarFicha();
    }, [id]);
    // TODO 3.5 · La ficha no trae precio ni imagen: están en la lista del catálogo.
    //            const producto = productos.find((p) => p.id === Number(id));
    const producto = productos.find((p) => p.id === Number(id));
    const navigate = useNavigate();
    function agregarYSeguir() {
        onAgregar(producto);
        navigate("/catalogo");
    }
    // ===== Lo que sigue ya viene escrito. En el TODO 3.7 lo descomentas (selecciona las líneas y Ctrl + /) =====
    //
    if (cargando) return <p className="pagina-estado">Cargando ficha...</p>;
        if (error !== "") {
        return (
                <div className="pagina-estado">
                    <p>Esa pieza no está en el almacén ({error}).</p>
                    <Link to="/catalogo" className="enlace-volver">Volver al catálogo</Link>
                </div>
            );
        }

        return (
            <article className="pagina-producto">
                {producto && <img src={producto.imagen} alt={producto.nombre} className="producto-imagen" />}

                <div className="producto-datos">
                    <h2>{ficha.nombre}</h2>
                    {producto && (
                        <Link className="etiqueta" to={`/catalogo?categoria=${producto.categoria}`}>
                            {producto.categoria}
                        </Link>
                    )}
                    <p className="producto-fabricante">Fabricante: {ficha.fabricante}</p>
                    <p>{ficha.descripcion}</p>

                    <h3>Compatibilidad</h3>
                <ul>
                        {ficha.compatibilidad.map((nave) => (
                            <li key={nave}>{nave}</li>
                        ))}
                    </ul>

                    <p>Stock: {ficha.stock} unidades</p>
                    {ficha.stock === 0 && <span className="agotado">Agotado</span>}
                    {producto && <p className="precio">{producto.precio} cr</p>}

                    <button className="boton-agregar" disabled={ficha.stock === 0 || !producto} onClick={agregarYSeguir}>
                        Agregar y seguir comprando
                    </button>
                    <div className="navegacion-pieza">
                        {Number(id) > 1 && <Link to={`/producto/${Number(id) - 1}`}>Pieza anterior</Link>}
                        {Number(id) < productos.length && <Link to={`/producto/${Number(id) + 1}`}>Pieza siguiente</Link>}
                    </div>
                </div>
            </article>
        );
}

export default PaginaProducto;
