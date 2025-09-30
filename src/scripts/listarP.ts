import '../style.css'

import { ListaProductos, ListarProductos, EditarProducto, EliminarProducto } from "../controlador/TListaP";

// Referencias a los botones y la tabla
let buttonAdd = document.getElementById("btn-add") as HTMLButtonElement;
let buttonVolver = document.getElementById("btn-volver") as HTMLButtonElement;
const tabla = document.getElementById("tabla-P") as HTMLTableElement;

// Botón para agregar producto
buttonAdd.addEventListener("click", (e) => {
    window.location.href = "insertarP.html";
});

// Botón para volver al inicio
buttonVolver.addEventListener("click", (e) => {
    window.location.href = "/index.html";
});

// Listar los productos al cargar la página
ListarProductos();
console.log(ListaProductos);

// Evento para editar producto
tabla.addEventListener('click', (event) => {
    event.preventDefault();
    const target = event.target as HTMLButtonElement;
    if (target.classList.contains("editar")) {
        const fila = target.closest("tr")!;
        const codigo = Number(fila.children[0].textContent);
        EditarProducto(codigo);
    }
});

// Evento para eliminar producto
tabla.addEventListener('click', (event) => {
    event.preventDefault();
    const target = event.target as HTMLButtonElement;
    if (target.classList.contains("eliminar")) {
        const fila = target.closest("tr")!;
        const codigo = Number(fila.children[0].textContent);
        EliminarProducto(codigo);
        console.log("Eliminado");
    }
});