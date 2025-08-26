import CL_Articulo from "./CL_Articulo.js";
import CL_Facturacion from "./CL_Facturacion.js";
let Articulo1 = new CL_Articulo("harina", 40, 2);
let Articulo2 = new CL_Articulo("arroz", 45, 4);
let Articulo3 = new CL_Articulo("azucar", 45, 2);
let Articulo4 = new CL_Articulo("pasta", 47.5, 3);
let Facturacion = new CL_Facturacion;
Facturacion.procesarArticulo(Articulo1);
Facturacion.procesarArticulo(Articulo2);
Facturacion.procesarArticulo(Articulo3);
Facturacion.procesarArticulo(Articulo4);
let salida = document.getElementById("salida");
if (salida)
    salida.innerHTML += `subtotal del articulo 1: ${Articulo1.subTotalArticulo()}bs` + "<br>",
        salida.innerHTML += `subtotal del articulo 2: ${Articulo2.subTotalArticulo()}bs` + "<br>",
        salida.innerHTML += `subtotal del articulo 3: ${Articulo3.subTotalArticulo()}bs` + "<br>",
        salida.innerHTML += `subtotal del articulo 4: ${Articulo4.subTotalArticulo()}bs` + "<br>",
        salida.innerHTML += `subtotal de la factura: ${Facturacion.subTotalFactura()}bs` + "<br>",
        salida.innerHTML += `monto del IVA: ${Facturacion.montoIva()}bs` + "<br>",
        salida.innerHTML += `total de la factura: ${Facturacion.totalFactura()}bs` + "<br>";
else
    console.log("");
