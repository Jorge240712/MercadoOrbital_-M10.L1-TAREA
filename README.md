<div align="center">

# 🛰️ Mercado Orbital 4.0

### 🎫 Ticket MO-401 · Una página para cada pieza

![React Router](https://img.shields.io/badge/React%20Router-useParams-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![fetch](https://img.shields.io/badge/fetch-con%20%5Bid%5D-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![useNavigate](https://img.shields.io/badge/React%20Router-useNavigate-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-dev-F69220?style=for-the-badge&logo=pnpm&logoColor=white)

<img src="assets/nova-motor.gif" width="380" alt="Nova arreglando el motor de iones mientras Kuma alumbra">

</div>

---

## 🚀 Misión

> 👩‍🚀 **Nova:** Un piloto quiso mandarle a su copiloto la batería de plasma y solo pudo pasarle `/catalogo`. Cada pieza tiene que tener su propio número de casillero, como en el Hangar 3. Que la dirección diga cuál abrir.

Hoy la ficha de una pieza es un panel que se abre encima del catálogo, y la URL no cambia. Vas a darle a cada pieza su página: `/producto/3` para la batería de plasma, `/producto/7` para el propulsor turbo. Es **una sola página** para las doce piezas. React Router lee el número de la dirección, la página pide esa ficha al servidor y la pinta.

| 📍 Ruta con `:id` | 🔗 Enlace por pieza | 📋 Pedido de la ficha | 🧭 Navegar desde el código |
| --- | --- | --- | --- |
| `producto/:id` y `useParams` | `Link` con `producto.id` | `fetch` con `[id]` | `useNavigate` |

---

## 🧰 Cómo instalar el kit

1. 📂 Abre tu proyecto **Mercado Orbital 3.0** (el de la clase pasada, con las rutas y el layout funcionando).
2. 📋 Copia la carpeta `src/` de este kit **sobre** la de tu proyecto. Cuando pregunte, **reemplaza** los archivos que ya existen.
3. ▶️ Corre `pnpm dev` y abre la app. Todo debe verse igual que antes: inicio, catálogo y taller.

> [!NOTE]
> El botón "Ver ficha" ahora no hace nada. Es normal: de eso se encarga el Ticket 2.

## 📦 Qué trae el kit

| Archivo | Qué es | Qué haces |
| --- | --- | --- |
| 🆕 `src/pages/PaginaProducto.jsx` | La página de cada pieza, a medio hacer | Resuelves los `TODO` de los Tickets 1, 3 y 4 |
| 🆕 `src/pages/PaginaProducto.css` | Estilos de la página de producto, del enlace "Ver ficha" y de los filtros | Nada, ya viene listo |
| 🔁 `src/components/TarjetaProducto.jsx` | La tarjeta, sin la prop `onVerFicha` | Resuelves los `TODO` del Ticket 2 |
| 🔁 `src/components/Catalogo.jsx` | Igual que el tuyo, sin `onVerFicha` | Nada, ya viene listo |
| 🔁 `src/pages/PaginaCatalogo.jsx` | Igual que el tuyo, sin `onVerFicha` | Nada, ya viene listo |
| 🔁 `src/pages/PaginaInicio.jsx` | Igual que el tuyo, sin `onVerFicha` | Nada, ya viene listo |

> [!TIP]
> Tocas tres archivos: `src/App.jsx`, `src/pages/PaginaProducto.jsx` y `src/components/TarjetaProducto.jsx`. Deja abierta la pestaña **Network** y mira la barra de direcciones en cada ticket: ahí se ve el número de la pieza.

---

## 🎫 Tickets

### 1️⃣ Ticket 1 · Una ruta para todas las piezas

📄 Archivos: `src/pages/PaginaProducto.jsx` y `src/App.jsx`.

1. **TODO 1.1.** En `PaginaProducto.jsx`, importa `useParams` de `"react-router"`.
2. **TODO 1.2.** Dentro del componente, lee el parámetro: `const { id } = useParams();`
3. **TODO 1.3.** Escribe `{id}` dentro del `<h2>` de prueba, después de "Ficha de la pieza ".
4. En `App.jsx`, importa `PaginaProducto` desde `./pages/PaginaProducto.jsx`.
5. En `App.jsx`, agrega la ruta **dentro** de la `Route` de `LayoutTienda`, antes de la ruta `path="*"`:

   ```jsx
   <Route path="producto/:id" element={<PaginaProducto productos={productos} onAgregar={agregarAlCarrito} />} />
   ```

**🏁 Listo cuando:**

- [ ] Escribes `localhost:5173/producto/3` en la barra y la página dice "Ficha de la pieza 3", con el encabezado de la tienda arriba.
- [ ] Con `/producto/7` dice "Ficha de la pieza 7": es la misma página con otro número.
- [ ] Con `/producto` a secas sale la página "Esta sección no existe en la estación", porque falta el parámetro.

> [!IMPORTANT]
> El nombre que va dentro de las llaves de `useParams` tiene que ser el mismo que va después de los dos puntos en la ruta. Con `path="producto/:id"` se lee `{ id }`.

### 2️⃣ Ticket 2 · Un enlace para cada tarjeta

📄 Archivos: `src/components/TarjetaProducto.jsx` y `src/App.jsx`.

1. **TODO 2.1.** En `TarjetaProducto.jsx`, importa `Link` de `"react-router"`.
2. **TODO 2.2.** Cambia el `<button className="boton-ficha">` por un `Link` con el mismo texto y la misma clase. La dirección se arma con el `id` del producto:

   ```jsx
   <Link to={`/producto/${producto.id}`} className="boton-ficha">
       Ver ficha
   </Link>
   ```

3. Ahora la ficha tiene su propia página, así que el panel de encima del catálogo sobra. En `App.jsx` borra:
   - el `import` de `FichaProducto`,
   - el estado `fichaId` y `setFichaId`,
   - las dos líneas `onVerFicha={setFichaId}`: una en la ruta del inicio (`index`) y otra en la ruta `catalogo`,
   - el bloque `{fichaId !== null && (<FichaProducto ... />)}` completo.

**🏁 Listo cuando:**

- [ ] Cada tarjeta tiene su "Ver ficha" y, al hacer clic en el de la batería de plasma, la barra dice `/producto/3` y la página muestra "Ficha de la pieza 3".
- [ ] Con otra tarjeta cambia el número de la dirección.
- [ ] Agrega dos repuestos al carrito, haz clic en un "Ver ficha" y mira el contador del encabezado: sigue en 2. El `Link` no recarga la página.
- [ ] La consola no muestra errores.

### 3️⃣ Ticket 3 · Pedir la ficha con el `id`

📄 Archivo: `src/pages/PaginaProducto.jsx`.

El servidor guarda cada ficha en `/api/fichas/<id>.json`. El pedido es el mismo `fetch` con estados que ya hiciste en `FichaProducto`. Lo nuevo es de dónde sale el `id`: de la URL.

1. **TODO 3.1.** Importa `useState` y `useEffect` de `"react"`, y agrega `Link` al import de `"react-router"`.
2. **TODO 3.2.** Declara tres estados: `ficha` (arranca en `null`), `cargando` (arranca en `true`) y `error` (arranca en `""`).
3. **TODO 3.3.** Escribe `async function cargarFicha()`, con `try / catch / finally` como en `FichaProducto`. La dirección usa el `id` de la URL: ``fetch(`/api/fichas/${id}.json`)``. No olvides revisar `response.ok` y, si falla, lanzar ``throw new Error(`El servidor respondió ${response.status}`)`` (cópialo de `FichaProducto`).
4. **TODO 3.4.** Escribe el `useEffect` que llama a `cargarFicha()`. El arreglo de dependencias es `[id]`.
5. **TODO 3.5.** La ficha no trae precio ni imagen: están en la lista del catálogo. Búscala con el mismo `id`, convertido a número:

   ```jsx
   const producto = productos.find((p) => p.id === Number(id));
   ```

6. **TODO 3.6.** Borra el `return` de prueba del Ticket 1 (el `<h2 className="titulo-prueba">`).
7. **TODO 3.7.** Debajo está el resto del componente, ya escrito y comentado: los dos `return` de cargando y de error, y el JSX de la ficha. Selecciona desde `// if (cargando)` hasta el último `// );` y descomenta con `Ctrl + /`.

**🏁 Listo cuando:**

- [ ] `/producto/3` muestra "Cargando ficha..." casi un segundo y luego la batería de plasma, con su fabricante, sus 4 naves compatibles, stock 12, el precio 480 cr y la imagen.
- [ ] Recarga la página estando en `/producto/3`: sigue funcionando.
- [ ] `/producto/8` (Cristal Bit) muestra la etiqueta "Agotado".
- [ ] `/producto/99` muestra "Esa pieza no está en el almacén (El servidor respondió 404)." y un enlace "Volver al catálogo" que funciona.
- [ ] Desde el catálogo, el "Ver ficha" de cada tarjeta lleva a su pieza.

Cuando termines el Ticket 3, puedes borrar `src/components/FichaProducto.jsx`: nadie lo usa.

> [!WARNING]
> Al probar `/producto/99` la consola muestra en rojo `Failed to load resource: ... 404`. Ese aviso lo pone el navegador cuando el servidor responde 404; tu código está bien.

> [!NOTE]
> `useParams` siempre entrega texto: en `/producto/3`, `id` vale `"3"` y `"3" === 3` da `false`. Por eso el `find` usa `Number(id)`. Si el precio no aparece nunca, revisa esa línea.

### 4️⃣ Ticket 4 · Agregar y seguir comprando

📄 Archivo: `src/pages/PaginaProducto.jsx`.

Nova quiere que el piloto agregue la pieza y vuelva al catálogo sin hacer otro clic. `Link` sirve cuando el usuario hace clic para ir a otra página. Aquí la navegación pasa **después** de otra acción (agregar al carrito), y para eso está `useNavigate`.

1. **TODO 4.1.** Agrega `useNavigate` al import de `"react-router"`.
2. **TODO 4.2.** Dentro del componente: `const navigate = useNavigate();`
3. **TODO 4.3.** Escribe la función que hace las dos cosas:

   ```jsx
   function agregarYSeguir() {
       onAgregar(producto);
       navigate("/catalogo");
   }
   ```

4. **TODO 4.4.** En el JSX, en el lugar del comentario, pinta el botón:

   ```jsx
   <button className="boton-agregar" disabled={ficha.stock === 0 || !producto} onClick={agregarYSeguir}>
       Agregar y seguir comprando
   </button>
   ```

**🏁 Listo cuando:**

- [ ] En `/producto/3`, el botón "Agregar y seguir comprando" te lleva a `/catalogo`, el carrito del encabezado sube a 1 y sale el aviso "Agregaste Batería de plasma al carrito".
- [ ] Si repites con la misma pieza, el carrito sube a 2.
- [ ] En `/producto/8` (Cristal Bit) el botón está deshabilitado.
- [ ] La consola no muestra errores.

> [!IMPORTANT]
> `navigate` se llama dentro de una función que corre en un evento (`onClick`). Si lo llamas mientras el componente se pinta, la consola avisa `You should call navigate() in a React.useEffect(), not when your component is first rendered.`

---

## 🌟 Extra para curiosos

Nova quiere dos enlaces al pie de la ficha: **Pieza anterior** y **Pieza siguiente**. Sirven para ver por qué el `[id]` del Ticket 3 importa.

1. En `PaginaProducto.jsx`, en el lugar del comentario `Extra`, agrega un `div` con la clase `navegacion-pieza` y dos `Link`.
2. El de la anterior va a `` `/producto/${Number(id) - 1}` `` y el de la siguiente a `` `/producto/${Number(id) + 1}` ``.
3. Muestra "Pieza anterior" solo si `Number(id) > 1` y "Pieza siguiente" solo si `Number(id) < productos.length`. Con `&&`, como el precio.

**🏁 Listo cuando:**

- [ ] En `/producto/3`, "Pieza siguiente" te lleva a `/producto/4` y la ficha cambia a Casco de piloto, sin recargar.
- [ ] En la pieza 1 no aparece "Pieza anterior" y en la 12 no aparece "Pieza siguiente".
- [ ] Prueba esto: cambia `[id]` por `[]` en el `useEffect` y repite. La URL dice 4, pero la ficha sigue mostrando la batería de plasma. Con un `Link` entre `/producto/3` y `/producto/4` la página no se desmonta, y sin `[id]` el efecto no vuelve a correr. Devuelve el `[id]` antes de entregar.

---

## 📤 Entrega

Sube los cambios a tu repositorio de GitHub (el mismo del Mercado Orbital) y pega el link en Notion.

```bash
git add .
git commit -m "MO-401 una pagina para cada pieza"
git push
```
