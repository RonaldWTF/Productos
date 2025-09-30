import '../style.css'


import { InsertarProducto } from "../controlador/TListaP";

let buttonCancel = document.getElementById("btn-cancel") as HTMLButtonElement;
let button = document.getElementById("btn") as HTMLButtonElement;

buttonCancel.addEventListener("click", (e) => {
    window.location.href = "listarP.html";
})


button.addEventListener("click", (e) => {
    e.preventDefault();
    InsertarProducto();
    alert("Producto nuevo insertado correctamente.");
    window.location.href = "listarP.html"
});


