## 2026-09-24 15:13:43.158Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-24 15:13:43.639Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-09-24 15:13:44.550Z network.error
- method: POST
- url: https://regayijojjmtsuheakhq.supabase.co/auth/v1/token?grant_type=refresh_token
- status: 400
- requestBody: {"refresh_token":"[redacted:length=12]"}
- response: {"code":"refresh_token_not_found","message":"Invalid Refresh Token: Refresh Token Not Found"}
- durationMs: 919

## 2026-09-24 15:13:44.550Z console.error
- text: Fetch error from https://regayijojjmtsuheakhq.supabase.co/auth/v1/token?grant_type=refresh_token: {"code":"refresh_token_not_found","message":"Invalid Refresh Token: Refresh Token Not Found"}

## 2026-09-24 15:13:44.738Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-24 15:14:04.102Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-09-24 15:14:04.103Z navigate
- url: http://localhost:3000/login
- via: pushState

## 2026-09-24 15:14:05.167Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:14:05.222Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:14:09.152Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:14:09.295Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-09-24 15:14:09.296Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-09-24 15:14:09.297Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-09-24 15:14:09.297Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-09-24 15:14:10.551Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-09-24 15:14:10.598Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-09-24 15:14:10.599Z submit
- action: http://localhost:3000/login
- fields: [{"label":"Email","type":"email","value":"renzoalberini70@gmail.com","length":25,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-09-24 15:14:12.210Z navigate
- url: http://localhost:3000/admin/dashboard
- via: pushState

## 2026-09-24 15:14:16.926Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar lista"}

## 2026-09-24 15:14:16.926Z navigate
- url: http://localhost:3000/admin/importacion
- via: pushState

## 2026-09-24 15:14:19.454Z click
- element: {"tag":"label","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Elegir archivo"}

## 2026-09-24 15:14:19.454Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"file","id":"archivo-lista","placeholder":null,"label":"Elegir archivo","value":"","valueLength":0,"text":""}

## 2026-09-24 15:14:24.854Z click
- element: {"tag":"div","role":"tabpanel","ariaLabel":null,"name":null,"type":null,"id":"radix-:rg:-content-importacion","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar lista de preciosActualiza precios y agrega productos nuevos por código. Nunca borra productos, imágenes ni solicitudes.Actualizar1. Elegí la lista de preciosSirve el PDF que manda el proveedor, un Excel (.xlsx) o un CSV. En Excel y CSV tiene que haber una columna de código y otra de descripción; precio, unidad, terminación, medida y bulto se toman si están.Elegir otro archivoLista_de_PRUEBA.pdf14 productos encontrados · PDF de 1 páginas1 productos vienen sin precio en la lista: no se muestran en el catálogo hasta que tengan precio.Subir y ver vista previaSubir no modifica ningún producto: sólo prepara la vista previa.Importaciones anterioresFechaListaNuevosActualizadosOcultadosDescartadas24/09/2026Lista septiembre de 202603.3330024/09/2026Lista septiembre de 202603.3330024/09/2026Lista septiembre de 20266562.6770016/09/2026BAUEN - Importación catálogo2.67700702"}

## 2026-09-24 15:14:27.702Z click
- element: {"tag":"div","role":"tabpanel","ariaLabel":null,"name":null,"type":null,"id":"radix-:rg:-content-importacion","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar lista de preciosActualiza precios y agrega productos nuevos por código. Nunca borra productos, imágenes ni solicitudes.Actualizar1. Elegí la lista de preciosSirve el PDF que manda el proveedor, un Excel (.xlsx) o un CSV. En Excel y CSV tiene que haber una columna de código y otra de descripción; precio, unidad, terminación, medida y bulto se toman si están.Elegir otro archivoLista_de_PRUEBA.pdf14 productos encontrados · PDF de 1 páginas1 productos vienen sin precio en la lista: no se muestran en el catálogo hasta que tengan precio.Subir y ver vista previaSubir no modifica ningún producto: sólo prepara la vista previa.Importaciones anterioresFechaListaNuevosActualizadosOcultadosDescartadas24/09/2026Lista septiembre de 202603.3330024/09/2026Lista septiembre de 202603.3330024/09/2026Lista septiembre de 20266562.6770016/09/2026BAUEN - Importación catálogo2.67700702"}

## 2026-09-24 15:15:06.222Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Subir y ver vista previa"}

## 2026-09-24 15:15:14.334Z click
- element: {"tag":"button","role":"switch","ariaLabel":null,"name":null,"type":"button","id":"desactivar","placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-24 15:15:19.095Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"etiqueta-lista","placeholder":null,"label":"Nombre de esta importación","value":"Lista septiembre de 2026","valueLength":24,"text":""}

## 2026-09-24 15:15:19.446Z click
- element: {"tag":"div","role":"tabpanel","ariaLabel":null,"name":null,"type":null,"id":"radix-:rg:-content-importacion","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar lista de preciosActualiza precios y agrega productos nuevos por código. Nunca borra productos, imágenes ni solicitudes.Actualizar2. Revisá los cambios antes de importarHay 14 filas cargadas esperando. Todavía no se modificó ningún producto.11Productos nuevos3Cambian de precio0Sin cambios0Se descartan (sin SKU)Cambios:SKUProductoCambioDetalle990001PRUEBA Tornillo Autoperforante 8x1/2Nuevo15000,00 · MIL990002PRUEBA Tornillo Autoperforante 8x3/4Nuevo17500,00 · MIL990003PRUEBA Tornillo Madera Cabeza Fresada 4x40Nuevo22300,50 · MIL990004PRUEBA Bulon Hexagonal 1/4 x 2Nuevo95120,00 · MIL990005PRUEBA Arandela Plana 3/8Nuevo6250,00 · KG103370Tornillo DRY Cza.Trompeta Pta.Aguja 3,5x016mmPrecio11129.931 -> 99999.00 · MIL128490Tornillo FIX Cza.Philips Pta.Aguja 3.5*16mm CincadoPrecio12320.000 -> 55555.55 · MIL990006PRUEBA Bisagra Cazoleta 35mm Codo 0Nuevo1200,00 · UNI990007PRUEBA Manija Aluminio 128mmNuevo3450,75 · UNI990008PRUEBA Cerradura Cajon Base CuadradaNuevo4800,00 · UNI990009PRUEBA Juego de Correderas Telescopicas 45cmNuevo18900,00 · JUEGO990010PRUEBA Tarugo Nylon N 8 x 100 unidadesNuevo2100,00 · CAJA132145Kit Placard Int. PL18 MR NEO - 2,00x2,60mts.Precio117250.710 -> 150000.00 · UNI990011PRUEBA Producto sin precio (tiene que quedar oculto)Nuevosin precio · UNINombre de esta importaciónOcultar productos que no están en esta listaSe ocultan del catálogo, no se borran. Dejalo apagado si el archivo es sólo una parte de la lista.Importar listaDescartar esta cargaImportaciones anterioresFechaListaNuevosActualizadosOcultadosDescartadas24/09/2026Lista septiembre de 202603.3330024/09/2026Lista septiembre de 202603.3330024/09/2026Lista septiembre de 20266562.6770016/09/2026BAUEN - Importación catálogo2.67700702"}

## 2026-09-24 15:15:20.894Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"etiqueta-lista","placeholder":null,"label":"Nombre de esta importación","value":"Lista septiembre de 2026","valueLength":24,"text":""}

## 2026-09-24 15:15:24.264Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"etiqueta-lista","placeholder":null,"label":"Nombre de esta importación","value":"Lista septiembre de 2026","valueLength":24,"text":""}

## 2026-09-24 15:15:25.390Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"etiqueta-lista","placeholder":null,"label":"Nombre de esta importación","value":"Lista septiembre de 2026","valueLength":24,"text":""}

## 2026-09-24 15:15:31.327Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"etiqueta-lista","placeholder":null,"label":"Nombre de esta importación","value":"Lista prueba","valueLength":12,"text":""}

## 2026-09-24 15:15:31.327Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"etiqueta-lista","placeholder":null,"label":"Nombre de esta importación","value":"Lista prueba","valueLength":12,"text":""}

## 2026-09-24 15:15:31.390Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar lista"}

## 2026-09-24 15:15:32.663Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"button","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar"}

## 2026-09-24 15:15:41.822Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Productos"}

## 2026-09-24 15:15:41.822Z navigate
- url: http://localhost:3000/admin/productos
- via: pushState

## 2026-09-24 15:16:50.710Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-24 15:16:50.711Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-24 15:16:50.714Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-24 15:16:50.724Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-24 15:16:51.486Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:16:51.534Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:16:54.454Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:16:54.628Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-09-24 15:16:54.628Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-09-24 15:16:54.629Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-09-24 15:16:54.629Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-09-24 15:16:55.791Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-09-24 15:16:55.830Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-09-24 15:16:55.831Z submit
- action: http://localhost:3000/login
- fields: [{"label":"Email","type":"email","value":"tgonzalezeterovich@gmail.com","length":28,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=7]","length":7,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-09-24 15:16:57.304Z navigate
- url: http://localhost:3000/cliente/dashboard
- via: pushState

## 2026-09-24 15:17:23.054Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"BBAUENCatálogoMis pedidosMi cuentaTobiasJulia"}

## 2026-09-24 15:17:23.430Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-24 15:17:23.431Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-24 15:17:23.435Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-24 15:17:23.439Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-24 15:17:24.246Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:17:24.310Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:17:25.207Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-09-24 15:17:25.208Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-09-24 15:17:25.209Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-09-24 15:17:25.209Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-09-24 15:17:26.153Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-09-24 15:17:26.153Z submit
- action: http://localhost:3000/login
- fields: [{"label":"Email","type":"email","value":"renzoalberini70@gmail.com","length":25,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-09-24 15:17:26.888Z navigate
- url: http://localhost:3000/admin/dashboard
- via: pushState

## 2026-09-24 15:17:27.156Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-09-24 15:17:28.846Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar lista"}

## 2026-09-24 15:17:28.847Z navigate
- url: http://localhost:3000/admin/importacion
- via: pushState

## 2026-09-24 15:17:29.990Z click
- element: {"tag":"label","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Elegir archivo"}

## 2026-09-24 15:17:29.990Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"file","id":"archivo-lista","placeholder":null,"label":"Elegir archivo","value":"","valueLength":0,"text":""}

## 2026-09-24 15:17:37.398Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Subir y ver vista previa"}

## 2026-09-24 15:17:49.134Z click
- element: {"tag":"button","role":"switch","ariaLabel":null,"name":null,"type":"button","id":"desactivar","placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-24 15:17:54.310Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar lista"}

## 2026-09-24 15:17:58.606Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"button","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar"}

## 2026-09-24 15:18:03.087Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-24 15:18:03.087Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-24 15:18:03.088Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-24 15:18:03.096Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-24 15:18:04.047Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:18:04.110Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:18:07.328Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:18:07.464Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-09-24 15:18:07.465Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-09-24 15:18:07.465Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-09-24 15:18:07.466Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-09-24 15:18:08.287Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-09-24 15:18:08.334Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-09-24 15:18:08.335Z submit
- action: http://localhost:3000/login
- fields: [{"label":"Email","type":"email","value":"tgonzalezeterovich@gmail.com","length":28,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=7]","length":7,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-09-24 15:18:08.972Z navigate
- url: http://localhost:3000/cliente/dashboard
- via: pushState

## 2026-09-24 15:18:15.510Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"132"}

## 2026-09-24 15:18:19.286Z click
- element: {"tag":"div","role":"tabpanel","ariaLabel":null,"name":null,"type":null,"id":"radix-:r3j:-content-catalogo","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Más relevantesFiltros3.152 productos· Precios sin IVA135146135146BlancoZocalo de Aluminio para Puerta Epoxi0,80mt.x10 por bulto$ 5.847,90por unidad · sin IVAUNIAgregar135148135148BlancoZocalo de Aluminio para Puerta Epoxi1,00mt.x10 por bulto$ 6.893,29por unidad · sin IVAUNIAgregar135150135150MarronZocalo de Aluminio para Puerta Epoxi0,80mt.x10 por bulto$ 6.037,86por unidad · sin IVAUNIAgregar135151135151MarronZocalo de Aluminio para Puerta Epoxi0,90mt.x10 por bulto$ 6.410,94por unidad · sin IVAUNIAgregar135152135152MarronZocalo de Aluminio para Puerta Epoxi1,00mt.x10 por bulto$ 7.243,04por unidad · sin IVAUNIAgregar136224136224MateZocalo de Aluminio/PVC C/Burlete 100mm x 3,00mts.x10 por bulto$ 14.789,85por unidad · sin IVAUNIAgregar134896134896MateZocalo de Aluminio/PVC C/Burlete 120mm x 3,00mts.x10 por bulto$ 17.101,10por unidad · sin IVAUNIAgregar134932134932MateZocalo de Aluminio/PVC C/Burlete 150mm x 3,00mts.x10 por bulto$ 22.699,70por unidad · sin IVAUNIAgregarMostrando 3.145–3.152 de 3.1521…129130131132"}

## 2026-09-24 15:18:20.550Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"1"}

## 2026-09-24 15:19:59.807Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-24 15:19:59.808Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-24 15:19:59.813Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-24 15:19:59.817Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-24 15:20:00.783Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:20:00.846Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:20:04.500Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-24 15:20:04.615Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-09-24 15:20:04.616Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-09-24 15:20:04.616Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-09-24 15:20:04.616Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-09-24 15:20:05.807Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-09-24 15:20:05.846Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-09-24 15:20:05.847Z submit
- action: http://localhost:3000/login
- fields: [{"label":"Email","type":"email","value":"renzoalberini70@gmail.com","length":25,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-09-24 15:20:06.738Z navigate
- url: http://localhost:3000/admin/dashboard
- via: pushState

## 2026-09-24 15:20:38.686Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Productos"}

## 2026-09-24 15:20:38.687Z navigate
- url: http://localhost:3000/admin/productos
- via: pushState

## 2026-09-24 15:21:40.568Z load
- url: http://localhost:3000/admin/productos
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-24 15:21:51.639Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"2"}

## 2026-09-24 15:21:54.663Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"1"}

## 2026-09-30 22:13:41.195Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 22:13:42.071Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-09-30 22:13:42.237Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 22:13:48.210Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 22:13:48.473Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-09-30 22:13:49.657Z network.error
- method: POST
- url: https://regayijojjmtsuheakhq.supabase.co/auth/v1/token?grant_type=refresh_token
- status: 400
- requestBody: {"refresh_token":"[redacted:length=12]"}
- response: {"code":"refresh_token_not_found","message":"Invalid Refresh Token: Refresh Token Not Found"}
- durationMs: 1190

## 2026-09-30 22:13:49.658Z console.error
- text: Fetch error from https://regayijojjmtsuheakhq.supabase.co/auth/v1/token?grant_type=refresh_token: {"code":"refresh_token_not_found","message":"Invalid Refresh Token: Refresh Token Not Found"}

## 2026-09-30 22:13:49.765Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 22:24:38.225Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 22:24:38.446Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 22:28:10.812Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 22:28:18.313Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 22:28:21.319Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 22:28:21.438Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 22:28:36.789Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 22:28:36.790Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 22:28:46.588Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-09-30 22:28:46.589Z navigate
- url: http://localhost:3000/catalogo
- via: pushState

## 2026-09-30 22:28:54.844Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 22:28:54.845Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 22:29:00.308Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contacto"}

## 2026-09-30 22:29:00.309Z navigate
- url: http://localhost:3000/contacto
- via: pushState

## 2026-09-30 22:29:05.037Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 22:29:05.037Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 22:29:17.644Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 22:29:17.645Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 22:29:27.796Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 22:29:27.797Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 22:29:28.676Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContactoIniciar sesiónRegistrarseConstruyendo puentes comercialesDesde nuestros inicios, nos hemos dedicado a simplificar el proceso de importación y distribución, conectando el mercado latinoamericano con los mejores fabricantes del mundo.Nuestra historia y trayectoriaFundada hace más de una década, BAUEN nació de la necesidad de establecer una cadena de suministro transparente y eficiente. Comenzamos como una pequeña operación de logística y hoy somos un distribuidor clave a nivel nacional.Más de 30 años en el mercadoCompromiso con la excelenciaNo solo movemos cajas; impulsamos negocios. Productos de excelente calidad en nuestro catálogo oficial.Garantía integralTodos nuestros productos están respaldados contra defectos de fábrica.Crecimiento mutuoBuscamos relaciones a largo plazo que potencien tu rentabilidad.BAUEN es la marca comercial de Comercial del Plata SRL, distribuidor mayorista con más de 30 años de trayectoria.Herrajes · Ferretería · Abrasivos · Adhesivos · Bulonería · CortineríaDos sucursales en Paraná, Entre RíosEnlaces rápidosInicioCatálogoSobre nosotrosContactoContacto0343 4330-066343 610-0933 · pago a proveedoresWhatsApp: 343-5-235781ventas@comercialdelplatasrl.comwww.comercialdelplatasrl.comfFacebook: ComercialdelPlataSRL© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados.Política de privacidadTérminos de servicio"}

## 2026-09-30 22:29:31.204Z click
- element: {"tag":"nav","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContacto"}

## 2026-09-30 22:29:32.252Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 22:29:32.253Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 22:29:45.540Z click
- element: {"tag":"section","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Por qué elegir BAUENMás de una década conectando negocios argentinos con proveedores de confianzaImportación directa desde ChinaAcceso a productos de calidad con precios competitivos directamente desde fabricantes chinos.Distribución confiableLogística eficiente y entregas puntuales para que tu negocio nunca se detenga.Catálogo amplioMiles de productos en diversas categorías para satisfacer todas tus necesidades comerciales."}

## 2026-09-30 22:29:48.940Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Más de una década conectando negocios argentinos con proveedores de confianza"}

## 2026-09-30 22:29:49.141Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Más de una década conectando negocios argentinos con proveedores de confianza"}

## 2026-09-30 22:29:53.540Z click
- element: {"tag":"h3","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importación directa desde China"}

## 2026-09-30 22:29:55.940Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Acceso a productos de calidad con precios competitivos directamente desde fabricantes chinos."}

## 2026-09-30 22:30:00.588Z click
- element: {"tag":"h3","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Distribución confiable"}

## 2026-09-30 22:30:01.004Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Logística eficiente y entregas puntuales para que tu negocio nunca se detenga."}

## 2026-09-30 22:30:02.844Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Logística eficiente y entregas puntuales para que tu negocio nunca se detenga."}

## 2026-09-30 22:30:03.068Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Logística eficiente y entregas puntuales para que tu negocio nunca se detenga."}

## 2026-09-30 22:30:04.261Z click
- element: {"tag":"h3","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo amplio"}

## 2026-09-30 22:30:04.620Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Miles de productos en diversas categorías para satisfacer todas tus necesidades comerciales."}

## 2026-09-30 22:30:05.836Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Miles de productos en diversas categorías para satisfacer todas tus necesidades comerciales."}

## 2026-09-30 22:30:05.980Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Miles de productos en diversas categorías para satisfacer todas tus necesidades comerciales."}

## 2026-09-30 22:30:12.741Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Ver productos"}

## 2026-09-30 22:30:12.742Z navigate
- url: http://localhost:3000/cliente/dashboard
- via: pushState

## 2026-09-30 22:30:13.029Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-30 22:30:13.030Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-30 22:30:14.806Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-30 22:30:14.869Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-30 22:30:16.549Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-30 22:30:21.697Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-30 22:30:21.952Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-09-30 22:30:21.953Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-09-30 22:30:21.954Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-09-30 22:30:21.954Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-09-30 22:30:22.589Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-09-30 22:30:22.660Z click
- element: {"tag":"form","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"EmailContraseñaIniciar sesión¿No tienes cuenta? Regístrate aquí"}

## 2026-09-30 22:30:22.988Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-09-30 22:30:22.989Z submit
- action: http://localhost:3000/login
- fields: [{"label":"Email","type":"email","value":"tgonzalezeterovich@gmail.com","length":28,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=7]","length":7,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-09-30 22:30:24.607Z navigate
- url: http://localhost:3000/cliente/dashboard
- via: pushState

## 2026-09-30 22:30:37.645Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-30 22:30:37.645Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 22:30:37.651Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-30 22:30:37.709Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-30 22:32:43.657Z navigate
- url: http://localhost:3000/cliente/dashboard
- via: popstate

## 2026-09-30 22:32:43.926Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-30 22:32:43.927Z navigate
- url: http://localhost:3000/login
- via: replaceState

## 2026-09-30 22:32:45.086Z navigate
- url: http://localhost:3000/login
- via: popstate

## 2026-09-30 22:32:46.551Z navigate
- url: http://localhost:3000/
- via: popstate

## 2026-09-30 22:33:32.724Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-09-30 22:33:32.725Z navigate
- url: http://localhost:3000/catalogo
- via: pushState

## 2026-09-30 22:33:33.109Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContactoIniciar sesiónRegistrarseCatálogo de ProductosTornillería, herrajes, ferretería y accesorios. Buscá por nombre o por el código de 6 dígitos de la lista. Todos los precios son de lista y no incluyen IVA.Más relevantesFiltrosBAUEN es la marca comercial de Comercial del Plata SRL, distribuidor mayorista con más de 30 años de trayectoria.Herrajes · Ferretería · Abrasivos · Adhesivos · Bulonería · CortineríaDos sucursales en Paraná, Entre RíosEnlaces rápidosInicioCatálogoSobre nosotrosContactoContacto0343 4330-066343 610-0933 · pago a proveedoresWhatsApp: 343-5-235781ventas@comercialdelplatasrl.comwww.comercialdelplatasrl.comfFacebook: ComercialdelPlataSRL© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados.Política de privacidadTérminos de servicio"}

## 2026-09-30 22:33:34.180Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 22:33:34.181Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 22:33:36.909Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Desde nuestros inicios, nos hemos dedicado a simplificar el proceso de importación y distribución, conectando el mercado latinoamericano con los mejores fabricantes del mundo."}

## 2026-09-30 22:33:38.980Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Desde nuestros inicios, nos hemos dedicado a simplificar el proceso de importación y distribución, conectando el mercado latinoamericano con los mejores fabricantes del mundo."}

## 2026-09-30 22:33:39.533Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Desde nuestros inicios, nos hemos dedicado a simplificar el proceso de importación y distribución, conectando el mercado latinoamericano con los mejores fabricantes del mundo."}

## 2026-09-30 22:36:25.597Z load
- url: http://localhost:3000/sobre-nosotros
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 22:36:26.717Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-09-30 22:36:26.718Z navigate
- url: http://localhost:3000/catalogo
- via: pushState

## 2026-09-30 22:36:28.019Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContactoIniciar sesiónRegistrarse"}

## 2026-09-30 22:36:28.245Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 22:36:28.246Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 22:36:28.584Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 22:36:30.157Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-09-30 22:36:30.157Z navigate
- url: http://localhost:3000/catalogo
- via: pushState

## 2026-09-30 22:36:31.885Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 22:36:31.885Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 22:37:54.861Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-09-30 22:37:54.861Z navigate
- url: http://localhost:3000/catalogo
- via: pushState

## 2026-09-30 22:37:59.717Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 22:37:59.717Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 22:39:00.221Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contactar ventas"}

## 2026-09-30 22:39:00.222Z navigate
- url: http://localhost:3000/contacto
- via: pushState

## 2026-09-30 22:39:03.837Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"¿Tienes dudas sobre nuestros productos o servicios de importación? Nuestro equipo está listo para ayudarte a encontrar la mejor solución para tu negocio."}

## 2026-09-30 22:39:04.165Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"¿Tienes dudas sobre nuestros productos o servicios de importación? Nuestro equipo está listo para ayudarte a encontrar la mejor solución para tu negocio."}

## 2026-09-30 22:39:05.069Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"¿Tienes dudas sobre nuestros productos o servicios de importación? Nuestro equipo está listo para ayudarte a encontrar la mejor solución para tu negocio."}

## 2026-09-30 22:39:05.821Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"¿Tienes dudas sobre nuestros productos o servicios de importación? Nuestro equipo está listo para ayudarte a encontrar la mejor solución para tu negocio."}

## 2026-09-30 22:39:17.733Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contáctanos¿Tienes dudas sobre nuestros productos o servicios de importación? Nuestro equipo está listo para ayudarte a encontrar la mejor solución para tu negocio.Información directaComercial del Plata SRL · Distribuidor mayorista con más de 30 años de trayectoriaEspecialidadesHerrajes, Ferretería, Abrasivos,Adhesivos, Bulonería y CortineríaSucursalesDos sucursales en Paraná,Entre RíosTeléfono0343 4330-066343 610-0933 (pago a proveedores)WhatsApp343-5-235781Correo electrónicoventas@comercialdelplatasrl.comSitio webwww.comercialdelplatasrl.comfFacebookComercialdelPlataSRLNombre completoEmpresa (Opcional)Correo electrónicoMensajeEnviar mensaje"}

## 2026-09-30 22:39:19.973Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 22:39:19.973Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 22:39:23.845Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 22:39:23.845Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 22:39:56.509Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 22:39:56.509Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 22:39:59.213Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Comenzamos a crecer lentamente, hasta convertirnos hoy en una empresa con una identidad propia, sin renunciar a los valores éticos que nos propusimos respetar desde el inicio. Hoy seguimos trabajando junto a nuestros clientes, tratando de brindarles lo mejor de nosotros, dentro de un marco de respeto y sinceridad en nuestra relación comercial. Contamos con una gran cantidad de colaboradores y asesores que saben de nuestro pensar y encaran sus responsabilidades sin apartarse de estas premisas, trabajando en forma mancomunada para satisfacer las necesidades del cliente. Nos constituimos en una distribuidora lider de innumerables artículos en los que Ud. puede confiar y ofrecer a sus clientes, con suficiente stock para respaldarlo en sus operaciones. Somos distribuidores exclusivos de marcas que poco a poco se van afianzando en el mercado y que sirven al ferretero, la carpinteria y las industrias del aluminio y herreria como instrumento para hacer frente a la irracional instalación de megacentros de compras para la construcción. Espero que sigamos juntos en este camino, pudiendo sortear los escollos que se nos iran presentando"}

## 2026-09-30 22:39:59.469Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Comenzamos a crecer lentamente, hasta convertirnos hoy en una empresa con una identidad propia, sin renunciar a los valores éticos que nos propusimos respetar desde el inicio. Hoy seguimos trabajando junto a nuestros clientes, tratando de brindarles lo mejor de nosotros, dentro de un marco de respeto y sinceridad en nuestra relación comercial. Contamos con una gran cantidad de colaboradores y asesores que saben de nuestro pensar y encaran sus responsabilidades sin apartarse de estas premisas, trabajando en forma mancomunada para satisfacer las necesidades del cliente. Nos constituimos en una distribuidora lider de innumerables artículos en los que Ud. puede confiar y ofrecer a sus clientes, con suficiente stock para respaldarlo en sus operaciones. Somos distribuidores exclusivos de marcas que poco a poco se van afianzando en el mercado y que sirven al ferretero, la carpinteria y las industrias del aluminio y herreria como instrumento para hacer frente a la irracional instalación de megacentros de compras para la construcción. Espero que sigamos juntos en este camino, pudiendo sortear los escollos que se nos iran presentando"}

## 2026-09-30 22:40:10.557Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"No solo movemos cajas; impulsamos negocios. Productos de excelente calidad en nuestro catálogo oficial."}

## 2026-09-30 22:40:26.877Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"No solo movemos cajas; impulsamos negocios. Productos de excelente calidad en nuestro catálogo oficial."}

## 2026-09-30 22:40:28.741Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"No solo movemos cajas; impulsamos negocios. Productos de excelente calidad en nuestro catálogo oficial."}

## 2026-09-30 22:44:09.261Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 22:44:09.262Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 22:44:33.429Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Acceso a productos de calidad con precios competitivos directamente desde fabricantes chinos."}

## 2026-09-30 22:44:33.765Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Acceso a productos de calidad con precios competitivos directamente desde fabricantes chinos."}

## 2026-09-30 22:44:34.087Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Acceso a productos de calidad con precios competitivos directamente desde fabricantes chinos."}

## 2026-09-30 22:45:28.005Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 22:45:28.006Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 22:46:48.821Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-09-30 22:46:48.822Z navigate
- url: http://localhost:3000/catalogo
- via: pushState

## 2026-09-30 22:46:50.829Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 22:46:50.830Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 22:52:02.598Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-30 22:52:02.598Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-09-30 22:52:04.254Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContactoIniciar sesiónRegistrarse"}

## 2026-09-30 22:52:04.502Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-30 22:52:04.502Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-09-30 22:56:23.558Z click
- element: {"tag":"img","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-30 23:01:50.527Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 23:01:50.662Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 23:03:34.935Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 23:03:35.043Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 23:08:49.874Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 23:08:50.012Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 23:09:05.551Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Conocé más sobre BAUEN"}

## 2026-09-30 23:09:05.552Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 23:09:11.185Z navigate
- url: http://localhost:3000/
- via: popstate

## 2026-09-30 23:09:36.847Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Términos de servicio"}

## 2026-09-30 23:09:36.848Z navigate
- url: http://localhost:3000/terminos
- via: pushState

## 2026-09-30 23:09:38.722Z navigate
- url: http://localhost:3000/
- via: popstate

## 2026-09-30 23:09:42.287Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Política de privacidad"}

## 2026-09-30 23:09:42.288Z navigate
- url: http://localhost:3000/privacidad
- via: pushState

## 2026-09-30 23:12:43.719Z load
- url: http://localhost:3000/privacidad
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 23:12:45.571Z load
- url: http://localhost:3000/privacidad
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 23:12:46.567Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 23:12:46.569Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 23:12:46.862Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 23:12:48.103Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-09-30 23:12:48.104Z navigate
- url: http://localhost:3000/catalogo
- via: pushState

## 2026-09-30 23:12:49.367Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 23:12:49.368Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 23:12:50.568Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contacto"}

## 2026-09-30 23:12:50.568Z navigate
- url: http://localhost:3000/contacto
- via: pushState

## 2026-09-30 23:13:03.599Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 23:13:03.600Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 23:14:39.368Z click
- element: {"tag":"svg","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-30 23:14:43.527Z click
- element: {"tag":"img","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-30 23:14:44.175Z click
- element: {"tag":"img","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-30 23:14:51.018Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 23:14:51.664Z load
- url: http://localhost:3000/catalogo
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 23:14:51.190Z navigate
- url: http://localhost:3000/
- via: replaceState

## 2026-09-30 23:14:51.927Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 23:14:51.848Z navigate
- url: http://localhost:3000/catalogo
- via: replaceState

## 2026-09-30 23:15:06.599Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contacto"}

## 2026-09-30 23:15:06.600Z navigate
- url: http://localhost:3000/contacto
- via: pushState

## 2026-09-30 23:15:07.104Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContactoIniciar sesiónRegistrarseContáctanos¿Tienes dudas sobre nuestros productos o servicios de importación? Nuestro equipo está listo para ayudarte a encontrar la mejor solución para tu negocio.Información directaComercial del Plata SRL · Distribuidor mayorista con más de 30 años de trayectoriaEspecialidadesHerrajes, Ferretería, Abrasivos,Adhesivos, Bulonería y CortineríaSucursalesDos sucursales en Paraná,Entre RíosTeléfono0343 4330-066343 610-0933 (pago a proveedores)WhatsApp343-5-235781Correo electrónicoventas@comercialdelplatasrl.comSitio webwww.comercialdelplatasrl.comfFacebookComercialdelPlataSRLNombre completoEmpresa (Opcional)Correo electrónicoMensajeEnviar mensajeBAUEN es la marca comercial de Comercial del Plata SRL, distribuidor mayorista con más de 30 años de trayectoria.Herrajes · Ferretería · Abrasivos · Adhesivos · Bulonería · CortineríaDos sucursales en Paraná, Entre RíosEnlaces rápidosInicioCatálogoSobre nosotrosContactoContacto0343 4330-066343 610-0933 · pago a proveedoresWhatsApp: 343-5-235781ventas@comercialdelplatasrl.comwww.comercialdelplatasrl.comfFacebook: ComercialdelPlataSRL© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados."}

## 2026-09-30 23:15:07.823Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 23:15:07.824Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 23:15:09.183Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-09-30 23:15:09.184Z navigate
- url: http://localhost:3000/catalogo
- via: pushState

## 2026-09-30 23:15:10.281Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 23:15:10.282Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 23:15:14.791Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 23:15:14.792Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 23:15:18.519Z click
- element: {"tag":"nav","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContacto"}

## 2026-09-30 23:15:19.161Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 23:15:19.161Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 23:22:29.138Z load
- url: http://localhost:3000/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 23:22:29.268Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 23:22:31.784Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 23:22:31.785Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 23:22:33.384Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 23:22:33.384Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 23:23:58.928Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContactoIniciar sesiónRegistrarse"}

## 2026-09-30 23:23:59.256Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-09-30 23:23:59.256Z navigate
- url: http://localhost:3000/catalogo
- via: pushState

## 2026-09-30 23:24:01.336Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 23:24:01.337Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 23:24:02.672Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-09-30 23:24:02.672Z navigate
- url: http://localhost:3000/catalogo
- via: pushState

## 2026-09-30 23:24:09.712Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Tornillería, herrajes, ferretería y accesorios. Buscá por nombre o por el código de 6 dígitos de la lista. Todos los precios son de lista y no incluyen IVA."}

## 2026-09-30 23:24:11.104Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-09-30 23:24:11.104Z navigate
- url: http://localhost:3000/sobre-nosotros
- via: pushState

## 2026-09-30 23:24:12.416Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contacto"}

## 2026-09-30 23:24:12.416Z navigate
- url: http://localhost:3000/contacto
- via: pushState

## 2026-09-30 23:25:45.040Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-09-30 23:25:45.041Z navigate
- url: http://localhost:3000/login
- via: pushState

## 2026-09-30 23:25:46.297Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Email"}

## 2026-09-30 23:25:46.472Z click
- element: {"tag":"form","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"EmailContraseñaIniciar sesión¿No tienes cuenta? Regístrate aquí"}

## 2026-09-30 23:25:46.705Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-30 23:25:46.761Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-30 23:25:49.773Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-30 23:25:50.035Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-09-30 23:25:50.036Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-09-30 23:25:50.037Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-09-30 23:25:50.037Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-09-30 23:25:50.426Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-09-30 23:25:50.488Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-09-30 23:25:50.489Z submit
- action: http://localhost:3000/login
- fields: [{"label":"Email","type":"email","value":"renzoalberini70@gmail.com","length":25,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-09-30 23:25:51.931Z navigate
- url: http://localhost:3000/admin/dashboard
- via: pushState

## 2026-09-30 23:25:59.392Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Productos"}

## 2026-09-30 23:25:59.393Z navigate
- url: http://localhost:3000/admin/productos
- via: pushState

## 2026-09-30 23:26:06.528Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Categorías"}

## 2026-09-30 23:26:06.529Z navigate
- url: http://localhost:3000/admin/categorias
- via: pushState

## 2026-09-30 23:26:11.016Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Nueva categoría"}

## 2026-09-30 23:26:11.039Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"nombre","placeholder":null,"label":"Nombre *","value":"","valueLength":0,"text":""}

## 2026-09-30 23:26:12.144Z click
- element: {"tag":"div","role":"dialog","ariaLabel":null,"name":null,"type":null,"id":"radix-:r61:","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Nueva categoríaNombre *DescripciónCancelarCrearClose"}

## 2026-09-30 23:26:12.648Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"button","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Close"}

## 2026-09-30 23:26:13.512Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Clientes"}

## 2026-09-30 23:26:13.513Z navigate
- url: http://localhost:3000/admin/clientes
- via: pushState

## 2026-09-30 23:26:21.217Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Solicitudes"}

## 2026-09-30 23:26:21.217Z navigate
- url: http://localhost:3000/admin/pedidos
- via: pushState

## 2026-09-30 23:26:23.424Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Usuarios"}

## 2026-09-30 23:26:23.425Z navigate
- url: http://localhost:3000/admin/usuarios
- via: pushState

## 2026-09-30 23:26:26.961Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar lista"}

## 2026-09-30 23:26:26.961Z navigate
- url: http://localhost:3000/admin/importacion
- via: pushState

## 2026-09-30 23:26:37.696Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Panel"}

## 2026-09-30 23:26:37.697Z navigate
- url: http://localhost:3000/admin/dashboard
- via: pushState

## 2026-09-30 23:27:52.128Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-09-30 23:27:52.129Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 23:32:07.337Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Con más de 30 años de experiencia en importación y distribución, ofrecemos soluciones confiables y productos de calidad para tu negocio."}

## 2026-09-30 23:32:10.057Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Acceso a productos de calidad con precios competitivos directamente desde fabricantes chinos."}

## 2026-09-30 23:32:11.617Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Acceso a productos de calidad con precios competitivos directamente desde fabricantes chinos."}

## 2026-09-30 23:32:15.489Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importación directa desde ChinaAcceso a productos de calidad con precios competitivos directamente desde fabricantes chinos.Distribución confiableLogística eficiente y entregas puntuales para que tu negocio nunca se detenga.Catálogo amplioMiles de productos en diversas categorías para satisfacer todas tus necesidades comerciales."}

## 2026-09-30 23:32:15.681Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importación directa desde ChinaAcceso a productos de calidad con precios competitivos directamente desde fabricantes chinos.Distribución confiableLogística eficiente y entregas puntuales para que tu negocio nunca se detenga.Catálogo amplioMiles de productos en diversas categorías para satisfacer todas tus necesidades comerciales."}

## 2026-09-30 23:32:16.489Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importación directa desde ChinaAcceso a productos de calidad con precios competitivos directamente desde fabricantes chinos.Distribución confiableLogística eficiente y entregas puntuales para que tu negocio nunca se detenga.Catálogo amplioMiles de productos en diversas categorías para satisfacer todas tus necesidades comerciales."}

## 2026-09-30 23:32:17.105Z click
- element: {"tag":"h3","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo amplio"}

## 2026-09-30 23:32:17.561Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo amplioMiles de productos en diversas categorías para satisfacer todas tus necesidades comerciales."}

## 2026-09-30 23:32:21.969Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Comenzamos a crecer lentamente, hasta convertirnos hoy en una empresa con una identidad propia, sin renunciar a los valores éticos que nos propusimos respetar desde el inicio."}

## 2026-09-30 23:32:24.185Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Comenzamos a crecer lentamente, hasta convertirnos hoy en una empresa con una identidad propia, sin renunciar a los valores éticos que nos propusimos respetar desde el inicio.Hoy seguimos trabajando junto a nuestros clientes, tratando de brindarles lo mejor de nosotros, dentro de un marco de respeto y sinceridad en nuestra relación comercial.Contamos con una gran cantidad de colaboradores y asesores que saben de nuestro pensar y encaran sus responsabilidades sin apartarse de estas premisas, trabajando en forma mancomunada para satisfacer las necesidades del cliente.Nos constituimos en una distribuidora lider de innumerables artículos en los que Ud. puede confiar y ofrecer a sus clientes, con suficiente stock para respaldarlo en sus operaciones.Somos distribuidores exclusivos de marcas que poco a poco se van afianzando en el mercado y que sirven al ferretero, la carpinteria y las industrias del aluminio y herreria como instrumento para hacer frente a la irracional instalación de megacentros de compras para la construcción.Espero que sigamos juntos en este camino, pudiendo sortear los escollos que se nos iran presentando"}

## 2026-09-30 23:32:25.689Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Hoy seguimos trabajando junto a nuestros clientes, tratando de brindarles lo mejor de nosotros, dentro de un marco de respeto y sinceridad en nuestra relación comercial."}

## 2026-09-30 23:32:26.065Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Hoy seguimos trabajando junto a nuestros clientes, tratando de brindarles lo mejor de nosotros, dentro de un marco de respeto y sinceridad en nuestra relación comercial."}

## 2026-09-30 23:32:26.345Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Hoy seguimos trabajando junto a nuestros clientes, tratando de brindarles lo mejor de nosotros, dentro de un marco de respeto y sinceridad en nuestra relación comercial."}

## 2026-09-30 23:32:28.265Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Comenzamos a crecer lentamente, hasta convertirnos hoy en una empresa con una identidad propia, sin renunciar a los valores éticos que nos propusimos respetar desde el inicio.Hoy seguimos trabajando junto a nuestros clientes, tratando de brindarles lo mejor de nosotros, dentro de un marco de respeto y sinceridad en nuestra relación comercial.Contamos con una gran cantidad de colaboradores y asesores que saben de nuestro pensar y encaran sus responsabilidades sin apartarse de estas premisas, trabajando en forma mancomunada para satisfacer las necesidades del cliente.Nos constituimos en una distribuidora lider de innumerables artículos en los que Ud. puede confiar y ofrecer a sus clientes, con suficiente stock para respaldarlo en sus operaciones.Somos distribuidores exclusivos de marcas que poco a poco se van afianzando en el mercado y que sirven al ferretero, la carpinteria y las industrias del aluminio y herreria como instrumento para hacer frente a la irracional instalación de megacentros de compras para la construcción.Espero que sigamos juntos en este camino, pudiendo sortear los escollos que se nos iran presentando"}

## 2026-09-30 23:32:28.625Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contamos con una gran cantidad de colaboradores y asesores que saben de nuestro pensar y encaran sus responsabilidades sin apartarse de estas premisas, trabajando en forma mancomunada para satisfacer las necesidades del cliente."}

## 2026-09-30 23:32:29.169Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contamos con una gran cantidad de colaboradores y asesores que saben de nuestro pensar y encaran sus responsabilidades sin apartarse de estas premisas, trabajando en forma mancomunada para satisfacer las necesidades del cliente."}

## 2026-09-30 23:32:29.625Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contamos con una gran cantidad de colaboradores y asesores que saben de nuestro pensar y encaran sus responsabilidades sin apartarse de estas premisas, trabajando en forma mancomunada para satisfacer las necesidades del cliente."}

## 2026-09-30 23:32:30.065Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contamos con una gran cantidad de colaboradores y asesores que saben de nuestro pensar y encaran sus responsabilidades sin apartarse de estas premisas, trabajando en forma mancomunada para satisfacer las necesidades del cliente."}

## 2026-09-30 23:32:58.401Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Fundada hace más de una década, BAUEN nació de la necesidad de establecer una cadena de suministro transparente y eficiente. Comenzamos como una pequeña operación de logística y hoy somos un distribuidor clave a nivel nacional."}

## 2026-09-30 23:46:58.186Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Salir"}

## 2026-09-30 23:46:58.890Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 23:46:58.909Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-09-30 23:46:58.910Z navigate
- url: http://localhost:3000/login
- via: pushState

## 2026-09-30 23:47:00.363Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-30 23:47:00.418Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-30 23:56:16.739Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-09-30 23:56:20.119Z load
- url: http://localhost:3000/login
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

