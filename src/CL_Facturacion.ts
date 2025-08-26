import CL_Articulo from "./CL_Articulo.js";

export default class CL_Facturacion {
    private acSubFactura:number = 0;

    constructor() {}

    procesarArticulo(Articulo: CL_Articulo) {
       return this.acSubFactura+= Articulo.subTotalArticulo();
    }
    subTotalFactura(){
        return this.acSubFactura
    }
    montoIva(){
        return this.subTotalFactura() * 0.16
    }
    totalFactura(){
        return this.subTotalFactura() + this.montoIva()
    }

}