import './style.css'

// Importa la lista y métodos para productos
import { ListaProductos } from "./controlador/TListaP";
import { ListarProductos, InsertarProducto, EditarProducto, EliminarProducto } from "./controlador/TListaP";

let productoEditando: any | null = null;

ListarProductos();
console.log(ListaProductos);

// Declaración de variables
const tabla = document.getElementById("tabla-P") as HTMLTableElement;
const modal = document.getElementById("container-form");
let button = document.getElementById("btn") as HTMLButtonElement;
let buttonCancel = document.getElementById("btn-cancel") as HTMLButtonElement;
let buttonAdd = document.getElementById("btn-add") as HTMLButtonElement;
let primerValor = 0;
let opcion = '';

// Eventos de botones
button.addEventListener("click", save)
buttonAdd.addEventListener("click", () => {
    window.location.href = "paginas/insertarp.html";
})

buttonCancel.addEventListener("click", () => {
  modal.classList.remove('active'); // Oculta el modal
  limpiar(); // Limpia los campos
  primerValor = 0;
  opcion = "";
  console.log("Modal cancelado");
});

// Función abrir modal
function openModal() {
    modal.classList.add('active');
    console.log("Abrir modal");
    modal.onclick = (event: Event) => {
        const target = event.target as HTMLDivElement;
        if (target.className.indexOf("container-form") !== -1) {
            modal.classList.remove("active");
            primerValor = 0;
            limpiar();
            opcion = "";
        }
    };
}

// Función limpiar campos
function limpiar() {
    (<HTMLInputElement>document.getElementById("codigo")).value = '';
    (<HTMLInputElement>document.getElementById("nombre")).value = '';
    (<HTMLInputElement>document.getElementById("precio")).value = '';
    (<HTMLInputElement>document.getElementById("categoria")).value = '';
    (<HTMLInputElement>document.getElementById("imagen")).value = '';
}

// Se llama a la función Insertar o Editar
function save(e: Event): void {
    e.preventDefault();
    if (opcion == "editar") {
        EditarProducto(primerValor);
        primerValor = 0;
        limpiar();
        opcion = "";
    } else {
        InsertarProducto();
        primerValor = 0;
        limpiar();
    }
    modal.classList.remove("active");
}

// Evento para editar producto
tabla.addEventListener('click', (event) => {
    const target = event.target as HTMLButtonElement;
    let parent = (<HTMLElement>(<HTMLElement>event.target).parentNode.parentNode);
    if (target.classList.contains("editar")) {
        openModal();
        const fila = parent;
        primerValor = Number(fila.children[0].innerHTML);
        opcion = "editar";
        productoEditando = ListaProductos.find(producto => producto.Codigo === primerValor) || null;
        (<HTMLInputElement>document.getElementById("codigo")).value = (fila.children[0].innerHTML);
        (<HTMLInputElement>document.getElementById("nombre")).value = (fila.children[1].innerHTML);
        (<HTMLInputElement>document.getElementById("precio")).value = (fila.children[2].innerHTML);
        (<HTMLInputElement>document.getElementById("categoria")).value = (fila.children[3].innerHTML);
        (<HTMLInputElement>document.getElementById("imagen")).value = (fila.children[4].querySelector("img")?.getAttribute("src") || '');
        
        console.log("Editando", productoEditando);
    }
});

// Evento para eliminar producto
tabla.addEventListener('click', (event) => {
    const target = event.target as HTMLButtonElement;
    let parent = (<HTMLElement>(<HTMLElement>event.target).parentNode.parentNode);
    if (target.classList.contains("eliminar")) {
        const fila = parent;
        primerValor = Number(fila.children[0].innerHTML);
        EliminarProducto(primerValor);
        console.log("Eliminado");
        primerValor = 0;
    }
});

// Si tienes un botón "Volver", agrégale el evento también
const buttonVolver = document.getElementById("btn-volver") as HTMLButtonElement;
if (buttonVolver) {
    buttonVolver.addEventListener("click", () => {
        window.location.href = "index.html"; // O la página principal que corresponda
    });
}


