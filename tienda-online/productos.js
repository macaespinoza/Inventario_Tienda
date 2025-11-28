const { leerArchivo, escribirArchivo } = require("./datos")
const path = require("path")

const archivo = path.join(__dirname, "data", "productos.json")

const agregarProducto = async (producto) => {
    const productos = await leerArchivo(archivo)
    productos.push(producto)
    await escribirArchivo(archivo, productos)
}

const listarProductos = async () => {
    return await leerArchivo(archivo)
}

module.exports = { agregarProducto, listarProductos }
