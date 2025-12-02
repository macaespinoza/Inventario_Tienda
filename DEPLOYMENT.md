# Guía de Despliegue en Railway con PostgreSQL

Este documento describe cómo desplegar la aplicación de Inventario de Tienda en Railway usando PostgreSQL.

## Descripción

La aplicación usa PostgreSQL para almacenar los productos de forma permanente. Los datos persisten entre deployments y reinicios.

## Configuración del Proyecto

El proyecto incluye:

- **railway.json**: Configuración de Railway
- **db.js**: Módulo de conexión a PostgreSQL
- **tienda-online/.env.example**: Variables de entorno necesarias
- **Inicialización automática**: La BD se crea e inicializa al arrancar

## Pasos para Desplegar

### 1. Crear Cuenta en Railway

1. Ve a [railway.app](https://railway.app)
2. Regístrate o inicia sesión con tu cuenta de GitHub

### 2. Crear Proyecto y PostgreSQL

#### Opción A: Desde GitHub (Recomendado)

1. Click en "New Project"
2. Selecciona "Deploy from GitHub repo"
3. Autoriza a Railway y selecciona el repositorio `Inventario_Tienda`
4. Railway desplegará automáticamente la aplicación

#### Opción B: Crear manualmente

1. Click en "New Project"
2. Selecciona "Provision PostgreSQL"
3. Una vez creado, click en "New" → "GitHub Repo"
4. Selecciona el repositorio

### 3. Agregar PostgreSQL al Proyecto

Si no se agregó automáticamente:

1. En tu proyecto, click en "+ New"
2. Selecciona "Database" → "Add PostgreSQL"
3. Railway creará una base de datos PostgreSQL

### 4. Conectar PostgreSQL a la Aplicación

1. Click en tu servicio de aplicación (tienda-online)
2. Ve a la pestaña "Variables"
3. Click en "+ New Variable" → "Add Reference"
4. Selecciona: `DATABASE_URL` del servicio PostgreSQL
5. Esto creará automáticamente la variable `DATABASE_URL`

**Importante**: La variable debe llamarse exactamente `DATABASE_URL`

### 5. Configurar NODE_ENV (Opcional)

1. En Variables, agrega una nueva variable:
   - Nombre: `NODE_ENV`
   - Valor: `production`

### 6. Despliegue Automático

Railway ahora:
1. ✓ Instalará las dependencias (incluyendo `pg`)
2. ✓ Iniciará la aplicación
3. ✓ Creará la tabla `productos` automáticamente
4. ✓ Insertará los productos iniciales si la BD está vacía
5. ✓ Te dará una URL pública

### 7. Generar URL Pública

1. Click en tu servicio de aplicación
2. Ve a "Settings"
3. En "Networking" → "Public Networking"
4. Click en "Generate Domain"
5. Railway te dará una URL tipo: `tu-app.up.railway.app`

## Verificar el Despliegue

### Ver Logs

1. Click en tu servicio de aplicación
2. Ve a la pestaña "Deployments"
3. Click en el último deployment
4. Verás logs como:

```
✓ Tabla productos verificada/creada
✓ Productos iniciales insertados (o "Base de datos ya contiene X productos")
✓ Base de datos inicializada
Servidor corriendo en http://localhost:XXXX
```

### Probar la Aplicación

Abre la URL generada en tu navegador:
- `/` - Página de inicio
- `/productos` - Ver productos

## Estructura de Base de Datos

### Tabla: productos

```sql
CREATE TABLE productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    precio INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### Productos Iniciales

La aplicación inserta automáticamente estos productos si la BD está vacía:

1. Cereal Chocapic - $4000
2. Leche Nido - $9000
3. Bowl de cereales - $2500

## Desarrollo Local con PostgreSQL

### Requisitos

- PostgreSQL instalado localmente
- Node.js 14+

### Configuración

1. Instala PostgreSQL:
   ```bash
   # Ubuntu/Debian
   sudo apt-get install postgresql

   # macOS
   brew install postgresql
   ```

2. Crea la base de datos:
   ```bash
   createdb tienda_db
   ```

3. Copia el archivo de ejemplo:
   ```bash
   cd tienda-online
   cp .env.example .env
   ```

4. Edita `.env` con tu configuración local:
   ```
   PORT=3000
   DATABASE_URL=postgresql://tu_usuario@localhost:5432/tienda_db
   NODE_ENV=development
   ```

5. Instala dependencias:
   ```bash
   npm install
   ```

6. Inicia en modo desarrollo:
   ```bash
   npm run dev
   ```

La aplicación creará automáticamente la tabla e insertará los datos iniciales.

## Comandos Disponibles

- `npm start`: Inicia el servidor en producción
- `npm run dev`: Inicia el servidor en modo desarrollo (con nodemon)

## Solución de Problemas

### Error: "cannot connect to database"

**Causa**: La variable `DATABASE_URL` no está configurada.

**Solución**:
1. Verifica que PostgreSQL esté agregado al proyecto
2. Verifica que la variable `DATABASE_URL` esté en "Variables"
3. Debe apuntar al servicio PostgreSQL de Railway

### Error: "relation productos does not exist"

**Causa**: La tabla no se creó.

**Solución**:
1. Revisa los logs del deployment
2. La aplicación crea la tabla automáticamente al iniciar
3. Si hay errores de permisos, verifica la conexión a la BD

### Los productos desaparecen después de deploy

**Causa**: Esto NO debería pasar con PostgreSQL.

**Solución**:
1. Verifica que estés usando la misma base de datos PostgreSQL
2. No elimines ni recrees la base de datos
3. Los datos persisten automáticamente en PostgreSQL

### La aplicación no inicia

**Causa**: Error de conexión a PostgreSQL.

**Solución**:
1. Verifica los logs: click en Deployments → último deploy
2. Busca errores de conexión
3. Verifica que `DATABASE_URL` tenga el formato correcto

### Error: "SSL connection required"

**Causa**: Railway requiere SSL en producción.

**Solución**:
El código ya maneja esto automáticamente:
```javascript
ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false
```

## Variables de Entorno

| Variable | Descripción | Obligatoria |
|----------|-------------|-------------|
| `PORT` | Puerto del servidor | No (Railway lo asigna) |
| `DATABASE_URL` | URL de PostgreSQL | **Sí** |
| `NODE_ENV` | Entorno (development/production) | No (default: development) |

## Ventajas de PostgreSQL

✓ **Persistencia permanente**: Los datos nunca se pierden
✓ **Escalable**: Soporta miles de productos
✓ **Gratis en Railway**: Plan gratuito incluido
✓ **Backups automáticos**: Railway hace backups
✓ **Rendimiento**: Mucho más rápido que archivos JSON

## Monitoreo

Railway proporciona:
- **Logs en tiempo real**: Ve cada query ejecutado
- **Métricas de BD**: Uso de CPU, memoria, conexiones
- **Reinicio automático**: Si la app falla, se reinicia
- **Métricas de aplicación**: Requests, errores, uptime

## Actualizar el Despliegue

Para actualizar la aplicación:

1. Haz cambios en tu código local
2. Commit y push:
   ```bash
   git add .
   git commit -m "Descripción de cambios"
   git push
   ```
3. Railway detectará los cambios automáticamente
4. Iniciará un nuevo deployment
5. Los datos en PostgreSQL se mantienen intactos

## Gestión de la Base de Datos

### Ver datos en Railway

1. Click en el servicio PostgreSQL
2. Ve a "Data"
3. Ejecuta queries SQL directamente

### Conectarse desde cliente local

1. En PostgreSQL service, ve a "Connect"
2. Copia el comando de conexión:
   ```bash
   psql postgresql://usuario:password@host:puerto/railway
   ```

### Hacer backup manual

```bash
# Desde Railway, copia DATABASE_URL
pg_dump $DATABASE_URL > backup.sql
```

### Restaurar backup

```bash
psql $DATABASE_URL < backup.sql
```

## Migrar Datos del JSON a PostgreSQL

Los productos del archivo `data/productos.json` se migran automáticamente la primera vez que la aplicación arranca. No necesitas hacer nada manual.

Si quieres agregar más productos iniciales, edita el array `productosIniciales` en `db.js`.

## Recursos Adicionales

- [Documentación de Railway](https://docs.railway.app)
- [PostgreSQL en Railway](https://docs.railway.app/databases/postgresql)
- [Railway Discord](https://discord.gg/railway)
- [Node.js PostgreSQL (pg)](https://node-postgres.com/)

## Arquitectura

```
Cliente
   ↓
Express App (tienda-online)
   ↓
db.js (Pool de conexiones)
   ↓
PostgreSQL Database (Railway)
   ↓
Tabla: productos
```

## Seguridad

- ✓ Conexión SSL en producción
- ✓ Credenciales en variables de entorno
- ✓ Queries parametrizadas (previene SQL injection)
- ✓ Sin archivos .env en git (.gitignore)

---

**¿Necesitas ayuda?** Abre un issue en el repositorio o consulta la documentación de Railway.
