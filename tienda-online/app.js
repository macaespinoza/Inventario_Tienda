// BOOTCAMP FULL STACK JAVASCRIPT
// M06 - Evaluacion de Portafolio
// Alumna: Macarena Espinoza Gatica


const express = require("express")
const exphbs = require("express-handlebars")
const path = require("path")
const { agregarProducto, listarProductos } = require("./productos")
const { initDB } = require("./db")

const app = express()
const PORT = process.env.PORT || 3000

app.engine("handlebars", exphbs.engine())
app.set("view engine", "handlebars")
app.set("views", path.join(__dirname, "views"))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, "public")))

// INICIO
app.get("/", (req, res) => {
    res.render("index", { mensaje: "¡Bienvenid@ al inventario de la tienda!" })
})

// VER PRODUCTOS
app.get("/productos", async (req, res) => {
    const productos = await listarProductos()
    res.render("productos", { productos })
})

// AGREGAR PRODUCTOS
app.post("/productos", async (req, res) => {
    const { nombre, descripcion, precio } = req.body

    if (!nombre || !descripcion || !precio) {
        return res.status(400).send("Todos los campos son obligatorios")
    }

    const nuevoProducto = {
        id: Date.now(),
        nombre,
        descripcion,
        precio: parseInt(precio)
    }

    await agregarProducto(nuevoProducto)
    res.redirect("/productos")
})

// MANEJO DE ERRORES
app.use((req, res) => {
    res.status(404).render("error", { mensaje: "Página no encontrada" })
})

app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).render("error", { mensaje: "Error interno del servidor" })
})

// INICIO DEL SERVER
const startServer = async () => {
    try {
        // Inicializar base de datos
        await initDB()
        console.log("✓ Base de datos inicializada")

        // Iniciar servidor
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error("Error al iniciar el servidor:", error)
        process.exit(1)
    }
}

startServer()
