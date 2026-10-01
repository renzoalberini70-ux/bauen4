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

## 2026-09-30 23:57:36.612Z load
- url: http://localhost:3000/login
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-09-30 23:57:39.221Z navigate
- url: http://localhost:3000/
- via: popstate

## 2026-09-30 23:57:39.542Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-09-30 23:57:39.973Z navigate
- url: http://localhost:3000/catalogo
- via: popstate

## 2026-09-30 23:57:42.323Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContactoIniciar sesiónRegistrarse"}

## 2026-09-30 23:57:42.810Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-09-30 23:57:42.812Z navigate
- url: http://localhost:3000/
- via: pushState

## 2026-09-30 23:58:46.090Z console.error
- text: [vite] Failed to reload /src/index.css. This could be due to syntax errors or importing non-existent modules. (see errors above)

## 2026-10-01 00:24:35.646Z load
- url: http://localhost:3001/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-10-01 00:24:37.014Z navigate
- url: http://localhost:3001/
- via: replaceState

## 2026-10-01 00:24:38.141Z network.error
- method: POST
- url: https://regayijojjmtsuheakhq.supabase.co/auth/v1/token?grant_type=refresh_token
- status: 400
- requestBody: {"refresh_token":"[redacted:length=12]"}
- response: {"code":"refresh_token_not_found","message":"Invalid Refresh Token: Refresh Token Not Found"}
- durationMs: 1134

## 2026-10-01 00:24:38.141Z console.error
- text: Fetch error from https://regayijojjmtsuheakhq.supabase.co/auth/v1/token?grant_type=refresh_token: {"code":"refresh_token_not_found","message":"Invalid Refresh Token: Refresh Token Not Found"}

## 2026-10-01 00:24:38.241Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-10-01 00:24:44.597Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contacto"}

## 2026-10-01 00:24:44.598Z navigate
- url: http://localhost:3001/contacto
- via: pushState

## 2026-10-01 00:24:52.236Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 00:24:52.237Z navigate
- url: http://localhost:3001/login
- via: pushState

## 2026-10-01 00:24:53.685Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:24:53.765Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:24:57.902Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:24:58.159Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 00:24:58.160Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:24:58.161Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 00:24:58.161Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 00:24:58.805Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 00:24:58.860Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 00:24:58.861Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"tgonzalezeterovich@gmail.com","length":28,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=7]","length":7,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:25:00.645Z navigate
- url: http://localhost:3001/cliente/dashboard
- via: pushState

## 2026-10-01 00:25:03.700Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:25:03.701Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:25:07.940Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contacto"}

## 2026-10-01 00:25:07.941Z navigate
- url: http://localhost:3001/contacto
- via: pushState

## 2026-10-01 00:25:15.157Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"name","placeholder":"Ej. Carlos Rodríguez","label":"Nombre completo","value":"","valueLength":0,"text":""}

## 2026-10-01 00:25:15.220Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"name","placeholder":"Ej. Carlos Rodríguez","label":"Nombre completo","value":"","valueLength":0,"text":""}

## 2026-10-01 00:25:19.981Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"name","placeholder":"Ej. Carlos Rodríguez","label":"Nombre completo","value":"Tobias Gonzalez","valueLength":15,"text":""}

## 2026-10-01 00:25:19.981Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"name","placeholder":"Ej. Carlos Rodríguez","label":"Nombre completo","value":"Tobias Gonzalez","valueLength":15,"text":""}

## 2026-10-01 00:25:19.981Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"company","placeholder":"Ej. Soluciones SRL","label":"Empresa (Opcional)","value":"","valueLength":0,"text":""}

## 2026-10-01 00:25:20.044Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"company","placeholder":"Ej. Soluciones SRL","label":"Empresa (Opcional)","value":"","valueLength":0,"text":""}

## 2026-10-01 00:25:27.721Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"company","placeholder":"Ej. Soluciones SRL","label":"Empresa (Opcional)","value":"Agencia de software","valueLength":19,"text":""}

## 2026-10-01 00:25:28.469Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"company","placeholder":"Ej. Soluciones SRL","label":"Empresa (Opcional)","value":"Agencia de software","valueLength":19,"text":""}

## 2026-10-01 00:25:28.469Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Correo electrónico","value":"","valueLength":0,"text":""}

## 2026-10-01 00:25:28.532Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Correo electrónico","value":"","valueLength":0,"text":""}

## 2026-10-01 00:25:35.348Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Correo electrónico","value":"tgon","valueLength":4,"text":""}

## 2026-10-01 00:25:35.348Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Correo electrónico","value":"tgon","valueLength":4,"text":""}

## 2026-10-01 00:25:35.349Z focus
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"message","placeholder":"¿En qué podemos ayudarte hoy?","label":"Mensaje","value":"","valueLength":0,"text":""}

## 2026-10-01 00:25:36.157Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Correo electrónico","value":"tgon","valueLength":4,"text":""}

## 2026-10-01 00:25:36.244Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Correo electrónico","value":"tgon","valueLength":4,"text":""}

## 2026-10-01 00:25:37.448Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Correo electrónico","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 00:25:38.012Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Correo electrónico","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 00:25:38.013Z focus
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"message","placeholder":"¿En qué podemos ayudarte hoy?","label":"Mensaje","value":"","valueLength":0,"text":""}

## 2026-10-01 00:25:38.092Z click
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"message","placeholder":"¿En qué podemos ayudarte hoy?","label":"Mensaje","value":"","valueLength":0,"text":""}

## 2026-10-01 00:25:47.661Z change
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"message","placeholder":"¿En qué podemos ayudarte hoy?","label":"Mensaje","value":"Este es un correo de prueba","valueLength":27,"text":"Este es un correo de prueba"}

## 2026-10-01 00:25:47.661Z blur
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"message","placeholder":"¿En qué podemos ayudarte hoy?","label":"Mensaje","value":"Este es un correo de prueba","valueLength":27,"text":"Este es un correo de prueba"}

## 2026-10-01 00:25:47.757Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Enviar mensaje"}

## 2026-10-01 00:25:47.758Z submit
- action: http://localhost:3001/contacto
- fields: [{"label":"sitio_web","type":"text","value":"","length":0,"redacted":false},{"label":"Nombre completo","type":"text","value":"Tobias Gonzalez","length":15,"redacted":false},{"label":"Empresa (Opcional)","type":"text","value":"Agencia de software","length":19,"redacted":false},{"label":"Correo electrónico","type":"email","value":"tgonzalezeterovich@gmail.com","length":28,"redacted":false},{"label":"Mensaje","type":"textarea","value":"Este es un correo de prueba","length":27,"redacted":false},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:27:39.316Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-10-01 00:27:39.317Z navigate
- url: http://localhost:3001/catalogo
- via: pushState

## 2026-10-01 00:27:42.069Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Agregar"}

## 2026-10-01 00:27:43.485Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Agregar"}

## 2026-10-01 00:27:45.804Z click
- element: {"tag":"a","role":null,"ariaLabel":"Solicitud en curso: 2 ítems","name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"2"}

## 2026-10-01 00:27:45.805Z navigate
- url: http://localhost:3001/cliente/dashboard
- via: pushState

## 2026-10-01 00:27:47.932Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:r4v:-trigger-carrito","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Mi solicitud2"}

## 2026-10-01 00:27:55.957Z focus
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"notas-solicitud","placeholder":"Plazo de entrega, forma de retiro, alguna aclaración sobre los artículos...","label":"Comentarios para la empresa (opcional)","value":"","valueLength":0,"text":""}

## 2026-10-01 00:27:56.045Z click
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"notas-solicitud","placeholder":"Plazo de entrega, forma de retiro, alguna aclaración sobre los artículos...","label":"Comentarios para la empresa (opcional)","value":"","valueLength":0,"text":""}

## 2026-10-01 00:28:10.861Z change
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"notas-solicitud","placeholder":"Plazo de entrega, forma de retiro, alguna aclaración sobre los artículos...","label":"Comentarios para la empresa (opcional)","value":"Solicitud de prueba","valueLength":19,"text":"Solicitud de prueba"}

## 2026-10-01 00:28:10.862Z blur
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"notas-solicitud","placeholder":"Plazo de entrega, forma de retiro, alguna aclaración sobre los artículos...","label":"Comentarios para la empresa (opcional)","value":"Solicitud de prueba","valueLength":19,"text":"Solicitud de prueba"}

## 2026-10-01 00:28:10.925Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Enviar solicitud de cotización"}

## 2026-10-01 00:28:11.268Z navigate
- url: http://localhost:3001/cliente/pedidos
- via: pushState

## 2026-10-01 00:30:49.068Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Ver detalles"}

## 2026-10-01 00:30:49.069Z navigate
- url: http://localhost:3001/cliente/pedidos/f4c5a377-a506-4031-b641-f3583a66994b
- via: pushState

## 2026-10-01 00:30:54.460Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"2"}

## 2026-10-01 00:30:58.869Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Volver a mis pedidos"}

## 2026-10-01 00:30:58.869Z navigate
- url: http://localhost:3001/cliente/pedidos
- via: pushState

## 2026-10-01 00:31:02.436Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:31:02.437Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:31:02.439Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:31:02.454Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:31:03.261Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:31:03.332Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:31:06.949Z click
- element: {"tag":"form","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"EmailContraseña¿Olvidaste tu contraseña?Iniciar sesión¿No tienes cuenta? Regístrate aquí"}

## 2026-10-01 00:31:07.093Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:31:07.173Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:31:09.922Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:31:10.111Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 00:31:10.111Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:31:10.112Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:31:10.112Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:31:10.797Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 00:31:10.861Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 00:31:10.861Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"renzoalberini70@gmail.com","length":25,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:31:11.883Z navigate
- url: http://localhost:3001/admin/dashboard
- via: pushState

## 2026-10-01 00:31:19.325Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Solicitudes"}

## 2026-10-01 00:31:19.325Z navigate
- url: http://localhost:3001/admin/pedidos
- via: pushState

## 2026-10-01 00:31:21.085Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Confirmar"}

## 2026-10-01 00:31:23.133Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"button","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Confirmar solicitud"}

## 2026-10-01 00:31:24.677Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Confirmar"}

## 2026-10-01 00:31:25.525Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"button","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Confirmar solicitud"}

## 2026-10-01 00:32:00.221Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:32:00.221Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:32:00.224Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:32:00.228Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:32:00.949Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Email"}

## 2026-10-01 00:32:01.125Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:32:01.189Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:32:01.814Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 00:32:01.815Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:32:01.816Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 00:32:01.816Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 00:32:03.342Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 00:32:03.397Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 00:32:03.397Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"tgonzalezeterovich@gmail.com","length":28,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=7]","length":7,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:32:04.238Z navigate
- url: http://localhost:3001/cliente/dashboard
- via: pushState

## 2026-10-01 00:32:10.365Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"N° 1001Confirmada$ 889.621,7230/09/2026 · 2 artículos"}

## 2026-10-01 00:32:11.766Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"CatálogoMis pedidosMi cuentaTobiasJulia"}

## 2026-10-01 00:32:11.973Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Mis pedidos"}

## 2026-10-01 00:32:11.973Z navigate
- url: http://localhost:3001/cliente/pedidos
- via: pushState

## 2026-10-01 00:32:14.677Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Ver detalles"}

## 2026-10-01 00:32:14.677Z navigate
- url: http://localhost:3001/cliente/pedidos/f4c5a377-a506-4031-b641-f3583a66994b
- via: pushState

## 2026-10-01 00:32:19.245Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"2Preparado"}

## 2026-10-01 00:32:19.573Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"2Preparado"}

## 2026-10-01 00:32:20.029Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"3En reparto"}

## 2026-10-01 00:32:20.357Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"3En reparto"}

## 2026-10-01 00:32:21.717Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"1Pendiente"}

## 2026-10-01 00:32:22.277Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"1Pendiente"}

## 2026-10-01 00:32:26.757Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Descargar factura"}

## 2026-10-01 00:32:29.253Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Descargar factura"}

## 2026-10-01 00:32:29.845Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Descargar factura"}

## 2026-10-01 00:32:29.981Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Descargar factura"}

## 2026-10-01 00:32:30.109Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Descargar factura"}

## 2026-10-01 00:32:30.253Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Descargar factura"}

## 2026-10-01 00:32:30.517Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Descargar factura"}

## 2026-10-01 00:32:30.781Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Descargar factura"}

## 2026-10-01 00:32:52.605Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"TobiasJulia"}

## 2026-10-01 00:32:52.901Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:32:52.901Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:32:52.902Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:32:52.912Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:32:53.925Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:32:53.973Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:32:55.373Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"¿No tienes cuenta? Regístrate aquí"}

## 2026-10-01 00:32:55.829Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Regístrate aquí"}

## 2026-10-01 00:32:55.829Z navigate
- url: http://localhost:3001/signup
- via: pushState

## 2026-10-01 00:32:57.549Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:32:57.621Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:05.373Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"pisculeche13@gmail.com","valueLength":22,"text":""}

## 2026-10-01 00:33:05.373Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"pisculeche13@gmail.com","valueLength":22,"text":""}

## 2026-10-01 00:33:05.437Z click
- element: {"tag":"form","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"EmailContraseñaRepetí la contraseñaAl crear tu cuenta aceptás nuestra Política de privacidad.Crear cuenta¿Ya tienes cuenta? Inicia sesión aquí"}

## 2026-10-01 00:33:05.645Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"Mínimo 8 caracteres","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:33:05.709Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"Mínimo 8 caracteres","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:33:08.549Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"Mínimo 8 caracteres","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:08.549Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"Mínimo 8 caracteres","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:08.550Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"passwordConfirm","placeholder":"••••••••","label":"Repetí la contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:33:08.621Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"passwordConfirm","placeholder":"••••••••","label":"Repetí la contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:33:10.952Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"passwordConfirm","placeholder":"••••••••","label":"Repetí la contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:10.952Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Crear cuenta"}

## 2026-10-01 00:33:10.952Z submit
- action: http://localhost:3001/signup
- fields: [{"label":"Email","type":"email","value":"pisculeche13@gmail.com","length":22,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"Repetí la contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:33:11.414Z network.error
- method: POST
- url: https://regayijojjmtsuheakhq.supabase.co/functions/v1/email-bienvenida
- requestBody: {"user_id":"9af97139-3650-4a3d-a1a5-3a4bd28ae6ee"}
- message: Failed to fetch
- durationMs: 76

## 2026-10-01 00:33:11.414Z console.error
- text: 
    TypeError: Failed to fetch
        at window.fetch (http://localhost:3001/@id/virtual:session-journal-client:328:28)
        at window.fetch (http://localhost:3001/:522:23)
        at http://localhost:3001/node_modules/.vite/deps/@supabase_supabase-js.js?v=9b87f190:20315:23
        at http://localhost:3001/node_modules/.vite/deps/@supabase_supabase-js.js?v=9b87f190:20354:12

## 2026-10-01 00:33:11.701Z navigate
- url: http://localhost:3001/login
- via: pushState

## 2026-10-01 00:33:11.963Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"passwordConfirm","placeholder":"••••••••","label":"Repetí la contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:14.813Z click
- element: {"tag":"form","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"EmailContraseña¿Olvidaste tu contraseña?Iniciar sesión¿No tienes cuenta? Regístrate aquí"}

## 2026-10-01 00:33:14.957Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:15.029Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:17.669Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:17.861Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"pisculeche13@gmail.com","valueLength":22,"text":""}

## 2026-10-01 00:33:17.862Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:33:17.863Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:17.863Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:18.550Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"pisculeche13@gmail.com","valueLength":22,"text":""}

## 2026-10-01 00:33:18.605Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 00:33:18.605Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"pisculeche13@gmail.com","length":22,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:33:19.174Z navigate
- url: http://localhost:3001/cliente/dashboard
- via: pushState

## 2026-10-01 00:33:21.501Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Agregar"}

## 2026-10-01 00:33:22.037Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Agregar"}

## 2026-10-01 00:33:24.757Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:rcf:-trigger-carrito","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Mi solicitud2"}

## 2026-10-01 00:33:27.325Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:33:27.325Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:33:27.327Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:33:27.333Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:33:28.269Z click
- element: {"tag":"form","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"EmailContraseña¿Olvidaste tu contraseña?Iniciar sesión¿No tienes cuenta? Regístrate aquí"}

## 2026-10-01 00:33:28.445Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:28.493Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:29.158Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 00:33:29.159Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:33:29.160Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:29.160Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:30.254Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 00:33:30.309Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 00:33:30.309Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"renzoalberini70@gmail.com","length":25,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:33:30.852Z navigate
- url: http://localhost:3001/admin/dashboard
- via: pushState

## 2026-10-01 00:33:33.445Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Solicitudes"}

## 2026-10-01 00:33:33.445Z navigate
- url: http://localhost:3001/admin/pedidos
- via: pushState

## 2026-10-01 00:33:35.717Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"PanelProductosCategoríasClientesSolicitudesUsuariosImportar listaRenzoAdministrador"}

## 2026-10-01 00:33:35.949Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:33:35.949Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:33:35.951Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:33:35.963Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:33:36.741Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:36.797Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:37.494Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"pisculeche13@gmail.com","valueLength":22,"text":""}

## 2026-10-01 00:33:37.495Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:33:37.495Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:37.495Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:37.917Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"pisculeche13@gmail.com","valueLength":22,"text":""}

## 2026-10-01 00:33:37.989Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 00:33:37.989Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"pisculeche13@gmail.com","length":22,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:33:38.523Z navigate
- url: http://localhost:3001/cliente/dashboard
- via: pushState

## 2026-10-01 00:33:39.973Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:rgd:-trigger-carrito","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Mi solicitud2"}

## 2026-10-01 00:33:41.910Z focus
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"notas-solicitud","placeholder":"Plazo de entrega, forma de retiro, alguna aclaración sobre los artículos...","label":"Comentarios para la empresa (opcional)","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:41.981Z click
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"notas-solicitud","placeholder":"Plazo de entrega, forma de retiro, alguna aclaración sobre los artículos...","label":"Comentarios para la empresa (opcional)","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:43.998Z change
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"notas-solicitud","placeholder":"Plazo de entrega, forma de retiro, alguna aclaración sobre los artículos...","label":"Comentarios para la empresa (opcional)","value":"prueba","valueLength":6,"text":"prueba"}

## 2026-10-01 00:33:43.998Z blur
- element: {"tag":"textarea","role":null,"ariaLabel":null,"name":null,"type":null,"id":"notas-solicitud","placeholder":"Plazo de entrega, forma de retiro, alguna aclaración sobre los artículos...","label":"Comentarios para la empresa (opcional)","value":"prueba","valueLength":6,"text":"prueba"}

## 2026-10-01 00:33:44.061Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Enviar solicitud de cotización"}

## 2026-10-01 00:33:44.377Z navigate
- url: http://localhost:3001/cliente/pedidos
- via: pushState

## 2026-10-01 00:33:45.565Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:33:45.565Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:33:45.566Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:33:45.581Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:33:46.469Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Email"}

## 2026-10-01 00:33:46.693Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:46.733Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:33:47.278Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 00:33:47.279Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:33:47.279Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:47.279Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:33:47.606Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 00:33:47.685Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 00:33:47.685Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"renzoalberini70@gmail.com","length":25,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:33:48.273Z navigate
- url: http://localhost:3001/admin/dashboard
- via: pushState

## 2026-10-01 00:33:49.661Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Productos"}

## 2026-10-01 00:33:49.661Z navigate
- url: http://localhost:3001/admin/productos
- via: pushState

## 2026-10-01 00:33:50.117Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Categorías"}

## 2026-10-01 00:33:50.117Z navigate
- url: http://localhost:3001/admin/categorias
- via: pushState

## 2026-10-01 00:33:50.501Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Clientes"}

## 2026-10-01 00:33:50.501Z navigate
- url: http://localhost:3001/admin/clientes
- via: pushState

## 2026-10-01 00:33:50.885Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Solicitudes"}

## 2026-10-01 00:33:50.885Z navigate
- url: http://localhost:3001/admin/pedidos
- via: pushState

## 2026-10-01 00:33:55.565Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Confirmar"}

## 2026-10-01 00:33:56.605Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"button","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Cancelar"}

## 2026-10-01 00:33:57.158Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tPanel de administración - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE..."}

## 2026-10-01 00:33:57.710Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tPanel de administración - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE..."}

## 2026-10-01 00:33:58.437Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Confirmar"}

## 2026-10-01 00:34:00.197Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"button","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Confirmar solicitud"}

## 2026-10-01 00:34:38.222Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tPanel de administración - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE..."}

## 2026-10-01 00:34:40.670Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tPanel de administración - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE..."}

## 2026-10-01 00:34:47.053Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"pisculeche13@gmail.com"}

## 2026-10-01 00:34:48.317Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"pisculeche13@gmail.com"}

## 2026-10-01 00:34:48.653Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"pisculeche13@gmail.com"}

## 2026-10-01 00:34:49.397Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"pisculeche13@gmail.com"}

## 2026-10-01 00:35:43.141Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Confirmada"}

## 2026-10-01 00:35:44.245Z click
- element: {"tag":"td","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Confirmada"}

## 2026-10-01 00:36:16.149Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:36:16.149Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:36:16.152Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:36:16.163Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:36:28.510Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:36:28.565Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:36:30.326Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:36:30.397Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:36:31.413Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Regístrate aquí"}

## 2026-10-01 00:36:31.413Z navigate
- url: http://localhost:3001/signup
- via: pushState

## 2026-10-01 00:36:32.261Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:36:32.317Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:36:33.359Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 00:36:33.813Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 00:36:33.814Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"Mínimo 8 caracteres","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:36:33.861Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"Mínimo 8 caracteres","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:36:34.365Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"Mínimo 8 caracteres","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:36:40.446Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"Mínimo 8 caracteres","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:36:40.446Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"Mínimo 8 caracteres","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:36:40.446Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"passwordConfirm","placeholder":"••••••••","label":"Repetí la contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:36:40.485Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"passwordConfirm","placeholder":"••••••••","label":"Repetí la contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:36:42.342Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"passwordConfirm","placeholder":"••••••••","label":"Repetí la contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:36:42.342Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Crear cuenta"}

## 2026-10-01 00:36:42.342Z submit
- action: http://localhost:3001/signup
- fields: [{"label":"Email","type":"email","value":"renzoalberini70@gmail.com","length":25,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"Repetí la contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:36:42.606Z network.error
- method: POST
- url: https://regayijojjmtsuheakhq.supabase.co/auth/v1/signup
- status: 422
- requestBody: {"email":"renzoalberini70@gmail.com","password":"[redacted:length=11]","data":{"nombre":"","apellido":"","empresa":"","telefono":""},"gotrue_meta_security":{},"code_challenge":"","code_challenge_method":""}
- response: {"code":"user_already_exists","message":"User already registered"}
- durationMs: 263

## 2026-10-01 00:36:42.606Z console.error
- text: Fetch error from https://regayijojjmtsuheakhq.supabase.co/auth/v1/signup: {"code":"user_already_exists","message":"User already registered"}

## 2026-10-01 00:36:44.671Z navigate
- url: http://localhost:3001/login
- via: popstate

## 2026-10-01 00:36:44.932Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"passwordConfirm","placeholder":"••••••••","label":"Repetí la contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:36:46.077Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"¿Olvidaste tu contraseña?"}

## 2026-10-01 00:36:46.077Z navigate
- url: http://localhost:3001/recuperar-contrasena
- via: pushState

## 2026-10-01 00:36:46.355Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:36:50.839Z navigate
- url: http://localhost:3001/login
- via: popstate

## 2026-10-01 00:37:08.927Z navigate
- url: http://localhost:3001/admin/pedidos
- via: popstate

## 2026-10-01 00:37:09.184Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:09.184Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:09.863Z navigate
- url: http://localhost:3001/admin/clientes
- via: popstate

## 2026-10-01 00:37:10.120Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:10.121Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:10.543Z navigate
- url: http://localhost:3001/admin/categorias
- via: popstate

## 2026-10-01 00:37:10.806Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:10.807Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:11.311Z navigate
- url: http://localhost:3001/admin/productos
- via: popstate

## 2026-10-01 00:37:11.575Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:11.576Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:11.927Z navigate
- url: http://localhost:3001/admin/dashboard
- via: popstate

## 2026-10-01 00:37:12.194Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:12.195Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:12.303Z navigate
- url: http://localhost:3001/login
- via: popstate

## 2026-10-01 00:37:12.775Z navigate
- url: http://localhost:3001/cliente/pedidos
- via: popstate

## 2026-10-01 00:37:13.030Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:13.031Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:37:45.718Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:37:45.789Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:37:49.525Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:37:49.708Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 00:37:49.709Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:37:49.709Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:37:49.710Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 00:37:50.534Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 00:37:50.581Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 00:37:50.582Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"renzoalberini70@gmail.com","length":25,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:37:51.705Z navigate
- url: http://localhost:3001/admin/dashboard
- via: pushState

## 2026-10-01 00:37:54.277Z click
- element: {"tag":"div","role":"tabpanel","ariaLabel":null,"name":null,"type":null,"id":"radix-:roa:-content-resumen","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"3.152Productos publicados181Sin precio de lista0Solicitudes pendientes2Solicitudes del mes5Clientes registrados0EmpleadosÚltimas solicitudesVer todasN° 1002 · pisculeche13@gmail.com30/09/2026$ 889.621,72ConfirmadaN° 1001 · tgonzalezeterovich@gmail.com30/09/2026 · Julia$ 889.621,72ConfirmadaN° 1000 · tgonzalezeterovich@gmail.com16/09/2026 · Julia$ 230.321,59ConfirmadaÚltimos clientes registradosVer todospisculeche13@gmail.com30/09/20261 solicitudtotogonzalez@gmail.com16/09/20260 solicitudeshf244348@gmail.com16/09/20260 solicitudesmfarreinsumos@hotmail.com16/09/20260 solicitudestgonzalezeterovich@gmail.comTobias Gonzalez · Julia · 15/09/20262 solicitudes183 productos necesitan revisiónSon artículos importados sin precio o con la unidad de venta a confirmar. Los que no tienen precio están ocultos del catálogo hasta que los completes.Revisar"}

## 2026-10-01 00:38:07.901Z click
- element: {"tag":"div","role":"tabpanel","ariaLabel":null,"name":null,"type":null,"id":"radix-:roa:-content-resumen","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"3.152Productos publicados181Sin precio de lista0Solicitudes pendientes2Solicitudes del mes5Clientes registrados0EmpleadosÚltimas solicitudesVer todasN° 1002 · pisculeche13@gmail.com30/09/2026$ 889.621,72ConfirmadaN° 1001 · tgonzalezeterovich@gmail.com30/09/2026 · Julia$ 889.621,72ConfirmadaN° 1000 · tgonzalezeterovich@gmail.com16/09/2026 · Julia$ 230.321,59ConfirmadaÚltimos clientes registradosVer todospisculeche13@gmail.com30/09/20261 solicitudtotogonzalez@gmail.com16/09/20260 solicitudeshf244348@gmail.com16/09/20260 solicitudesmfarreinsumos@hotmail.com16/09/20260 solicitudestgonzalezeterovich@gmail.comTobias Gonzalez · Julia · 15/09/20262 solicitudes183 productos necesitan revisiónSon artículos importados sin precio o con la unidad de venta a confirmar. Los que no tienen precio están ocultos del catálogo hasta que los completes.Revisar"}

## 2026-10-01 00:38:08.189Z click
- element: {"tag":"div","role":"tabpanel","ariaLabel":null,"name":null,"type":null,"id":"radix-:roa:-content-resumen","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"3.152Productos publicados181Sin precio de lista0Solicitudes pendientes2Solicitudes del mes5Clientes registrados0EmpleadosÚltimas solicitudesVer todasN° 1002 · pisculeche13@gmail.com30/09/2026$ 889.621,72ConfirmadaN° 1001 · tgonzalezeterovich@gmail.com30/09/2026 · Julia$ 889.621,72ConfirmadaN° 1000 · tgonzalezeterovich@gmail.com16/09/2026 · Julia$ 230.321,59ConfirmadaÚltimos clientes registradosVer todospisculeche13@gmail.com30/09/20261 solicitudtotogonzalez@gmail.com16/09/20260 solicitudeshf244348@gmail.com16/09/20260 solicitudesmfarreinsumos@hotmail.com16/09/20260 solicitudestgonzalezeterovich@gmail.comTobias Gonzalez · Julia · 15/09/20262 solicitudes183 productos necesitan revisiónSon artículos importados sin precio o con la unidad de venta a confirmar. Los que no tienen precio están ocultos del catálogo hasta que los completes.Revisar"}

## 2026-10-01 00:38:10.118Z navigate
- url: http://localhost:3001/admin/productos
- via: replaceState

## 2026-10-01 00:38:10.189Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:roa:-trigger-productos","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Productos"}

## 2026-10-01 00:38:11.046Z navigate
- url: http://localhost:3001/admin/categorias
- via: replaceState

## 2026-10-01 00:38:11.093Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:rov:-trigger-categorias","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Categorías"}

## 2026-10-01 00:38:11.750Z navigate
- url: http://localhost:3001/admin/clientes
- via: replaceState

## 2026-10-01 00:38:11.821Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:rpq:-trigger-clientes","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Clientes"}

## 2026-10-01 00:38:12.526Z navigate
- url: http://localhost:3001/admin/pedidos
- via: replaceState

## 2026-10-01 00:38:12.581Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:rq9:-trigger-pedidos","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Solicitudes"}

## 2026-10-01 00:38:13.262Z navigate
- url: http://localhost:3001/admin/usuarios
- via: replaceState

## 2026-10-01 00:38:13.349Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:rrv:-trigger-usuarios","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Usuarios"}

## 2026-10-01 00:38:13.718Z navigate
- url: http://localhost:3001/admin/importacion
- via: replaceState

## 2026-10-01 00:38:13.789Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:rui:-trigger-importacion","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar"}

## 2026-10-01 00:38:18.445Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"PanelProductosCategoríasClientesSolicitudesUsuariosImportar lista"}

## 2026-10-01 00:38:18.773Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:38:18.773Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:38:27.669Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contactar ventas"}

## 2026-10-01 00:38:27.670Z navigate
- url: http://localhost:3001/contacto
- via: pushState

## 2026-10-01 00:38:29.575Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"name","placeholder":"Ej. Carlos Rodríguez","label":"Nombre completo","value":"","valueLength":0,"text":""}

## 2026-10-01 00:38:29.645Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"name","placeholder":"Ej. Carlos Rodríguez","label":"Nombre completo","value":"","valueLength":0,"text":""}

## 2026-10-01 00:38:32.693Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"name","placeholder":"Ej. Carlos Rodríguez","label":"Nombre completo","value":"","valueLength":0,"text":""}

## 2026-10-01 00:38:38.957Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Panel"}

## 2026-10-01 00:38:38.957Z navigate
- url: http://localhost:3001/admin/dashboard
- via: pushState

## 2026-10-01 00:38:49.389Z click
- element: {"tag":"button","role":null,"ariaLabel":"Actualizar","name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:39:01.253Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Productos"}

## 2026-10-01 00:39:01.254Z navigate
- url: http://localhost:3001/admin/productos
- via: pushState

## 2026-10-01 00:39:04.949Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:39:04.950Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:39:04.953Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:39:04.960Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 00:39:05.886Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:39:05.933Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:39:09.540Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 00:39:09.664Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 00:39:09.665Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 00:39:09.665Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 00:39:09.665Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 00:39:10.350Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 00:39:10.405Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 00:39:10.406Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"tgonzalezeterovich@gmail.com","length":28,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=7]","length":7,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 00:39:10.982Z navigate
- url: http://localhost:3001/cliente/dashboard
- via: pushState

## 2026-10-01 00:41:55.185Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 00:41:55.238Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 00:42:24.590Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"tirafondo","valueLength":9,"text":""}

## 2026-10-01 00:42:24.590Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"tirafondo","valueLength":9,"text":""}

## 2026-10-01 00:42:24.591Z focus
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"1","valueLength":1,"text":""}

## 2026-10-01 00:42:24.661Z change
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"2","valueLength":1,"text":""}

## 2026-10-01 00:42:24.662Z click
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"2","valueLength":1,"text":""}

## 2026-10-01 00:42:24.901Z change
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"3","valueLength":1,"text":""}

## 2026-10-01 00:42:24.902Z click
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"3","valueLength":1,"text":""}

## 2026-10-01 00:42:25.566Z click
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"3","valueLength":1,"text":""}

## 2026-10-01 00:42:25.966Z click
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"3","valueLength":1,"text":""}

## 2026-10-01 00:42:26.286Z change
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"2","valueLength":1,"text":""}

## 2026-10-01 00:42:26.286Z click
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"2","valueLength":1,"text":""}

## 2026-10-01 00:42:26.461Z change
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"1","valueLength":1,"text":""}

## 2026-10-01 00:42:26.462Z click
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"1","valueLength":1,"text":""}

## 2026-10-01 00:42:40.607Z blur
- element: {"tag":"input","role":null,"ariaLabel":"Cantidad en millares","name":null,"type":"number","id":null,"placeholder":null,"label":"Cantidad en millares","value":"1","valueLength":1,"text":""}

## 2026-10-01 00:42:40.670Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"CatálogoMis pedidosMi cuenta"}

## 2026-10-01 00:42:40.998Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:42:40.998Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:44:05.773Z load
- url: http://localhost:3001/
- title: BAUEN · Tornillería, herrajes y ferretería para tu obra

## 2026-10-01 00:44:05.985Z console.warn
- text: Please ensure that the container has a non-static position, like 'relative', 'fixed', or 'absolute' to ensure scroll offset is calculated correctly.

## 2026-10-01 00:44:06.543Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-10-01 00:44:06.544Z navigate
- url: http://localhost:3001/catalogo
- via: pushState

## 2026-10-01 00:44:11.590Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"2"}

## 2026-10-01 00:44:14.350Z click
- element: {"tag":"main","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo de ProductosTornillería, herrajes, ferretería y accesorios. Buscá por nombre o por el código de 6 dígitos de la lista. Todos los precios son de lista y no incluyen IVA.Más relevantesFiltros3.152 productos· Precios sin IVA104021GrisAmortiguador de Aplicar para Mueble con Base$ 1.085,12por unidad · sin IVAUNIAgregar135011NegroAnclaje para Poste 4x4 090x095x070mm Amurarx12 por bulto$ 17.051,08por unidad · sin IVAUNIAgregar136651NegroAnclaje para Poste 5x5 115x120x100mm Amurarx12 por bulto$ 21.852,25por unidad · sin IVAUNIAgregar101490PulidoAngulo de Hierro P/Hamburguezx100 por bulto$ 946,00por unidad · sin IVAUNIAgregar101593CincadoAparato P/Accionar Banderola de HierroFA0120x1 por bulto$ 29.001,47por juego · sin IVAJGOAgregar101594CincadoAparato Simplon Completo de HierroFA0121x1 por bulto$ 42.897,64por juego · sin IVAJGOAgregar102082ARANDELAS DE HIERRO CHAPISTA x 1/2 12,7$ 8.324,81por kilogramo · sin IVAKGAgregar102078ARANDELAS DE HIERRO CHAPISTA x 1/4 6,4$ 8.370,32por kilogramo · sin IVAKGAgregar102077ARANDELAS DE HIERRO CHAPISTA x 3/16 4,8$ 8.656,35por kilogramo · sin IVAKGAgregar102080ARANDELAS DE HIERRO CHAPISTA x 3/8 9,5$ 8.324,81por kilogramo · sin IVAKGAgregar102079ARANDELAS DE HIERRO CHAPISTA x 5/16 7,9$ 8.324,81por kilogramo · sin IVAKGAgregar102081ARANDELAS DE HIERRO CHAPISTA x 7/16 11,1$ 8.324,81por kilogramo · sin IVAKGAgregar102088ARANDELAS DE HIERRO GROWER x 1/2 12,7$ 44.690,40por MIL unidades · sin IVAMILAgregar102084ARANDELAS DE HIERRO GROWER x 1/4 6,4$ 9.061,20por MIL unidades · sin IVAMILAgregar102083ARANDELAS DE HIERRO GROWER x 3/16 4,8$ 4.708,80por MIL unidades · sin IVAMILAgregar102086ARANDELAS DE HIERRO GROWER x 3/8 9,5$ 21.373,20por MIL unidades · sin IVAMILAgregar102085ARANDELAS DE HIERRO GROWER x 5/16 7,9$ 14.526,00por MIL unidades · sin IVAMILAgregar131591ARANDELAS DE HIERRO GROWER x 5/8 15,9$ 83.721,60por MIL unidades · sin IVAMILAgregar102087ARANDELAS DE HIERRO GROWER x 7/16 11,1$ 31.460,40por MIL unidades · sin IVAMILAgregar10210..."}

## 2026-10-01 00:44:14.621Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"3"}

## 2026-10-01 00:44:17.799Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"4"}

## 2026-10-01 00:44:20.734Z click
- element: {"tag":"button","role":null,"ariaLabel":"Página siguiente","name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:44:23.574Z click
- element: {"tag":"button","role":null,"ariaLabel":"Página siguiente","name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:44:30.214Z click
- element: {"tag":"button","role":null,"ariaLabel":"Página siguiente","name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:44:33.806Z click
- element: {"tag":"main","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo de ProductosTornillería, herrajes, ferretería y accesorios. Buscá por nombre o por el código de 6 dígitos de la lista. Todos los precios son de lista y no incluyen IVA.Más relevantesFiltros3.152 productos· Precios sin IVA104335PulidoBisagra Carrocera Sin Agujero Art.16165x065x3x24 por bulto$ 4.882,62por unidad · sin IVAUNIAgregar104336PulidoBisagra Carrocera Sin Agujero Art.17465x100x3x24 por bulto$ 5.689,48por unidad · sin IVAUNIAgregar101799ZincadoBisagra Central 340 C/Maderax1 por bulto$ 13.792,29por unidad · sin IVAUNIAgregar136566Bisagra Central 340 C/Metalicax1 por bulto$ 12.387,62por unidad · sin IVAUNIAgregar103267Bisagra con Bulon para Poste 32x3x150mmx6 por bulto$ 4.591,37por unidad · sin IVAUNIAgregar103268Bisagra con Bulon para Poste 32x3x200mmx6 por bulto$ 4.692,46por unidad · sin IVAUNIAgregar103269Bisagra con Bulon para Poste 32x3x250mmx6 por bulto$ 4.754,76por unidad · sin IVAUNIAgregar103270Bisagra con Bulon para Poste 38x5x200mm Ref.x6 por bulto$ 7.908,89por unidad · sin IVAUNIAgregar103271Bisagra con Bulon para Poste 38x5x250mm Ref.x6 por bulto$ 8.593,24por unidad · sin IVAUNIAgregar103272Bisagra con Bulon para Poste 38x5x350mm Ref.x6 por bulto$ 11.045,98por unidad · sin IVAUNIAgregar132294CincadoBisagra D/Accion de Piso de Hierro5100-10x1 por bulto$ 64.957,63por unidad · sin IVAUNIAgregar124624InoxidableBisagra de Acero T/184263mmx25 por bulto$ 8.547,02por unidad · sin IVAUNIAgregar121869InoxidableBisagra de Acero T/184251mmx44 por bulto$ 6.161,96por unidad · sin IVAUNIAgregar124628InoxidableBisagra de Acero T/5005 NACIONAL76mmx24 por bulto$ 7.728,40por unidad · sin IVAUNIAgregar124627InoxidableBisagra de Acero T/5005 NACIONAL63mmx24 por bulto$ 4.514,78por unidad · sin IVAUNIAgregar124626InoxidableBisagra de Acero T/5005 NACIONAL51mmx24 por bulto$ 3.713,98por unidad · sin IVAUNIAgregar124625InoxidableBisagra de Acero T/5005 NACIONAL38mmx24 por bulto$ 2.524,96por unidad · sin IVAUNIAgregar103752NegroBisagra de Hierro Doble Accion Imp.5\"/1..."}

## 2026-10-01 00:44:34.038Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"1"}

## 2026-10-01 00:44:42.446Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContactoPanelSalirCatálogo de ProductosTornillería, herrajes, ferretería y accesorios. Buscá por nombre o por el código de 6 dígitos de la lista. Todos los precios son de lista y no incluyen IVA.Más relevantesFiltros3.152 productos· Precios sin IVA101788HIERROA3 060 (B) TODO DE HIERROx1 por bulto$ 435.254,95por juego · sin IVAJGOAgregar101789HIERROA3 075 (B) TODO DE HIERROx1 por bulto$ 454.366,77por juego · sin IVAJGOAgregar128191HIERROA3 090 (B) TODO DE HIERROx1 por bulto$ 466.423,54por juego · sin IVAJGOAgregar101791HIERROA4 075 (D) TODO DE HIERROx1 por bulto$ 563.537,20por juego · sin IVAJGOAgregar128228HIERROA4 075 (E) TODO DE HIERROx1 por bulto$ 579.815,72por juego · sin IVAJGOAgregar129301HIERROA4 090 (D) TODO DE HIERROx1 por bulto$ 572.571,83por juego · sin IVAJGOAgregar103453Adhesivo de Contacto C-23 Alta Resistencia1/4 Lt.x24 por bulto$ 5.242,11por unidad · sin IVAUNIAgregar103448Adhesivo de Contacto C-23 Alta Resistencia18 Lts.x1 por bulto$ 225.070,50por unidad · sin IVAUNIAgregar103450Adhesivo de Contacto C-23 Alta Resistencia04 Lts.x4 por bulto$ 55.430,92por unidad · sin IVAUNIAgregar103452Adhesivo de Contacto C-23 Alta Resistencia1/2 Lt.x24 por bulto$ 8.430,43por unidad · sin IVAUNIAgregar103449Adhesivo de Contacto C-23 Alta Resistencia10 Lts.x1 por bulto$ 132.127,27por unidad · sin IVAUNIAgregar103451Adhesivo de Contacto C-23 Alta Resistencia01 Lts.x12 por bulto$ 15.390,99por unidad · sin IVAUNIAgregar103551ADHESIVO INSTANTANEO - CIANOACRILATO Protegerx 20ccx10 por bulto$ 5.084,75por unidad · sin IVAUNIAgregar123564NaturalAgregado Puerta Int. MR NEO P/PL 18mm (1 Hoja)x1 por bulto$ 55.108,77por unidad · sin IVAUNIAgregar121724x 100mts.Alambre de Acero Forrado Nº4$ 89.743,66por unidad · sin IVAUNIAgregar129885x 25mts.Alambre de Acero Forrado Nº4$ 26.923,79por unidad · sin IVAUNIAgregar102362PlatilAldaba de Bronce Ministerio MiniArt.6060x25 por bulto$ 14.837,42por unidad · sin IVAUNIAgregar101601PulidoAldaba de Bronce Ministeri..."}

## 2026-10-01 00:45:12.923Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 00:45:12.974Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 00:45:13.734Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"3.152 productos· Precios sin IVA"}

## 2026-10-01 00:45:23.694Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Filtros"}

## 2026-10-01 00:45:25.815Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tCatálogo de productos - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE6;..."}

## 2026-10-01 00:45:31.048Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tCatálogo de productos - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE6;..."}

## 2026-10-01 00:45:32.033Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Filtros"}

## 2026-10-01 00:45:34.152Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tCatálogo de productos - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE6;..."}

## 2026-10-01 00:45:35.295Z click
- element: {"tag":"div","role":"option","ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Precio: menor a mayor"}

## 2026-10-01 00:45:51.664Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tCatálogo de productos - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE6;..."}

## 2026-10-01 00:45:52.256Z click
- element: {"tag":"div","role":"option","ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Más relevantes"}

## 2026-10-01 00:47:40.639Z click
- element: {"tag":"nav","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContacto"}

## 2026-10-01 00:47:40.958Z click
- element: {"tag":"nav","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContacto"}

## 2026-10-01 00:47:41.270Z click
- element: {"tag":"nav","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContacto"}

## 2026-10-01 00:47:41.526Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-10-01 00:47:41.526Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:47:52.166Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Con más de 30 años de experiencia en importación y distribución, ofrecemos soluciones confiables y productos de calidad para tu negocio."}

## 2026-10-01 00:48:24.526Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Fundada hace más de una década, BAUEN nació de la necesidad de establecer una cadena de suministro transparente y eficiente. Comenzamos como una pequeña operación de logística y hoy somos un distribuidor clave a nivel nacional."}

## 2026-10-01 00:48:43.423Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Nuestra historia y trayectoriaFundada hace más de una década, BAUEN nació de la necesidad de establecer una cadena de suministro transparente y eficiente. Comenzamos como una pequeña operación de logística y hoy somos un distribuidor clave a nivel nacional.Más de 30 años en el mercadoCompromiso con la excelenciaProductos de excelente calidad en nuestro catálogo oficial.Calidad garantizadaTodos nuestros productos son de alta calidad y están sometidos a estrictos controles de calidad.Excelencia en servicioNos comprometemos a ofrecer un servicio excepcional en cada interacción con nuestros clientes."}

## 2026-10-01 00:50:32.423Z click
- element: {"tag":"span","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Más de 30 años en el mercado"}

## 2026-10-01 00:50:32.702Z click
- element: {"tag":"span","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Más de 30 años en el mercado"}

## 2026-10-01 00:50:33.438Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Fundada hace más de 30 años, BAUEN nació de la necesidad de establecer una cadena de suministro transparente y eficiente. Comenzamos como un pequeño negocio familiar y, gracias a nuestro compromiso con la calidad y la satisfacción del cliente, hemos crecido hasta convertirnos en un referente en el sector de importaciones y distribución."}

## 2026-10-01 00:50:33.758Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Fundada hace más de 30 años, BAUEN nació de la necesidad de establecer una cadena de suministro transparente y eficiente. Comenzamos como un pequeño negocio familiar y, gracias a nuestro compromiso con la calidad y la satisfacción del cliente, hemos crecido hasta convertirnos en un referente en el sector de importaciones y distribución."}

## 2026-10-01 00:50:49.583Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados."}

## 2026-10-01 00:50:49.830Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados."}

## 2026-10-01 00:50:50.374Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados."}

## 2026-10-01 00:50:50.646Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados."}

## 2026-10-01 00:50:56.598Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-10-01 00:50:56.599Z navigate
- url: http://localhost:3001/catalogo
- via: pushState

## 2026-10-01 00:50:59.510Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-10-01 00:50:59.510Z navigate
- url: http://localhost:3001/sobre-nosotros
- via: pushState

## 2026-10-01 00:51:06.543Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Comenzamos a crecer lentamente, hasta convertirnos hoy en una empresa con una identidad propia, sin renunciar a los valores éticos que nos propusimos respetar desde el inicio."}

## 2026-10-01 00:51:06.727Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Comenzamos a crecer lentamente, hasta convertirnos hoy en una empresa con una identidad propia, sin renunciar a los valores éticos que nos propusimos respetar desde el inicio."}

## 2026-10-01 00:51:08.982Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Comenzamos a crecer lentamente, hasta convertirnos hoy en una empresa con una identidad propia, sin renunciar a los valores éticos que nos propusimos respetar desde el inicio."}

## 2026-10-01 00:51:11.854Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Comenzamos a crecer lentamente, hasta convertirnos hoy en una empresa con una identidad propia, sin renunciar a los valores éticos que nos propusimos respetar desde el inicio."}

## 2026-10-01 00:51:13.590Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-10-01 00:51:13.590Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:51:30.446Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContactoPanelSalir"}

## 2026-10-01 00:51:31.222Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"InicioCatálogoSobre nosotrosContactoPanelSalir"}

## 2026-10-01 00:51:31.518Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-10-01 00:51:31.518Z navigate
- url: http://localhost:3001/sobre-nosotros
- via: pushState

## 2026-10-01 00:51:34.710Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contacto"}

## 2026-10-01 00:51:34.710Z navigate
- url: http://localhost:3001/contacto
- via: pushState

## 2026-10-01 00:51:44.086Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:51:44.430Z click
- element: {"tag":"svg","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 00:57:44.359Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Inicio"}

## 2026-10-01 00:57:44.359Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:57:49.583Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-10-01 00:57:49.583Z navigate
- url: http://localhost:3001/catalogo
- via: pushState

## 2026-10-01 00:58:02.486Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Sobre nosotros"}

## 2026-10-01 00:58:02.487Z navigate
- url: http://localhost:3001/sobre-nosotros
- via: pushState

## 2026-10-01 00:58:09.983Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Contacto"}

## 2026-10-01 00:58:09.983Z navigate
- url: http://localhost:3001/contacto
- via: pushState

## 2026-10-01 00:58:53.150Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"www.comercialdelplatasrl.com"}

## 2026-10-01 00:59:48.127Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Salir"}

## 2026-10-01 00:59:48.552Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 00:59:56.879Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Con más de 30 años de experiencia en importación y distribución, ofrecemos soluciones confiables y productos de calidad para tu negocio."}

## 2026-10-01 00:59:57.135Z click
- element: {"tag":"p","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Con más de 30 años de experiencia en importación y distribución, ofrecemos soluciones confiables y productos de calidad para tu negocio."}

## 2026-10-01 00:59:59.951Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importación directa desde ChinaAcceso a productos de calidad con precios competitivos directamente desde fabricantes chinos."}

## 2026-10-01 01:00:00.199Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importación directa desde ChinaAcceso a productos de calidad con precios competitivos directamente desde fabricantes chinos."}

## 2026-10-01 01:00:54.871Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo"}

## 2026-10-01 01:00:54.871Z navigate
- url: http://localhost:3001/catalogo
- via: pushState

## 2026-10-01 01:00:58.032Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 01:00:58.071Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 01:01:13.359Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Catálogo de ProductosTornillería, herrajes, ferretería y accesorios. Buscá por nombre o por el código de 6 dígitos de la lista. Todos los precios son de lista y no incluyen IVA.Más relevantesFiltros36 productos para \"caño\"· Precios sin IVA135062BlancoCaño Al. Extensible P/Baño 2,0mt. LujoHASTA 2,0MT.x12 por bulto$ 15.136,69por unidad · sin IVAUNIAgregar131316BlancoCaño Al. Extensible P/Baño 2,5mt. LujoHASTA 2,4MT.x12 por bulto$ 17.446,89por unidad · sin IVAUNIAgregar135061BlancoCaño Al. Extensible P/Baño ComunHASTA 2,0MT.x12 por bulto$ 11.640,54por unidad · sin IVAUNIAgregar135060NaturalCaño Al. Extensible P/Baño ComunHASTA 2,0MT.x12 por bulto$ 8.656,92por unidad · sin IVAUNIAgregar115325Cano de Acero Extensible P/Bano PREMIUM 140-260cmInoxidablex30 por bulto$ 14.419,33por unidad · sin IVAUNIAgregar115267Cano de Acero Extensible P/Bano PREMIUM 140-260cmPVC Blancox30 por bulto$ 15.542,91por unidad · sin IVAUNIAgregar115327Cano de Acero Extensible P/Bano STANDARD 110-200cmInoxidablex60 por bulto$ 7.865,09por unidad · sin IVAUNIAgregar115326Cano de Acero Extensible P/Bano STANDARD 110-200cmPVC Blancox60 por bulto$ 8.175,55por unidad · sin IVAUNIAgregar135102AmarilloCaño de Hierro Oval P/Placard x3,00mt.x10 por bulto$ 8.289,08por unidad · sin IVAUNIAgregar135101AzulCaño de Hierro Oval P/Placard x3,00mt.x10 por bulto$ 8.289,08por unidad · sin IVAUNIAgregar126715CromadoCaño de Hierro Oval P/Placard x3,00mt.x10 por bulto$ 8.156,52por unidad · sin IVAUNIAgregar135130Cincado Dor.Caño de Hierro para Cortina Liviano5/8x80 por bulto$ 1.670,16por metro · sin IVAMTSAgregar135104Cincado Dor.Caño de Hierro para Cortina Liviano1/2x120 por bulto$ 1.541,78por metro · sin IVAMTSAgregar123797NegroRegaton Ranurados 1/2 Caña1\"-25mmx50 por bulto$ 108,95por unidad · sin IVAUNIAgregar101977NegroRegaton Ranurados 1/2 Caña7/8\"-22mmx50 por bulto$ 108,13por unidad · sin IVAUNIAgregar101976NegroRegaton Ranurados 1/2 Caña3/4\"-19mmx50 por bulto$ 109,80por unidad · sin IVAUNIAgregar135087DoradoTermi..."}

## 2026-10-01 01:01:20.527Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 01:01:23.183Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 01:01:32.214Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 01:01:33.329Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 01:01:40.528Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"tornil","valueLength":6,"text":""}

## 2026-10-01 01:01:40.528Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"tornil","valueLength":6,"text":""}

## 2026-10-01 01:01:40.583Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Agregar"}

## 2026-10-01 01:01:44.744Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"tornil","valueLength":6,"text":""}

## 2026-10-01 01:01:45.119Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"tornil","valueLength":6,"text":""}

## 2026-10-01 01:01:47.655Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","label":"Buscar por nombre o código (ej. 128490, tornillo trompeta)","value":"","valueLength":0,"text":""}

## 2026-10-01 01:01:47.727Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 01:01:47.728Z navigate
- url: http://localhost:3001/login
- via: pushState

## 2026-10-01 01:01:48.591Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:01:48.655Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:01:52.595Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:01:52.855Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 01:01:52.856Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 01:01:52.857Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 01:01:52.857Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 01:01:53.472Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 01:01:53.527Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 01:01:53.528Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"tgonzalezeterovich@gmail.com","length":28,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=7]","length":7,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 01:01:54.350Z navigate
- url: http://localhost:3001/cliente/dashboard
- via: pushState

## 2026-10-01 01:03:56.855Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 01:03:56.855Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 01:03:56.859Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 01:03:56.867Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 01:03:57.599Z click
- element: {"tag":"form","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"EmailContraseña¿Olvidaste tu contraseña?Iniciar sesión¿No tienes cuenta? Regístrate aquí"}

## 2026-10-01 01:03:57.759Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:03:57.823Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:04:00.393Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:04:00.582Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 01:04:00.583Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 01:04:00.583Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 01:04:00.583Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 01:04:01.152Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 01:04:01.207Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 01:04:01.207Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"tgonzalezeterovich@gmail.com","length":28,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=7]","length":7,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 01:04:01.859Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 01:04:19.175Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados."}

## 2026-10-01 01:04:19.423Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados."}

## 2026-10-01 01:04:20.239Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"BAUEN es la marca comercial de Comercial del Plata SRL, distribuidor mayorista con más de 30 años de trayectoria.Herrajes · Ferretería · Abrasivos · Adhesivos · Bulonería · CortineríaAntonio Crespo 1744 - Parana, Entre RíosEnlaces rápidosInicioCatálogoSobre nosotrosContactoContacto0343 4330-066343 610-0933 · pago a proveedoresWhatsApp: 343-5-235781ventas@comercialdelplatasrl.comwww.comercialdelplatasrl.comfFacebook: ComercialdelPlataSRL© 2026 Comercial del Plata SRL — BAUEN. Todos los derechos reservados."}

## 2026-10-01 01:04:24.103Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"343 610-0933"}

## 2026-10-01 01:04:27.831Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"WhatsApp: 343-5-235781"}

## 2026-10-01 01:04:54.359Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Crear cuenta"}

## 2026-10-01 01:04:54.360Z navigate
- url: http://localhost:3001/signup
- via: pushState

## 2026-10-01 01:04:57.345Z navigate
- url: http://localhost:3001/
- via: popstate

## 2026-10-01 01:04:58.823Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Salir"}

## 2026-10-01 01:04:59.056Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 01:04:59.879Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 01:04:59.879Z navigate
- url: http://localhost:3001/login
- via: pushState

## 2026-10-01 01:05:01.912Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:05:01.975Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:05:05.623Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:05:07.255Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:05:10.093Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:05:10.224Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 01:05:10.225Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 01:05:10.225Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 01:05:10.226Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=11]","valueLength":11,"text":""}

## 2026-10-01 01:05:10.992Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"renzoalberini70@gmail.com","valueLength":25,"text":""}

## 2026-10-01 01:05:11.063Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 01:05:11.064Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"renzoalberini70@gmail.com","length":25,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=11]","length":11,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 01:05:11.637Z navigate
- url: http://localhost:3001/admin/dashboard
- via: pushState

## 2026-10-01 01:05:21.840Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Productos"}

## 2026-10-01 01:05:21.840Z navigate
- url: http://localhost:3001/admin/productos
- via: pushState

## 2026-10-01 01:05:29.223Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Nuevo producto"}

## 2026-10-01 01:05:29.261Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":null,"id":"sku","placeholder":"128490","label":"Código / SKU *","value":"","valueLength":0,"text":""}

## 2026-10-01 01:05:35.663Z click
- element: {"tag":"div","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 01:05:38.745Z navigate
- url: http://localhost:3001/admin/categorias
- via: replaceState

## 2026-10-01 01:05:38.799Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:r23l:-trigger-categorias","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Categorías"}

## 2026-10-01 01:05:40.319Z navigate
- url: http://localhost:3001/admin/clientes
- via: replaceState

## 2026-10-01 01:05:40.383Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:r25f:-trigger-clientes","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Clientes"}

## 2026-10-01 01:05:42.208Z navigate
- url: http://localhost:3001/admin/pedidos
- via: replaceState

## 2026-10-01 01:05:42.311Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:r25u:-trigger-pedidos","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Solicitudes"}

## 2026-10-01 01:05:45.160Z navigate
- url: http://localhost:3001/admin/usuarios
- via: replaceState

## 2026-10-01 01:05:45.247Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:r27k:-trigger-usuarios","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Usuarios"}

## 2026-10-01 01:05:45.776Z navigate
- url: http://localhost:3001/admin/pedidos
- via: replaceState

## 2026-10-01 01:05:45.864Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:r29o:-trigger-pedidos","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Solicitudes"}

## 2026-10-01 01:05:47.081Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tPanel de administración - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE..."}

## 2026-10-01 01:05:48.442Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tPanel de administración - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE..."}

## 2026-10-01 01:05:49.409Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tPanel de administración - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE..."}

## 2026-10-01 01:05:50.834Z click
- element: {"tag":"html","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"\n\t\timport { injectIntoGlobalHook } from \"/@react-refresh\";\ninjectIntoGlobalHook(window);\nwindow.$RefreshReg$ = () => {};\nwindow.$RefreshSig$ = () => (type) => type;\n\n\t\t\n\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\tPanel de administración - BAUEN\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\t\t\n\n\t\t\n\t\t\n\t\t\n\t\tconst SITE_PAGES_ENDPOINT = '/__horizons/site-pages';\n\nconst OUTGOING_SITE_PAGES_MESSAGE = 'sitePages';\nconst INCOMING_REQUEST_SITE_PAGES_MESSAGE = 'request-site-pages';\n\nconst ALLOWED_PARENT_ORIGINS = [\n\t'https://horizons.hostinger.com',\n\t'https://horizons.hostinger.dev',\n\t'https://horizons-frontend-local.hostinger.dev',\n\t'http://localhost:4000',\n];\n\nfunction postSitePages(pages) {\n\tlet parentOrigin = window.location.ancestorOrigins?.[0];\n\tif (!parentOrigin && document.referrer) {\n\t\ttry {\n\t\t\tparentOrigin = new URL(document.referrer).origin;\n\t\t} catch {}\n\t}\n\tif (parentOrigin && ALLOWED_PARENT_ORIGINS.includes(parentOrigin)) {\n\t\twindow.parent.postMessage({ type: OUTGOING_SITE_PAGES_MESSAGE, payload: { pages } }, parentOrigin);\n\t}\n}\n\nasync function sendSitePagesToParent() {\n\tif (window.self === window.top) {\n\t\treturn;\n\t}\n\n\ttry {\n\t\tconst response = await fetch(SITE_PAGES_ENDPOINT);\n\t\tif (!response.ok) {\n\t\t\tthrow new Error(`HTTP ${response.status}`);\n\t\t}\n\t\tpostSitePages(await response.json());\n\t} catch (error) {\n\t\tconsole.error('[site-pages] Failed to send site pages to parent:', error);\n\t}\n}\n\nif (window.self !== window.top) {\n\twindow.addEventListener('load', sendSitePagesToParent);\n\twindow.addEventListener('message', (event) => {\n\t\tif (event.data?.type === INCOMING_REQUEST_SITE_PAGES_MESSAGE) {\n\t\t\tsendSitePagesToParent();\n\t\t}\n\t});\n}\n\n\t\t\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id] {\n\t\tcursor: default !important;\n\t\toverflow-wrap: anywhere;\n\t}\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-id][contenteditable=\"true\"],\n\t#root[data-edit-mode-enabled=\"true\"] [data-edit-assisted-id][contenteditable=\"true\"] {\n\t\toutline: 1px solid #673DE..."}

## 2026-10-01 01:05:51.376Z navigate
- url: http://localhost:3001/admin/usuarios
- via: replaceState

## 2026-10-01 01:05:51.447Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:r2bs:-trigger-usuarios","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Usuarios"}

## 2026-10-01 01:05:57.592Z navigate
- url: http://localhost:3001/admin/importacion
- via: replaceState

## 2026-10-01 01:05:57.687Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:r2fb:-trigger-importacion","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Importar"}

## 2026-10-01 01:06:43.624Z navigate
- url: http://localhost:3001/admin/usuarios
- via: replaceState

## 2026-10-01 01:06:43.695Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:r2gk:-trigger-usuarios","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Usuarios"}

## 2026-10-01 01:06:46.408Z navigate
- url: http://localhost:3001/admin/pedidos
- via: replaceState

## 2026-10-01 01:06:46.495Z click
- element: {"tag":"main","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Panel de administraciónRenzo, todo el sistema en un solo lugar. Los precios se muestran sin IVA.ResumenProductosCategoríasClientesSolicitudesUsuariosImportarCargando solicitudes..."}

## 2026-10-01 01:06:48.176Z navigate
- url: http://localhost:3001/admin/clientes
- via: replaceState

## 2026-10-01 01:06:48.255Z click
- element: {"tag":"button","role":"tab","ariaLabel":null,"name":null,"type":"button","id":"radix-:r2j3:-trigger-clientes","placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Clientes"}

## 2026-10-01 01:06:51.991Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 01:06:51.991Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 01:06:51.993Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 01:06:52.002Z navigate
- url: http://localhost:3001/login
- via: replaceState

## 2026-10-01 01:06:52.863Z click
- element: {"tag":"form","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"EmailContraseña¿Olvidaste tu contraseña?Iniciar sesión¿No tienes cuenta? Regístrate aquí"}

## 2026-10-01 01:06:53.024Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:06:53.079Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:06:56.375Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:06:59.699Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:07:01.087Z click
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:07:05.817Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"","valueLength":0,"text":""}

## 2026-10-01 01:07:05.932Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 01:07:05.934Z focus
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=0]","valueLength":0,"text":""}

## 2026-10-01 01:07:05.934Z change
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 01:07:05.934Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"password","id":"password","placeholder":"••••••••","label":"Contraseña","value":"[redacted:length=7]","valueLength":7,"text":""}

## 2026-10-01 01:07:06.616Z blur
- element: {"tag":"input","role":null,"ariaLabel":null,"name":null,"type":"email","id":"email","placeholder":"tu@email.com","label":"Email","value":"tgonzalezeterovich@gmail.com","valueLength":28,"text":""}

## 2026-10-01 01:07:06.671Z click
- element: {"tag":"button","role":null,"ariaLabel":null,"name":null,"type":"submit","id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Iniciar sesión"}

## 2026-10-01 01:07:06.672Z submit
- action: http://localhost:3001/login
- fields: [{"label":"Email","type":"email","value":"tgonzalezeterovich@gmail.com","length":28,"redacted":false},{"label":"Contraseña","type":"password","value":"[redacted:length=7]","length":7,"redacted":true},{"label":"[submit]","type":"submit","value":"","length":0,"redacted":false}]

## 2026-10-01 01:07:07.277Z navigate
- url: http://localhost:3001/
- via: pushState

## 2026-10-01 01:07:08.887Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Panel"}

## 2026-10-01 01:07:08.887Z navigate
- url: http://localhost:3001/cliente/dashboard
- via: pushState

## 2026-10-01 01:07:10.711Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Mis pedidos"}

## 2026-10-01 01:07:10.712Z navigate
- url: http://localhost:3001/cliente/pedidos
- via: pushState

## 2026-10-01 01:07:13.207Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Ver detalles"}

## 2026-10-01 01:07:13.207Z navigate
- url: http://localhost:3001/cliente/pedidos/ba992f6f-d264-4359-a94e-32faf5bd8a73
- via: pushState

## 2026-10-01 01:08:56.319Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Volver a mis pedidos"}

## 2026-10-01 01:08:56.320Z navigate
- url: http://localhost:3001/cliente/pedidos
- via: pushState

## 2026-10-01 01:09:06.672Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":"Ver detalles"}

## 2026-10-01 01:09:06.672Z navigate
- url: http://localhost:3001/cliente/pedidos/f4c5a377-a506-4031-b641-f3583a66994b
- via: pushState

## 2026-10-01 01:09:13.343Z click
- element: {"tag":"a","role":null,"ariaLabel":null,"name":null,"type":null,"id":null,"placeholder":null,"label":null,"value":null,"valueLength":0,"text":""}

## 2026-10-01 01:09:13.344Z navigate
- url: http://localhost:3001/
- via: pushState

