# BAUEN — Puesta en marcha con Supabase

La web se generó originalmente con Hostinger Horizons, que usaba **PocketBase**
a través de una ruta (`/hcgi/platform`) que sólo existe dentro de esa
plataforma. Se reemplazó toda la capa de datos por **Supabase** (Postgres +
autenticación + almacenamiento). El diseño visual no se tocó.

Esta guía está actualizada con todo lo que se agregó después: seguridad por
roles, catálogo con SKU, solicitudes de cotización, importación de la lista de
precios (PDF, Excel o CSV) e imágenes de productos. La web **no maneja stock**:
los productos se publican y los clientes mandan solicitudes.

---

## 1. Crear el proyecto en Supabase

1. Entrá a https://supabase.com, creá una cuenta y un **New Project**.
2. Elegí una contraseña de base de datos segura y la región más cercana
   (por ejemplo São Paulo).
3. Esperá 1-2 minutos a que termine de aprovisionarse.

## 2. Crear la base de datos (en este orden)

En **SQL Editor > New query**, abrí cada archivo, copiá **todo** su contenido,
pegalo y ejecutalo (**Run**). Uno por vez y en este orden:

| # | Archivo | Qué hace |
|---|---------|----------|
| 1 | `supabase/schema.sql` | Tablas base: usuarios, categorías, productos, clientes, pedidos. |
| 2 | `supabase/migrations/01_seguridad_roles.sql` | Roles, auditoría, alta automática del perfil al registrarse, protección de rol/estado. |
| 3 | `supabase/migrations/02_rls_policies.sql` | Permisos por fila: quién ve y modifica qué. Cierra el agujero del esquema original que permitía auto-asignarse un rol. |
| 4 | `supabase/migrations/04_catalogo_stock_pedidos.sql` | SKU, unidad de venta (MIL/UNI/KG/MTS), stock auditado, búsqueda, solicitudes de cotización, métricas. |
| 5 | `supabase/migrations/05_importacion_catalogo.sql` | Importación de la lista de precios (staging + merge por SKU, no destructivo). |
| 6 | `supabase/migrations/06_importacion_panel_e_imagenes.sql` | Protege la vista previa de importación y crea el espacio para imágenes de productos. |
| 7 | `supabase/migrations/07_sin_stock_unidades_importacion.sql` | Quita el stock (confirmar una solicitud ya no lo controla), agrega las unidades CAJA / BOLSA / GRUESA / PAR y hace más tolerante la importación. |
| 8 | `supabase/migrations/08_sin_precio_oculto_unidades.sql` | Oculta del catálogo los productos sin precio (y los vuelve a publicar cuando una lista les trae precio). Agrega las unidades CIENTO / JUEGO / ROLLO. |
| 9 | `supabase/migrations/09_arreglo_limpiar_importacion.sql` | Arregla el error "DELETE requires a WHERE clause" al subir una lista. |
| 10 | `supabase/migrations/10_republicar_productos_que_vuelven.sql` | Si una lista vuelve a traer productos que habían quedado ocultos, se publican de nuevo solos. |

`03_pruebas_seguridad.sql` **no se ejecuta entero**: son consultas de
verificación y el alta del administrador (ver paso 6). Todas las migraciones
se pueden volver a ejecutar sin perder datos.

> Si ya tenías una base funcionando, ejecutá sólo las que te falten, en orden
> (por ejemplo, si ya corriste hasta la 09, ejecutá sólo la **10**).

## 3. Configurar la autenticación

**Authentication > Sign In / Providers > Email**:

- **Confirm email** desactivado: los clientes entran apenas se registran.
- Activado: tienen que confirmar el correo antes del primer login (la web ya
  muestra el aviso). Los textos del mail se editan en
  **Authentication > Email Templates**.

## 4. Configurar la web

1. En **Project Settings > API** copiá el **Project URL** y la clave
   **anon public**.
2. En `apps/web`, copiá `.env.example` como `.env` y completalo:

```
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU_ANON_PUBLIC_KEY
```

3. Instalá y probá:

```bash
cd apps/web
npm install
npm run dev      # local, en http://localhost:3000
npm run build    # producción, queda en dist/apps/web
```

Como es una SPA, el hosting tiene que redirigir cualquier ruta desconocida a
`index.html` (en Hostinger ya lo hace el `.htaccess` incluido).

## 5. Funciones del servidor (Edge Functions)

Hay dos, en `supabase/functions/`. Se publican con la
[CLI de Supabase](https://supabase.com/docs/guides/cli):

```bash
supabase login
supabase link --project-ref TU_PROJECT_REF
supabase functions deploy admin-usuarios
supabase functions deploy email-bienvenida
```

- **admin-usuarios**: el admin crea cuentas de empleado y elimina cuentas por
  completo. Usa las claves que Supabase ya le da a toda función; no hay que
  configurar nada más.
- **email-bienvenida** (opcional): mail de bienvenida con
  [Resend](https://resend.com). En **Edge Functions > Secrets** cargá
  `RESEND_API_KEY`, `EMAIL_FROM` (ej. `BAUEN <ventas@tudominio.com>`) y
  `SITIO_URL`. Si no la publicás, el registro funciona igual, sólo que sin
  ese mail.

## 6. Crear el primer administrador

Por seguridad no hay forma de hacerse admin desde la web.

1. Registrate normalmente en `/signup` con el email del administrador.
2. En el **SQL Editor** ejecutá (reemplazando el email en los dos lugares):

```sql
update public.usuarios
   set rol = 'admin', estado = true
 where lower(email) = lower('EMAIL_DEL_ADMIN');

update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data,'{}'::jsonb) || '{"rol":"admin"}'::jsonb
 where lower(email) = lower('EMAIL_DEL_ADMIN');
```

3. Cerrá sesión y volvé a entrar: vas directo a `/admin/dashboard`.

## 7. Clientes y empleados

- **Clientes:** se registran solos desde `/signup`. No hay alta manual: cuando
  mandan una solicitud, su email aparece directamente en **Admin > Solicitudes**,
  y en **Admin > Clientes** se ve la lista de registrados con cuántas
  solicitudes mandó cada uno. Para desactivar una cuenta: **Admin > Usuarios**.
- **Empleados:** desde **Admin > Usuarios > Nuevo empleado** (requiere la
  función `admin-usuarios` del paso 5).

## 8. Importar la lista de precios

Desde **Admin > Importar lista**:

1. Elegí el archivo. Sirve:
   - el **PDF** que manda el proveedor (tiene que ser el PDF original, con
     texto; un escaneo o foto no se puede leer);
   - un **Excel** (.xlsx). Los .xls viejos hay que guardarlos como .xlsx;
   - un **CSV**.

   En Excel y CSV tiene que haber una columna de código y otra de descripción;
   precio, unidad, terminación, medida y bulto se toman si están.
2. La web muestra cuántos productos encontró y avisa lo que no pudo leer con
   seguridad. **Subir y ver vista previa** muestra cuáles son nuevos y cuáles
   cambian de precio. Todavía no se modificó nada.
3. **Importar lista**: aplica los cambios.

Qué hace y qué no hace la importación:

- Actualiza precios y datos por **código**. Crea los productos nuevos.
- **Nunca** toca las imágenes, los destacados ni las solicitudes.
- Si un producto fue editado a mano desde el panel, sólo le actualiza el
  precio (conserva nombre, unidad y atributos).
- Los productos **sin precio no se muestran en el catálogo**. Cuando una
  lista posterior les trae precio, se publican solos.
- Si un código aparece más de una vez, se usa automáticamente el precio más
  actualizado (la sección con fecha más nueva; a igual fecha, el último).
- Las **grillas** del PDF (bulones, tirafondos, tarugos: largo × diámetro) se
  leen completas: el nombre se arma con el título de la grilla + columna +
  fila, y la unidad sale de la leyenda de cada grilla ("PRECIO POR 1000",
  "POR GRUESA", "POR CAJA"...). Sólo quedan marcados para revisar los pocos
  artículos donde la lista no dice si el precio es por caja o por bolsa.
- Unidades de venta: MIL, CIENTO (x100), UNI, KG, MTS, CAJA, BOLSA, GRUESA
  (144 u.), PAR, JUEGO y ROLLO.
- Con la opción "Ocultar productos que no están en esta lista", los faltantes
  se ocultan del catálogo; no se borran. Si una lista posterior los vuelve a
  traer, se publican de nuevo solos. Usala sólo con la lista **completa**.

## 9. Imágenes de productos

En **Admin > Productos > Editar**, botón **Subir imagen** (JPG, PNG, WEBP o
GIF de hasta 5 MB). También se puede pegar una URL. Los productos sin imagen
muestran una ilustración genérica.

Las imágenes se guardan en Supabase Storage (bucket `productos`, que crea la
migración 06). Cualquiera puede verlas; sólo admin y empleados pueden subir.

## 10. Limitaciones conocidas

- Eliminar una cuenta por completo requiere la función `admin-usuarios`. Para
  el día a día alcanza con **desactivar** al usuario (interruptor de Estado).
- Cambiar la imagen de un producto no borra el archivo anterior del Storage
  (a propósito: nunca se pierde una foto por error). Si hiciera falta liberar
  espacio, se borran desde **Storage > productos**.
- La carpeta `plugins/` y parte de `vite.config.js` son herramientas del editor
  de Hostinger Horizons. Sólo actúan en modo desarrollo y no afectan a la web
  publicada.
