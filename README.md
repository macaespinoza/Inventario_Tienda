# BOOTCAMP FULL STACK JAVASCRIPT
# MÓDULO 06 - EVALUACIÓN DE PORTAFOLIO
## Alumna: Macarena Espinoza Gatica
========================================================================

# Tienda Online v1.0

Aplicación web para gestionar productos de una tienda en línea. Esta es la primera versión de la tienda, que permite solamente agregar productos y verlos en una lista, en las siguientes versiones se implementará el CRUD completo.

## Requisitos

- Node.js instalado en tu equipo
## Instalación

1. Clonar o descargar el proyecto
2. Abrir terminal en la carpeta del proyecto
3. Ejecutar `npm install` para instalar las dependencias

## Ejecución

- Modo producción: `npm start`
- Modo desarrollo: `npm run dev`

El servidor estará disponible en `http://localhost:3000`

## Rutas disponibles

- `/` - Página de bienvenida
- `/productos` - Ver y agregar productos

## Dependencias utilizadas

- **express**: Framework para crear el servidor web
- **express-handlebars**: Motor de plantillas para renderizar vistas
- **nodemon** (dev): Reinicia automáticamente el servidor cuando hay cambios

## Estructura del proyecto

```
tienda-online/
├── app.js              # Archivo principal del servidor
├── datos.js            # Módulo para leer/escribir archivos
├── productos.js        # Módulo para gestionar productos
├── data/
│   └── productos.json  # Almacenamiento de productos
├── views/
│   ├── layouts/
│   │   └── main.handlebars
│   ├── index.handlebars
│   ├── productos.handlebars
│   └── error.handlebars
└── public/
    └── css/
        └── styles.css
```

## Notas sobre npm

npm (Node Package Manager) es el gestor de paquetes de Node.js. Permite instalar, actualizar y eliminar dependencias del proyecto. El archivo `package.json` contiene la configuración del proyecto y lista las dependencias necesarias.
