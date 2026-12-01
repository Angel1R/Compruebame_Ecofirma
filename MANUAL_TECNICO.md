# Manual Técnico y de Operación — Portal Web Compruébame Ecofirma

## 1. Arquitectura del Sistema
* **Frontend:** Ionic Framework + Angular (Standalone Components) en TypeScript.
* **Backend (API REST):** Python 3 + FastAPI desplegado en infraestructura Serverless (Vercel).
* **Base de Datos:** MongoDB Atlas (Clúster NoSQL `Cluster0`, base de datos `compruebame_db`, colección `contactos`).
* **Control de Versiones y Despliegue:** Repositorio Git con integración continua (CI/CD) hacia Vercel.

## 2. Estructura de Archivos Clave
* `Frontend/src/app/home/home.page.ts`: Lógica principal, catálogo de servicios/proyectos, SEO (`Title`/`Meta`), modales y envío de formulario.
* `Frontend/src/app/home/home.page.html`: Maquetación responsiva, secciones, formulario reactivo y avisos legales.
* `Frontend/src/app/services/api.ts`: Servicio HTTP (`HttpClient`) encargado de enviar las solicitudes `POST` hacia `/api/contacto`.
* `Frontend/src/index.html`: Configuración global de metadatos y etiqueta `viewport`.
* `Backend/main.py`: API en FastAPI, validación de esquemas con Pydantic V2, middleware CORS y conexión a MongoDB Atlas.

## 3. Variables de Entorno y Seguridad
Las credenciales nunca se almacenan en el código fuente; se administran desde el panel **Environment Variables** en Vercel:
* `MONGO_URI`: Cadena de conexión segura hacia MongoDB Atlas con usuario de permisos restringidos.
* `FRONTEND_ORIGINS`: Lista de dominios autorizados por la política CORS separados por coma (ej. `https://compruebame.com`).

## 4. Guía de Actualización de Contenidos
1. **Servicios y Proyectos:** Editar los arreglos `servicios` y `proyectosDestacados` dentro de `Frontend/src/app/home/home.page.ts`.
2. **Datos de Contacto y WhatsApp:** Actualizar teléfono, correo o dirección en `Frontend/src/app/home/home.page.html` (sección `#contacto` y enlace `wa.me`).
3. **Publicación de Cambios:** Al confirmar cambios (`git push`) en la rama principal del repositorio, Vercel compila y despliega automáticamente la nueva versión en producción.

## 5. Respaldo, Monitoreo y Mantenimiento
* **Respaldo de Base de Datos:** MongoDB Atlas ejecuta instantáneas (*snapshots*) automatizadas del clúster. Para exportación manual de prospectos, ingresar a *Data Explorer > compruebame_db > contactos > Export Collection* (JSON/CSV).
* **Monitoreo de Disponibilidad:** Consultar el endpoint `GET /health` del backend; una respuesta `{"status": "ok", "database": "connected"}` confirma la operatividad del servidor y la base de datos.
* **Analítica Web:** El evento `generate_lead` se dispara automáticamente en Google Analytics (`gtag`) cada vez que un formulario se registra con éxito.

