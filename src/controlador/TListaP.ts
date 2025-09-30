import { Productos } from "../entidades/Producto"; // Importa la entidad Productos
export { ListaProductos } // Exporta la lista para usarla en otros archivos

let ListaProductos: Productos[] = []; // Declara la lista de productos

// Intenta recuperar la lista de productos guardada en localStorage
const productosGuardados = localStorage.getItem("ListaProductos");
if (productosGuardados) {
    // Si existe, la convierte de texto a objeto y la asigna a ListaProductos
    ListaProductos = JSON.parse(productosGuardados);
} else {
    // Si no existe, inicializa la lista con productos de ejemplo
    ListaProductos = [
        { Codigo: 1, Nombre: "Switch 1", Precio: 250, Categoria: "Portable", Img: "/switch1.png" },    
        { Codigo: 2, Nombre: "PS5", Precio: 500, Categoria: "Consola", Img: "/ps5.png" },
        { Codigo: 3, Nombre: "Xbox Series X", Precio: 450, Categoria: "Consola", Img: "/xbox.png" },
        { Codigo: 4, Nombre: "Switch 2", Precio: 300, Categoria: "Portable", Img: "/switch2.png" }
    ];
    // Guarda la lista inicial en localStorage para futuras consultas
    localStorage.setItem("ListaProductos", JSON.stringify(ListaProductos));
}

/**
 * Inserta un nuevo producto en la lista y lo guarda en localStorage.
 * Toma los valores del formulario HTML y los agrega como un nuevo producto.
 */
export function InsertarProducto() {
    // Obtiene los valores de los campos del formulario
    let cod = Number((<HTMLInputElement>document.getElementById("codigo")).value);
    let nom = (<HTMLInputElement>document.getElementById("nombre")).value;
    let precio = Number((<HTMLInputElement>document.getElementById("precio")).value);
    let categoria = (<HTMLInputElement>document.getElementById("categoria")).value;
    let imagenInput = <HTMLInputElement>document.getElementById("imagen");
    let imgUrl: string | undefined;

    // Si el usuario seleccionó una imagen, la convierte a base64 y la guarda
    if (imagenInput.files && imagenInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            imgUrl = e.target?.result as string;
            // Crea el producto con la imagen cargada
            const prod = { Codigo: cod, Nombre: nom, Precio: precio, Categoria: categoria, Img: imgUrl };
            ListaProductos.push(prod); // Agrega el producto a la lista
            localStorage.setItem("ListaProductos", JSON.stringify(ListaProductos)); // Actualiza localStorage
        };
        reader.readAsDataURL(imagenInput.files[0]);
    } else {
        // Si no hay imagen, crea el producto con Img vacío
        const prod = { Codigo: cod, Nombre: nom, Precio: precio, Categoria: categoria, Img: "" };
        ListaProductos.push(prod); // Agrega el producto a la lista
        localStorage.setItem("ListaProductos", JSON.stringify(ListaProductos)); // Actualiza localStorage
    }
}

/**
 * Busca un producto por su código y lo prepara para editar.
 * Guarda el producto en localStorage y redirige a la página de edición.
 */
export function EditarProducto(codigo: number) {
    const producto = ListaProductos.find(p => p.Codigo === codigo); // Busca el producto
    if (!producto) {
        console.error("Producto no encontrado."); // Si no existe, muestra error
        return;
    }
    localStorage.setItem("productoEditando", JSON.stringify(producto)); // Guarda el producto a editar
    window.location.href = "editarP.html"; // Redirige a la página de edición
}

/**
 * Elimina un producto de la lista por su código y actualiza localStorage.
 * Luego actualiza la lista mostrada en pantalla.
 */
export function EliminarProducto(codigo: number) {
    const index = ListaProductos.findIndex(p => p.Codigo === codigo); // Busca el índice del producto
    if (index >= 0) {
        ListaProductos.splice(index, 1); // Elimina el producto de la lista
        localStorage.setItem("ListaProductos", JSON.stringify(ListaProductos)); // Actualiza localStorage
    }
    ListarProductos(); // Actualiza la tabla en pantalla
}

/**
 * Muestra todos los productos en una tabla HTML.
 * Recorre la lista y genera las filas con los datos y botones de acción.
 */
export function ListarProductos() {
    let lis = ""; // Variable para acumular el HTML de las filas
    let lista = <HTMLElement>document.getElementById("lista-p"); // Obtiene el elemento de la tabla
    for (let i = 0; i < ListaProductos.length; i++) {
        // Si el producto tiene imagen, la muestra; si no, deja el campo vacío
        const imgHtml = ListaProductos[i].Img ? `<img src="${ListaProductos[i].Img}" alt="Imagen de ${ListaProductos[i].Nombre}" id="img-prod" >` : "";
        // Genera la fila con los datos y los botones de editar/eliminar
        lis += "<tr>" +
            "<td>" + ListaProductos[i].Codigo + "</td>" +
            "<td>" + ListaProductos[i].Nombre + "</td>" +
            "<td>" + ListaProductos[i].Precio + "</td>" +
            "<td>" + ListaProductos[i].Categoria + "</td>" +
            `<td>${imgHtml}</td>` +
            `<td><button class="editar">Editar</button> <button class="eliminar">Eliminar</button></td>` +
            "</tr>";
    }
    lista.innerHTML = lis; // Inserta las filas en la tabla
}



