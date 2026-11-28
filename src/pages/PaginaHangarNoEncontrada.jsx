import { Link } from "react-router";

function PaginaHangarNoEncontrada() {
    return (
        <section>
            <img src="/img/hangar/kuma-perdido.webp" alt="Kuma buscando la sección del hangar" className="kuma-perdido" />
            <h2>Esta zona del hangar no existe</h2>
            <p>Revisa la dirección o vuelve al estado del hangar.</p>
            <Link to="/hangar">Volver al hangar</Link>
        </section>
    );
}

export default PaginaHangarNoEncontrada;
