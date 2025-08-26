export default class CL_Articulo {
    private _nombre: string = "";
    private _precio: number = 0;
    private _cantidad: number = 0;
    constructor(nombre: string, precio: number, cantidad: number ) {
        this._nombre= nombre;
        this._precio= precio;
        this._cantidad= cantidad;
    }
    set nombre(n:string) {
        this._nombre= n;
    }
    get nombre(): string {
        return this._nombre
    }
    set precio(p:number) {
        this._precio= +p;
    }
    get precio(): number {
        return this._precio
    }
    set cantidad(c:number) {
        this._cantidad= +c
    }
    get cantidad(): number {
        return this._cantidad
    }
    subTotalArticulo(): number {
       return this._cantidad * this._precio;
    }
}