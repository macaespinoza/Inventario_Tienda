# Guía de Despliegue en Railway

Este documento describe cómo desplegar la aplicación de Inventario de Tienda en Railway.

## Configuración del Proyecto

El proyecto está configurado con los siguientes archivos:

- **railway.json**: Configuración de Railway que especifica:
  - La carpeta `tienda-online` como directorio raíz del proyecto
  - Comandos de construcción e inicio
  - Política de reinicio automático

## Pasos para Desplegar

### 1. Crear Cuenta en Railway

1. Ve a [railway.app](https://railway.app)
2. Regístrate o inicia sesión con tu cuenta de GitHub

### 2. Crear Nuevo Proyecto

1. Click en "New Project"
2. Selecciona "Deploy from GitHub repo"
3. Autoriza a Railway para acceder a tus repositorios
4. Selecciona este repositorio

### 3. Configuración Automática

Railway detectará automáticamente:
- El archivo `railway.json` con la configuración
- El `package.json` en la carpeta `tienda-online`
- Las dependencias necesarias (Express, Handlebars)

### 4. Variables de Entorno

El proyecto está configurado para usar el puerto proporcionado por Railway automáticamente mediante `process.env.PORT`.

No se requieren variables de entorno adicionales para el despliegue básico.

### 5. Despliegue

1. Railway iniciará el build automáticamente
2. El proceso ejecutará `npm ci` en la carpeta `tienda-online`
3. Luego iniciará la aplicación con `npm start`
4. Una vez completado, recibirás una URL pública

## Estructura del Proyecto

```
/
├── railway.json          # Configuración de Railway
├── tienda-online/        # Directorio raíz de la aplicación
│   ├── app.js           # Aplicación Express
│   ├── package.json     # Dependencias Node.js
│   ├── productos.js     # Lógica de productos
│   ├── datos.js         # Manejo de datos
│   ├── views/           # Plantillas Handlebars
│   ├── public/          # Archivos estáticos
│   └── data/            # Datos persistentes
```

## Comandos Disponibles

- `npm start`: Inicia el servidor en producción
- `npm run dev`: Inicia el servidor en modo desarrollo (con nodemon)

## Solución de Problemas

### El build falla

- Verifica que todas las dependencias estén en `package.json`
- Revisa los logs de Railway para más detalles

### La aplicación no inicia

- Verifica que el puerto esté correctamente configurado (`process.env.PORT`)
- Revisa los logs de Railway

### Errores de rutas

- Asegúrate de que el archivo `railway.json` especifique correctamente la carpeta `tienda-online`

## Monitoreo

Railway proporciona:
- Logs en tiempo real
- Métricas de uso
- Reinicio automático en caso de fallos

## Actualizar el Despliegue

Para actualizar la aplicación:
1. Haz push de tus cambios a la rama principal
2. Railway detectará los cambios automáticamente
3. Iniciará un nuevo despliegue

## Soporte

Para más información sobre Railway, visita:
- [Documentación de Railway](https://docs.railway.app)
- [Railway Discord](https://discord.gg/railway)
