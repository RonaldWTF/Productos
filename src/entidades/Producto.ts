export class Productos {
    Codigo:number;
    Nombre:string;
    Categoria:string;
    Precio:number;
    Img?: string;
    
    constructor(cod:number, nom: string, cat: string, pre: number,img?:string)
    {
        this.Codigo = cod;
        this.Nombre = nom;
        this.Categoria = cat;
        this.Precio = pre;
        this.Img = img
    }
}