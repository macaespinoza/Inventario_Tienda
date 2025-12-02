const { Pool } = require("pg")

// Crear pool de conexiones a PostgreSQL
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false
})

// Función para ejecutar queries
const query = async (text, params) => {
    const start = Date.now()
    try {
        const res = await pool.query(text, params)
        const duration = Date.now() - start
        console.log("Query ejecutado:", { text, duration, rows: res.rowCount })
        return res
    } catch (error) {
        console.error("Error en query:", error)
        throw error
    }
}

// Función para inicializar la base de datos
const initDB = async () => {
    try {
        // Crear tabla productos si no existe
        await query(`
            CREATE TABLE IF NOT EXISTS productos (
                id SERIAL PRIMARY KEY,
                nombre VARCHAR(255) NOT NULL,
                descripcion TEXT,
                precio INTEGER NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `)
        console.log("✓ Tabla productos verificada/creada")

        // Verificar si hay productos
        const result = await query("SELECT COUNT(*) FROM productos")
        const count = parseInt(result.rows[0].count)

        // Si no hay productos, insertar datos iniciales
        if (count === 0) {
            const productosIniciales = [
                {
                    nombre: "Cereal Chocapic",
                    descripcion: "Delicioso cereal sabor a chocolate.",
                    precio: 4000
                },
                {
                    nombre: "Leche Nido",
                    descripcion: "Leche entera en polvo.",
                    precio: 9000
                },
                {
                    nombre: "Bowl de cereales",
                    descripcion: "Recipiente cerámico de 400ml.",
                    precio: 2500
                }
            ]

            for (const producto of productosIniciales) {
                await query(
                    "INSERT INTO productos (nombre, descripcion, precio) VALUES ($1, $2, $3)",
                    [producto.nombre, producto.descripcion, producto.precio]
                )
            }
            console.log("✓ Productos iniciales insertados")
        } else {
            console.log(`✓ Base de datos ya contiene ${count} productos`)
        }
    } catch (error) {
        console.error("Error inicializando base de datos:", error)
        throw error
    }
}

module.exports = {
    query,
    initDB,
    pool
}
