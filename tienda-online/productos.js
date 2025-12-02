const { query } = require("./db")

const agregarProducto = async (producto) => {
    try {
        const result = await query(
            "INSERT INTO productos (nombre, descripcion, precio) VALUES ($1, $2, $3) RETURNING *",
            [producto.nombre, producto.descripcion, producto.precio]
        )
        return result.rows[0]
    } catch (error) {
        console.error("Error al agregar producto:", error)
        throw error
    }
}

const listarProductos = async () => {
    try {
        const result = await query("SELECT * FROM productos ORDER BY id ASC")
        return result.rows
    } catch (error) {
        console.error("Error al listar productos:", error)
        throw error
    }
}

module.exports = { agregarProducto, listarProductos }
