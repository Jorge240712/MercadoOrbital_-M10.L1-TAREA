// TODO 2.1 · Importa Link de "react-router".
import { Link } from "react-router";
// Pinta un producto y avisa al padre cuando lo agregan.
// Ya no recibe onVerFicha: la ficha ahora es una página con su propia dirección.
function TarjetaProducto({ producto, onAgregar }) {
    return (
        <article className="tarjeta">
            <img src={producto.imagen} alt={producto.nombre} className="tarjeta-imagen" />
            <span className="etiqueta">{producto.categoria}</span>
            <h3>{producto.nombre}</h3>
            <p className="precio">{producto.precio} cr</p>

            {/* TODO 2.2 · Este botón todavía no lleva a ningún lado. Cámbialo por un Link con la misma clase y el mismo texto. */}
            <Link to={`/producto/${producto.id}`} className="boton-ficha">
                Ver ficha
            </Link>

            <button className="boton-agregar" onClick={() => onAgregar(producto)}>
                Agregar al carrito
            </button>
        </article>
    );
}

export default TarjetaProducto;
