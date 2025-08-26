export default class CL_Facturacion {
    constructor() {
        this.acSubFactura = 0;
    }
    procesarArticulo(Articulo) {
        return this.acSubFactura += Articulo.subTotalArticulo();
    }
    subTotalFactura() {
        return this.acSubFactura;
    }
    montoIva() {
        return this.subTotalFactura() * 0.16;
    }
    totalFactura() {
        return this.subTotalFactura() + this.montoIva();
    }
}
