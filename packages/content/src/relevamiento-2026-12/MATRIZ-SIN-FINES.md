# Brechas Figma · web DEV · prototipo — Envío internacional sin y con fines comerciales

**Relevado el 01/12/2026, actualizado el 04/12 y el 17/12/2026.** Recorridos de base: Uruguay sin Zonos (Regalo, 1 artículo) y, desde el 17/12, España con Zonos (Regalo, Documento, Ayuda familiar y con fines comerciales), Mis envíos y Gestionar.

- **Figma:** Mi Correo v2.0 (GDD-1848, sección `11695:15084`). Capturas en `figma/`: f01–f36 (01–04/12) y g01–g19 (17/12).
- **Web DEV:** `/internacional`. Capturas en `dev/`: d01–d23 (dev2, 01/12, consumidor final), e01–e21 (dev2, 04/12, empresa con CUIT) y q17-01–q17-19 (**ambiente QA, 17/12**, cuenta empresa de prueba). Algunos puntos citan la reunión con DEV/QA del 15/12. Cada celda dice de qué ambiente y fecha es la evidencia: lo que QA no mostró el 17/12 sigue con lo visto en dev2. En QA no se guardó, no se pagó, no se creó rótulo, no se usó Arrepentimiento ni se finalizó ninguna factura.
- **Datos de prueba:** los nombres, empresas, domicilios, teléfonos, correos y CUIT que se ven en las capturas del prototipo, de Figma y de DEV / QA (incluidas las cuentas de QA) son datos de prueba, y las capturas se publican sin difuminar. Quedan fuera las credenciales, los tokens, las contraseñas y el correo personal del usuario.
- **Prototipo:** `expo-envio-internacional-v2.vercel.app/internacional` (commit `e78d04e`). Capturas en `proto/`: p01–p34 y q01–q05 (01–04/12), r01–r25 (17/12).
- **Referencia** (orden del proyecto desde D-34): 1) Figma v2.0, 2) definiciones acordadas D-01…D-51 y PM-xx (ALINEACION-FIGMA-PROTO.md §6 y §7), 3) prototipo, 4) DEV. Excepción: en el rango de limítrofes (1.4) manda la web DEV por decisión del usuario (D-51, 18/12). Si ninguna fuente define el punto: **A decidir**.
- **Pedir a DEV:** definiciones de UX tomadas desde el 15/12 que DEV todavía no tiene (D-39 título de Origen, D-40, D-41, D-42, D-43, D-46, D-47, D-48, PM-06, PM-11, PM-13, PM-14, PM-20, PM-21, PM-26, PM-27, PM-34). No son errores de DEV: son pedidos nuevos.
- **Responsive:** esta matriz compara escritorio. El prototipo se alineó con Figma responsive v1.9 (D-36, 03/12). Por decisión del usuario quedaron sin alinear: la botonera de Paquete y Origen (no entra en 375 px), el visor PDF (más ancho que la pantalla), los botones del modal Arrepentimiento (siguen lado a lado) e «Ingresar un cupón» en Mercado Pago.

Estado de cada lado: ✅ coincide con la referencia · ❌ difiere · — no aplica.

## 1. Paso 1 · Declaración sin fines comerciales

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 1.1 | Modal «Información a tener en cuenta» al entrar | Se abre solo al elegir Internacional (`14469:65546`) | ✅ Se abre al entrar (dev2, 04/12) | ✅ Se abre | Figma | — (resuelto en DEV el 04/12) |
| 1.2 | Tab «Masivo» | Oculto | ✅ Oculto con la cuenta empresa (dev2 04/12 y QA 17/12); el 01/12 se veía con el usuario consumidor final | ✅ Oculto | D-01 | — (pendiente: verificar en DEV con el usuario consumidor final, que el 01/12 sí veía el tab) |
| 1.3 | Valor inicial de los selects | Sin valor, el label hace de placeholder dentro del campo («País de destino», «Categoría de envío») y sube al enfocar o al elegir; la lista no tiene opción vacía. Regla para toda la web: selects, combobox «Hecho en» y código telefónico | ❌ «Seleccione» (dev2 04/12; QA 17/12 en Provincia / estado; QA 18/12 en Categoría de envío) | ✅ Label adentro y sin opción vacía (18/12, ya publicado en Vercel) | Figma, D-50 | **DEV** |
| 1.4 | Rango geográfico de un país limítrofe | ✅ Igual a DEV (`11695:15088`, 18/12) | ✅ «Rango geográfico: Limítrofes», toda la línea en Regular gris; resumen «Países Limítrofes» (QA 18/12) | ✅ Igual a DEV (18/12) | WEB DEV (D-51) | — |
| 1.5 | Resumen sin datos | «-» en Cantidad de artículos, Valor total y Peso total (`11695:15224`). Nota para Figma: esa misma pantalla muestra País «Francia», Rango «Países de Europa» y Categoría «Regalo» con los selects vacíos; es una inconsistencia de Figma y no se toma como referencia | ❌ País, Rango geográfico y Categoría de envío con «-» (✅). Cantidad de artículos «0», Valor total declarado «USD 0,00» y Peso total declarado «0,000 kg» (❌) (dev2 04/12; igual en QA 17 y 18/12) | ✅ «-» en las seis filas (18/12) | Figma | **DEV** (los tres totales) |
| 1.6 | «Cantidad de artículos» | Suma de las unidades de todos los artículos del envío (3 artículos × 3 = 9) | ✅ Suma las unidades: con un artículo de «Cant 2» muestra 2 (QA 18/12; el 04/12 mostraba 1) | ✅ Suma las unidades: con «Cant 2» muestra 2 | Definición del usuario (18/12): suma de unidades; Figma; reunión con desarrollo del 15/12 (hallazgo 2.5) | — |
| 1.8 | Tarjeta: fila «Unidad de medida» | Sí | ❌ No (dev2 04/12) | ✅ Sí | Figma | **DEV** |
| 1.9 | Tarjeta: «Editar» | Sí | ✅ Sí | ✅ «Editar» y «Eliminar artículo» (17/12) | Figma, PM-16 | — (resuelto en el prototipo el 16/12) |
| 1.10 | Error al seguir sin la declaración jurada | ✅ Error Box sin ícono: «Debés aceptar la Declaración Jurada para continuar.» (`17075:56317`, 18/12) | ❌ El texto ya es el mismo, pero la Error Box lleva un ícono de advertencia que no es del sistema de diseño (dev2 01/12) | ✅ Mismo texto, sin ícono (publicado en Vercel, 18/12) | Decisión del usuario del 18/12 (D-52): texto de DEV; FV v0.2 (Error Box). Nota: la casilla es la de ARCA, que solo aparece con fines comerciales (9.2); Figma y el prototipo son pantallas con fines, y la captura de DEV (01/12) es anterior a ese cambio. Ver también 9.3 | **DEV** (quitar el ícono de la Error Box) |
| 1.11 | Categorías de envío | Regalo · Documento · Ayuda familiar | ✅ Regalo · Documento · Ayuda familiar | ✅ Igual, «Documento» en singular (17/12) | D-25, PM-17 | — |
| 1.12 | Borde del modal informativo | Sin borde | ✅ Sin borde | ✅ Sin borde (publicado en Vercel, 18/12) | Figma | — |
| 1.13 | Switch de fines comerciales | ✅ Versión 2 (`11695:15109`); link «Información a tener en cuenta» en azul, 16 medium, con flecha | ✅ Igual a Figma | ✅ Link en 16 medium con el azul de link de Figma; switch y link a 16 px (publicado en Vercel, 18/12) | Figma | — (resuelto en DEV desde el 10/11) |
| 1.14 | Leyenda de la declaración | Termina en «…punto E.» | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 1.21 | Aviso del límite de USD 5.000 en «Información a tener en cuenta» (D-53) | ✅ Sin el aviso: el modal arranca en «También revisá y controlá aquí si:» (`14469:65546`, 18/12) | ✅ No lo tiene (dev2 04/12) | ✅ Sin el aviso (publicado en Vercel, 18/12) | Decisión del usuario del 18/12 (D-53), que deja sin efecto D-37 | — |
| 1.22 | Activar «Envío con fines comerciales» con una cuenta empresa (D-27) | CUIT validado en ARCA: se activa. Sin validar: modal «Inscripción en ARCA requerida» (`11695:15657`). Consumidor final: modal «Cuenta con CUIT requerida» (`11695:15656`) | ✅ En QA (17/12) se activa con la cuenta empresa de prueba. El 04/12, en dev2, respondía 401 y volvía a la landing. No se probaron los modales de cuenta sin CUIT ni sin ARCA | ✅ «Validando CUIT en ARCA…» y después se activa o abre el modal | Figma, D-27 | — (pendiente: verificar en QA los modales de cuenta sin CUIT y sin ARCA) |

## 1b. Paso 1 · Estados de error y categoría Documento

| N.º | Estado | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 1.16 | Rango geográfico de un país no limítrofe (pendiente) | España: «Países de Europa». Estados Unidos: «Países del resto del mundo» (`16881:46971`) | ❌ España: «Rango geográfico: Europa» en el formulario y «Países de Europa» en el resumen. Estados Unidos: «Resto de América» y «Países del resto de América» (QA 17/12) | ✅ España «Países de Europa»; Estados Unidos «Países del resto del mundo» (17/12) | D-10, FP-20 | Pendiente. **DEV** (el formulario usa el mismo texto que el resumen); **A decidir** el rango de Estados Unidos: «resto de América» (QA) o «resto del mundo» (Figma, D-10) |
| 1.17 | Límite de peso superado (`11739:25379`) | Peso total en rojo; recuadro «Tus artículos declarados superan el límite de peso de 20 kg. Ajustá los pesos ingresados para continuar.» | ✅ Igual; el recuadro lleva un ícono que el usuario decidió omitir (18/12) | ✅ Igual a Figma: mismo texto, peso en rojo y «Siguiente» activo (publicado en Vercel, 18/12) | Figma + FV v0.2 | — |
| 1.18 | Categoría Documento con Zonos (`16999:52620`) | España y «Documento»: ícono de documento, casilla «Confirmo que el envío contiene exclusivamente documentos y ningún artículo sujeto a tributos»; el resumen solo muestra País, Rango y Categoría, sin totales ni peso máximo | El formulario es igual, pero el resumen mostraba «Cantidad de documentos 0», «Valor total declarado USD 0,00» y «Peso total declarado 0,000 kg» (QA 17/12). El 18/12 el resumen de Regalo ya se corrigió; el de Documento no se volvió a ver | ✅ Igual a Figma: casilla, ícono de documento y resumen sin totales (publicado en Vercel, 18/12) | Figma | **A verificar** en QA si DEV ya corrigió el resumen de Documento |
| 1.19 | Cambiar de categoría con artículos cargados | Modal de confirmación (`11695:15658`, FP-08) | ✅ Modal «¿Querés cambiar la categoría?…»; al confirmar vacía los artículos (reunión 15/12, punto 2.7) | ✅ Modal de confirmación (17/12) | FP-08 | — (definido el 15/12) |

## 1c. Paso 1 · Destino con Zonos, sin fines comerciales (D-38)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 1.31 | Error al seguir sin marcar la casilla de Zonos | ✅ «Debés confirmar que declararás el contenido en Zonos para continuar.» en Error Box (`16832:49104`, 18/12) | ✅ Mismo texto (QA 17/12) | ✅ Mismo texto (publicado en Vercel, 18/12) | Decisión del usuario del 18/12 (D-54): se usa el texto de DEV | — |
| 1.32 | Ayuda familiar con Zonos (R-02) | Como Regalo, con «…el contenido de la ayuda familiar…» (`16999:52576`) | ✅ Igual (QA 17/12) | ✅ Igual (publicado en Vercel, 18/12) | D-38 | — |

## 2. Modal «Agregar artículo» sin fines comerciales (D-40)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 2.11 | Un solo paso, sin posición arancelaria ni VUCE | ✅ Modal `14529:27545`, Fines = Sin fines comerciales: ayuda, descripción, cantidad, valor unitario, peso unitario y total (18/12) | ✅ Un paso con descripción, cantidad, valor y peso, con el texto de ayuda (QA 18/12) | ✅ Igual (17/12) | D-40 | — |
| 2.13 | «Hecho en»: país de fabricación (PEI-294) | Desplegable obligatorio con buscador y bandera, Argentina primera; fila «Hecho en» en la tarjeta | No lo tiene (definición del 17/12) | ✅ Desplegable con banderas y fila en la tarjeta (17/12) | D-46 | **Pedir a DEV** (D-46) |
| 2.14 | Ayuda de «Agregar documento» | «Describí cada documento con detalle (por ejemplo, “contrato de compraventa”). No uses descripciones generales como “papeles”.» | No la muestra (reunión 15/12) | No se volvió a capturar | PM-14 | **Pedir a DEV** (PM-14) |

## 3. Paso 2 · Paquete (`11695:15272`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 3.1 | Peso aforado: no se muestra en el resumen | ✅ No aparece (`11695:15272`, 18/12) | ✅ No aparece (QA 18/12) | ✅ No aparece (publicado en Vercel, 18/12) | Decisión del usuario del 18/12: se sigue a DEV | — |
| 3.2 | «Medidas frecuentes» y «Guardar medida» | No están | ✅ No están | ✅ Ya no están (publicado en Vercel, 18/12) | Figma | — |
| 3.4 | Orden de los bloques | ✅ Peso del paquete → peso máximo → peso total | ✅ Mismo orden (QA 18/12) | ✅ Mismo orden (publicado en Vercel, 18/12) | Figma | — |
| 3.5 | «Peso máximo» | Ayuda chica debajo del campo | ❌ Fila de texto normal (QA 17/12) | ✅ | Figma | **DEV** |
| 3.6 | El resumen abre la sección del paso | Sí | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 3.7 | Ayuda del peso del paquete | «Hasta 3 decimales. Ej.: 3.200» | ❌ No (QA 17/12) | ✅ | Figma, D-17 | **DEV** |
| 3.8 | Paquete con Zonos y sin fines: sin «Peso total de artículos» | ✅ Sin la línea, porque el contenido se declara en Zonos y no se cargan artículos (`17132:54533`, 18/12) | ❌ «Peso Total de Artículos 0,000 kg» (QA 17/12; bug #31 de desarrollo) | ✅ No la muestra | Desarrollo propuso dos opciones; se adopta la 2: quitar la línea (18/12) | **DEV** (quitar la línea) |
| 3.10 | Resumen › Paquete: decimales del peso | ✅ Tres decimales: «Peso 12,000 kg» (`11695:15955`, 18/12) | ✅ «Peso 1,000 kg» (QA 18/12) | ✅ Tres decimales (D-17; informado por la sesión del prototipo el 18/12) | D-17 | — |

## 3b. Panel de resumen

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 3.11 | Flechas (chevrons) del resumen | ✅ Íconos de flecha arriba y abajo del sistema de diseño, 20 px y en el azul oscuro de «Editar» (`5652:20481`) | ❌ Flecha fina, con poco peso, que no es el ícono del sistema de diseño (QA 18/12) | ✅ Flechas de Lucide con trazo 2 (publicado en Vercel, 18/12) | Figma | **DEV** |
| 3.12 | Formato de los datos del resumen | ✅ Declaración y Paquete: dato a la izquierda y valor a la derecha. Origen: dato arriba y valor abajo. Destino: en filas (D-55) | ❌ Declaración y Paquete ✅. Origen en filas (dato a la izquierda, valor a la derecha) en vez de apilado (QA 18/12) | ✅ Igual (18/12) | Figma, D-47 | **DEV** (Origen apilado) |

## 4. Paso 3 · Origen (`11695:15612`; con Remitente y Devolución, `11695:16283`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 4.1 | Título del paso y subsección «Remitente» | Título «Origen»; subsección «Remitente» con el selector «Domicilio remitente/depósito» (`11695:16283`) | ❌ El título es «Remitente» (QA 18/12). En la reunión del 15/12 QA lo había vuelto a «Remitente» y desarrollo pidió que UX lo defina | ✅ Título «Origen» y subsección «Remitente» (18/12) | D-39 | **Pedir a DEV** (D-39) |
| 4.2 | Nombre del remitente | Dato fijo (texto) | ❌ Campo gris deshabilitado (dev2 04/12; igual en QA 18/12) | ✅ Texto fijo (18/12) | Figma | **DEV** |
| 4.4 | Resumen › Origen | Etiqueta arriba y valor abajo: nombre, dirección, remitente y devolución (`11695:16283`) | ❌ En filas, con nombre, dirección y dirección de devolución (QA 18/12; el 04/12 no tenía devolución). Los valores largos se cortan sin salto de línea (por ejemplo, «GRAL. MANUEL BELGRANO 1341, MORENO, B») | ✅ Apilado, con Dirección en lugar de «Sucursal de imposición» (18/12) | Figma, D-47 | **DEV** (apilar etiqueta y valor) |
| 4.5 | Sucursales que se ofrecen | Solo sucursales con asiento aduanero (sin texto que lo explique) | ❌ Capital Federal: una sola sucursal, «CENTRO POSTAL INTERNACIONAL». Buenos Aires: Bahía Blanca, Campana, Colón, La Plata, Mar del Plata, Necochea, San Nicolás y San Pedro (QA 18/12). La regla no quedó clara en la reunión del 15/12 | ✅ Solo con asiento aduanero; en Capital Federal, «CABA RETIRO (1001)» (18/12) | D-42 | **Pedir a DEV** (D-42) |
| 4.7 | Bloques de Remitente y Devolución | Tres bloques: «Sucursal de imposición»; «Remitente», con el texto «Si no encuentran al destinatario…» y el selector «Domicilio remitente/depósito»; y «Devolución», con «Para productos ya entregados que el cliente devuelve.» y el selector «Domicilio de devolución» (`11695:16283`) | ❌ Un solo bloque «Remitente»: el nombre, el texto «Si no encuentran al destinatario…» y el selector «Dirección de devolución». No tiene selector de remitente/depósito ni bloque «Devolución» (QA 18/12) | ✅ Igual a Figma: Remitente y Devolución con sus selectores (18/12) | Figma, PM-06 | **A decidir** (usuario) |
| 4.8 | Orden de los bloques de Origen | Nombre; «Sucursal de imposición» (con el mapa y «Utilizar esta sucursal…»); «Remitente»; «Devolución» (`11695:16283`) | ❌ «Remitente» (nombre y dirección de devolución) primero y después «Sucursal de imposición» (QA 18/12) | ✅ Igual a Figma (18/12) | Figma | **A decidir** (usuario) |

## 5. Paso 4 · Destino (`16077:36396`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 5.2 | Ayudas: teléfono, ID fiscal, código postal | Sin ayudas; código postal libre | ✅ Sin ayudas (QA 17/12) | ✅ | PM-02, PM-03, PM-04 | — (definido el 16/12: se quitaron las ayudas) |
| 5.3 | Rótulo del país | «País de destino» | ✅ «País de destino» (QA 17/12) | ✅ | PM-31 | — (definido el 16/12) |
| 5.4 | Dirección | «Calle» (40) y «Altura» (10), «Agregar otra línea de dirección» (Líneas 2 y 3) | ✅ (QA 17/12) | ✅ (17/12) | D-39 | — |
| 5.5 | Servicios postales que se ofrecen | EMS Paquetería y Pequeño Paquete según el destino, el peso y la categoría, con «Hasta X kg» | ✅ EMS Paquetería y Pequeño Paquete con «hasta X kg» (reunión 15/12) | ✅ Filtra bien y suma «Hasta X kg» en cada servicio (publicado en Vercel, 18/12) | Figma, PM-09 | — |
| 5.7 | Casilla de Destino (sin título) | ✅ Sin título: «Acepto que Correo Argentino realice todos los pasos correspondientes para brindar el servicio de entrega de este envío.» (`16077:36396`, 18/12) | ✅ Mismo texto (reunión 15/12) | ✅ Mismo texto (publicado en Vercel, 18/12) | Decisión del usuario del 18/12 (D-54): se usa el texto de DEV | — |
| 5.8 | Resumen › Destino: datos | País de destino, Ciudad, Dirección | ✅ Sin «Servicio postal» (QA 17/12) | ✅ | Figma | — (resuelto en DEV) |
| 5.9 | «N.º de orden» y datos de ejemplo precargados | No | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 5.10 | «Guardar» sin aceptar la casilla de Destino | ✅ Error Box: «Debés aceptar que Correo Argentino realice todos los pasos del servicio de entrega para continuar.» (`16371:39823`, 18/12) | ✅ Mismo texto (dev2 04/12) | ✅ Mismo texto (publicado en Vercel, 18/12) | Decisión del usuario del 18/12 (D-54): se usa el texto de DEV | — |
| 5.11 | Provincia / estado y Ciudad (alto impacto) | ✅ Provincia es un select; Ciudad deshabilitada hasta elegir la provincia, y después un buscador con la lista de ciudades y «Otros» (`17139:57382`, nota para desarrollo `17139:57872`; 12 pantallas de Destino actualizadas, 18/12) | ✅ Provincia / estado es un select y Ciudad dice «Elegí provincia primero» hasta elegirla. Después Ciudad es un buscador («Escribí para buscar») con las ciudades de esa provincia y «Otros» al final. Sin coincidencias: «Sin coincidencias. Podés elegir «Otros».». Con «Otros», el campo pasa a «Ciudad (otros)», acepta texto libre y aparece «Volver al catálogo de ciudades». Si cambia la provincia, Ciudad se vacía (QA 18/12) | ✅ Igual a DEV (prototipo local, 18/12; todavía no publicado en Vercel) | Decisión del usuario del 18/12: se adopta el comportamiento de DEV | **Prototipo** (publicar en Vercel) |
| 5.12 | Un solo «Guardar» | «Guardar» en el resumen y «Atrás» en el pie | ✅ (QA 17/12) | ✅ (17/12) | D-39 | — |
| 5.13 | Resumen › Destino: formato | ✅ En filas: dato a la izquierda y valor a la derecha; si el valor es largo, salta de línea (`5638:15681`, 18/12) | ✅ En filas, con el mismo formato (QA 18/12) | ✅ En filas, igual a Figma (publicado en Vercel, 18/12) | Decisión del usuario del 18/12 (D-55): se adopta el formato de DEV | — |

## 6. Mis envíos (`16833:55627`)

DEV: implementado en QA (17/12, 9 envíos de prueba).

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 6.1 | Tabla: columnas, estados y botón por fila | Producto · Fecha · Sucursal de origen · Destinatario · Destino · Declaración Zonos · Factura · Seguimiento · Estado; 10 estados (con y sin Zonos) | ✅ Mismas columnas. Se vieron Pendiente de pago, Pagado sin factura E, Validando Factura E (ARCA) y Lista para llevar; la cuenta no tiene ejemplos de los demás (M-08) (QA 17/12) | ✅ Mismas columnas y todos los estados (17/12) | Figma, D-38 | — (pendiente: verificar en QA los estados sin ejemplos en la cuenta, M-08) |
| 6.2 | Menú de tres puntos | Ver detalle · Modificar · Arrepentimiento, sin «Eliminar» (`5793:38120`) | ❌ Suma «Eliminar» (QA 17/12) | ✅ Sin «Eliminar» (17/12) | D-48 | **Pedir a DEV** (D-48) |
| 6.3 | Fila con la factura E escrita (M-09) | Factura «Factura E cargada» con el número; el estado pasa a «Validando Factura E (ARCA)» | ❌ Muestra el número, pero el estado sigue «Pagado sin factura E» (QA 17/12; en QA las facturas de prueba no coinciden con el CUIT) | ✅ Como Figma (17/12) | Figma, PM-10 | **A decidir** si «Pagado sin factura E» puede tener la factura escrita |
| 6.4 | Modal «Ver detalle» (M-01) | «Detalles del envío internacional» con Origen, Destino y Datos del paquete; con Zonos el valor dice «Se declara en Zonos» (`16970:53515`, `16970:53705`) | ❌ Bloque «Envío» (N.º de orden, estado, fecha, seguimiento), Origen, Destino y Datos del paquete (QA 17/12) | ✅ Como Figma (17/12) | PM-26 | **Pedir a DEV** (PM-26) |
| 6.5 | Botón de la fila en «Validando Factura E (ARCA)» y «Obteniendo datos del envío» | «Ver detalle», sin acciones | ❌ «Gestionar» en «Validando Factura E (ARCA)» (QA 17/12) | ✅ «Ver detalle» (17/12) | PM-27 | **Pedir a DEV** (PM-27) |

## 7. Gestionar · sin fines comerciales (sección `16833:57777`)

DEV: implementado en QA (17/12). Se compara con Figma v2.0 y con las definiciones D-38, D-43 y PM-11 a PM-13.

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 7.1 | Indicador de pasos con Zonos (Tributos · Pago) | ❌ Stepper segmentado «Tributos · 2 Pago»: al primer paso le falta el «1» (`16279:39722`, 04/12; no se volvió a mirar en v2.0) | No se vio en QA el 17/12 | Stepper segmentado «1 Tributos · 2 Pago» (01/12) | D-32 | **Figma**: sumar el «1» a «Tributos» (detalle) |
| 7.2 | Error «El ID de declaración es incorrecto» | ❌ Dice «iconrrecto» (`16279:39788`, 04/12) | No se vio en QA | Texto corregido (G-14) | G-14 | **Figma**: corregir el tipeo |
| 7.3 | Tributos: tabla y acordeón «¿Cómo declaro en Zonos?» | Tabla «Datos para declarar en Zonos» y debajo el acordeón, cerrado por defecto (`16235:36801`) | ❌ Acordeón abierto por defecto, arriba de la tabla (QA 17/12, envío con fines) | ❌ Tabla arriba y acordeón abierto por defecto (17/12) | Figma | **DEV y prototipo** (acordeón cerrado por defecto) |
| 7.4 | Pago: desglose (M-04) | Servicio, Derechos de exportación «Exento», Tasa de gestión, Costo de no representación, IVA «No aplica», Subtotal y «Cotización USD BNA del…» (`16833:57778`) | ❌ Sin «Costo de no representación» ni la cotización del dólar; Derechos de exportación «$ 0,00» en vez de «Exento» (QA 17/12; igual el 18/12) | ✅ Igual a Figma (publicado en Vercel, 18/12) | Figma, D-28, PM-12 | **DEV** |
| 7.5 | Pagado: medio de pago | Visible y deshabilitado («Mercado Pago» en gris, `15989:46334`) | No se vio en QA | ❌ Lo oculta (17/12, G-11) | Figma, D-35 | **A decidir**: ocultarlo (G-11) o mostrarlo deshabilitado (Figma) |
| 7.6 | Resumen lateral: destino | «Dirección de destino» con la dirección completa (`16833:57778`) | ❌ «Destino» con país y ciudad (QA 17/12; igual el 18/12) | ❌ «Destino» con país y ciudad (publicado en Vercel, 18/12) | Figma | **DEV y prototipo** |
| 7.7 | Éxito · envío listo | «Tu envío está listo para llevar a la sucursal», resumen, «Crear rótulo» y «Volver a Mis envíos» | ✅ «El Éxito es el del Figma» (reunión 15/12, no se recorrió en QA) | ✅ | Figma, D-03, D-04 | — |
| 7.8 | Verificación de seguridad y Mercado Pago | Modal hCaptcha y réplica de Mercado Pago | No se recorrió (no se paga en QA) | Réplica presente (no se recorrió: no se completan verificaciones de seguridad) | Figma | — |
| 7.9 | ID caducado, pago conservado y error al confirmar (D-08, D-09, D-16, D-35) | Pantallas `16279:39821`, `16279:40246`, `16279:40207` | No se vio en QA | Implementados según el registro del prototipo (no se verificaron en pantalla) | D-08, D-09, D-16, D-35 | **A verificar** |
| 7.10 | Sin Zonos: solo Pago, sin stepper | Título «Realizá tu pago», sin stepper (`16833:57778`) | ❌ Un único nodo «Pago» sobre una línea (QA 17/12; igual el 18/12) | ✅ Sin stepper (publicado en Vercel, 18/12) | D-38: con un solo paso no hay stepper | **DEV** |
| 7.11 | Resumen de un envío Documento (M-05) | No hay pantalla de Gestionar para Documento | ❌ Categoría «Documentos» (plural) y «Artículos 3 unidades · USD 4,62» (QA 17/12; igual el 18/12) | No se volvió a capturar | PM-17 | **DEV** («Documento» en singular); **A decidir** si el resumen dice «Artículos» o «Documentos» |
| 7.12 | Encabezado | «Gestionar envío» y debajo «Volver a mis envíos»; sin Destinatario, Destino ni Estado (`16833:57778`) | ❌ «Volver a mis envíos» arriba del título y debajo un resumen con Destinatario, Destino y Estado (QA 17/12; igual el 18/12) | ✅ Igual a Figma (publicado en Vercel, 18/12) | PM-13 | **Pedir a DEV** (PM-13; desarrollo pidió el texto) |
| 7.13 | Espera «Validando factura E» (M-02) | «Gestionar envío», «Validando tu factura E con ARCA · Puede tardar unos segundos», sin botones (`16930:59839`); variante «tarda más de lo normal» con «Ir a Mis envíos» | ❌ Título «Gestionar», «Validando Factura E con ARCA…», texto y botones «Volver a Mis envíos» / «Actualizar estado» (QA 17/12) | En el panel de la maqueta (no se capturó) | PM-11 | **Pedir a DEV** (PM-11) |
| 7.14 | Pago sin «Ítems cotizados» (M-03) | Sin el rótulo (`16833:57778`) | ❌ «Ítems cotizados: 4» (QA 17/12; igual el 18/12) | ✅ Sin el rótulo (publicado en Vercel, 18/12) | D-43 | **Pedir a DEV** (D-43) |
| 7.15 | Pago: «Peso (volumétrico)» en la tabla | «-» (`16833:57778`) | Muestra el valor: «0,167 kg» con un paquete de 10 × 10 × 10 cm (QA 18/12) | «-» (publicado en Vercel, 18/12) | Figma; relacionado con el peso aforado (3.1, se sigue a DEV) | **A decidir** si la tabla muestra el peso volumétrico |
| 7.16 | Pago: ubicación de «Precio total» | Debajo del desglose, alineado a la derecha, con «Pagar» a la derecha (`16833:57778`) | ❌ A la izquierda, debajo de «Seleccioná un medio de pago», lejos del desglose (QA 18/12) | ✅ Igual a Figma (publicado en Vercel, 18/12) | Figma | **DEV** |
| 7.17 | Resumen con Zonos: «Artículos» (sin fines, Regalo) | ✅ «Artículos: Se declara en Zonos» (`16279:39887`, 18/12) | ❌ «Artículos: 0 unidades · USD 0,00» (bug #37 de desarrollo; sin captura) | ✅ «Se declara en Zonos» (publicado en Vercel, 18/12) | Figma, PM-20 | **DEV** |

## 9. Alta y Gestionar con fines comerciales

Relevado en QA el 17/12 con España (con Zonos) y Brasil (sin Zonos). El 04/12 no se pudo probar en dev2.

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 9.1 | Declaración con fines | Categoría «Venta de mercadería» bloqueada; totales con «Derechos de exportación» (`16881:46971`) | ✅ Igual (QA 17/12) | ✅ Igual (17/12) | Figma | — |
| 9.2 | Casilla de la Declaración de Exportación Simplificada Postal (ARCA) | Solo con fines: «Los datos ingresados serán utilizados para la Declaración de Exportación Simplificada Postal ante ARCA/DGA…» | ✅ Igual, sin marcar al entrar (QA 17/12) | ✅ Igual (17/12) | PM-01, FP-09 | — |
| 9.3 | «Siguiente» sin completar | ✅ «Siguiente» habilitado; al presionar, la Error Box muestra «Debés aceptar la Declaración Jurada para continuar.» (`17075:56317`, 18/12) | ❌ «Siguiente» deshabilitado hasta marcar la casilla (Declaración) y hasta completar el paquete (Paquete) (QA 17/12) | ✅ «Siguiente» activo y la misma Error Box (publicado en Vercel, 18/12) | FV v0.2; texto del error por decisión del usuario del 18/12 (D-52) | **DEV** (no deshabilitar el CTA) |
| 9.4 | Resumen › Declaración con fines | Suma «Derechos de exportación» | ✅ (QA 17/12) | ❌ No muestra «Derechos de exportación» en el resumen; el formulario sí (publicado en Vercel, 18/12) | Figma | **Prototipo** |
| 9.5 | Avisos de Zonos | Alternativa A: recuadro amarillo con título, texto genérico, «Ver documento PDF ›» y X (`16881:46971`) | ❌ Un recuadro por observación con el código técnico (PRODUCT_COMPLIANCE, INFORMATION, COST) y «Consultar regulación» (reunión 15/12; no se vio en QA el 17/12) | ✅ Alternativa A (17/12) | PM-21 | **Pedir a DEV** (PM-21) |
| 9.6 | VUCE sin resultados o con error | «No hay resultados para…»; error de VUCE con «Reintentar» e «Ingresar la posición a mano» | No se vio | ✅ Simulado desde el panel (no se capturó) | D-41 | **Pedir a DEV** (D-41; confirmar si DEV ya lo tiene) |
| 9.7 | Gestionar con Zonos: Tributos · Pago · Factura E | Stepper de tres pasos (`16235:36801`) | ✅ (QA 17/12) | ✅ (17/12) | D-38 | — |
| 9.8 | Gestionar sin Zonos: Pago · Factura E | Stepper de dos pasos (`16833:58339`) | ✅ (QA 17/12) | No se volvió a capturar | D-38 | — |
| 9.9 | Factura E | Texto «Este envío tiene fines comerciales: tenés que asociar la factura E…», campo «N° de factura E», caja «¿Qué factura tenés que cargar?» con «Monto a facturar (valor declarado)», «Atrás» y «Finalizar» | ✅ Igual (QA 17/12) | ✅ Igual (17/12) | Figma, PM-28 | — |
| 9.10 | Volver a «Pago» en un envío ya pagado (M-06) | Aviso verde «Envío pagado» y el detalle del pago (`15989:46334`) | ❌ Recuadro rojo «No pudimos cotizar el envío. Intentá de nuevo.» y solo «Siguiente» (QA 17/12) | ✅ Como Figma (17/12) | Figma | **DEV** |
| 9.11 | Volver a «Tributos» en un envío ya pagado (M-07) | No hay pantalla de Tributos después del pago (`16235:36801` es antes de pagar) | El ID de declaración se ve editable (QA 17/12) | El campo aparece vacío y editable (17/12) | Sin definir | **A decidir** si el ID queda de solo lectura después del pago |

## 9a. Modal «Agregar artículo» con fines comerciales · VUCE (`12795:20185`)

Desde D-40 (16/12) el modal de dos pasos con VUCE es solo para envíos con fines comerciales. La evidencia de DEV es de dev2 (01 y 04/12), cuando también se usaba sin fines.

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 2.1 | Estructura de dos pasos, niveles y radio en la posición final | 01 a 07 | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 2.2 | Estado inicial | Ilustración de lupa, «Todavía no hay resultados» y ayuda «Ej.: Remera» | ✅ | ❌ Tiene la ayuda pero no la ilustración (17/12) | Figma | **Prototipo** |
| 2.3 | Ícono junto a «Agregar artículo» | ⓘ | ✅ ⓘ | ❌ «!» (17/12) | Figma | **Prototipo** |
| 2.4 | «Todavía no hay resultados» con sugerencias a la vista | No se muestra | ✅ | ❌ Se muestra debajo de la lista (01/12) | Figma | **Prototipo** |
| 2.5 | Descripción del artículo (paso 2 «Datos del artículo», D-56) | ✅ Primer campo «Descripción del artículo», obligatorio, hasta 100 caracteres. Ayuda: «Describí el artículo con detalle (hasta 100 caracteres). Quien envía es responsable de que la descripción coincida con la posición arancelaria.» Error si queda vacío: «Ingresá la descripción del artículo.» Es el nombre del artículo en la tarjeta, en Gestionar y en los envíos (`14534:32859`, 18/12) | ❌ No lo pide: el nombre del artículo es el texto de VUCE, con guiones («--Remaches») (dev2 04/12) | ✅ Igual a Figma; la tarjeta usa la descripción como nombre (publicado en Vercel, 18/12) | Decisión del usuario del 18/12 (D-56) | **DEV** (sumar el campo y usarlo como nombre del artículo) |
| 2.6 | Paso 2: subtítulo «Datos del artículo» | Sí | ❌ Solo en el rótulo del paso («Paso 2 de 2 · Datos del artículo») | ✅ | Figma | **DEV** |
| 2.7 | Paso 2: ayuda del peso | «Hasta 3 decimales. Ej.: 0.582» | ❌ No | ✅ Sí | Figma, D-17, D-24 | **DEV** |
| 2.8 | «Precio total en dólares» | Con tilde | ❌ «dolares» | ✅ | Figma | **DEV** |
| 2.9 | «Agregar» deshabilitado hasta completar | Sí | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 2.10 | Decimales en los campos y en el detalle | Punto en los campos («0.582»), coma en el detalle («0,600 kg») | ✅ | ✅ | D-24 | — |

## 8. Problemas del ambiente (no son diferencias con Figma)

| N.º | Problema |
|---|---|
| 8.1 | dev2 (04/12): VUCE devuelve una sola sugerencia para «Remera» («Remaches 7318.23.00»), con la marca «IA». |
| 8.2 | dev2 (04/12): texto con error de codificación en VUCE: «Los dem?s» en el último nivel. |
| 8.3 | dev2 (01/12): panel «Analytics Debug» abierto sobre la pantalla. |
| 8.4 | dev2 (04/12): la validación con Zonos fallaba y había que tocar «Siguiente» tres veces para pasar a Paquete. Con D-38, sin fines ya no se validan artículos con Zonos. |
| 8.5 | dev2 (04/12): la validación del CUIT respondía 401 y la sesión volvía a la landing. En QA (17/12) el envío con fines se pudo activar. |
| 8.6 | QA (17/12): las facturas de prueba no coinciden con el CUIT, así que los envíos con fines quedan en «Pagado sin factura E» (reunión 15/12, punto 7.10). |

## Ya no aplica (18/12)

- **1.7** Título de la tarjeta del artículo: se omite; la diferencia («--Remaches») se debe al nombre de la posición arancelaria (decisión del usuario del 18/12).
- **1.30, 1.34, 2.12, 4.6, 5.1, 5.6 y 5.14:** no aplican o no son relevantes (decisión del usuario del 18/12).
- **1.33** Documento con Zonos: depende de cómo se interactúa con los inputs, y Figma es estático.
- **3.3** Rótulo del peso de los artículos: mezcla el estado vacío con el completo; ya se trató en otros puntos.
- **3.9** Medidas máximas: la definición ya está y Figma está bien.
- **4.3** Mapa de sucursales: el mapa no es relevante.

- **1.15** País no disponible (ejemplo Ucrania): se quitó del hub por decisión del usuario. Depende de los servicios y en Figma está solo como ejemplo; no significa que Ucrania no se pueda enviar. El error es muy difícil de reproducir en DEV.

## Ya no aplica (17/12)

- **1.20** Contenido no permitido sin fines comerciales: desde FP-15 (16/12) el bloqueo de Zonos existe solo con fines comerciales y destino con Zonos; la pantalla sin fines `11695:15714` quedó deprecada.
- **1.23** Validación con Zonos al agregar un artículo sin fines: desde D-38, sin fines y con Zonos no se cargan artículos, y sin Zonos no hay validación de Zonos.

## Resumen

| | DEV | Pedir a DEV | Prototipo | Figma | A decidir / verificar |
|---|---|---|---|---|---|
| Declaración sin fines y estados | 5 | — | — | — | 2 |
| Agregar artículo sin fines | — | 2 | — | — | — |
| Paquete y panel de resumen | 5 | — | — | — | — |
| Origen | 2 | 2 | — | — | 2 |
| Destino | — | — | 1 | — | — |
| Mis envíos | — | 3 | — | — | 1 |
| Gestionar sin fines | 7 | 3 | 2 | 2 | 4 |
| Con fines (alta, VUCE y Gestionar) | 6 | 2 | 4 | — | 1 |
| **Total** | **25** | **12** | **7** | **2** | **10** |

94 puntos de diseño (42 coinciden; algunos con una verificación pendiente anotada en «Ajustar») y 6 problemas del ambiente. Cuenta los puntos que piden ajuste en cada lado; un punto puede sumar en más de una columna.

Resuelto desde el 04/12: «Editar» en la tarjeta (prototipo), modal de cambio de categoría (definido), ayudas de Destino y rótulo «País de destino» (definidos por PM-02, PM-03, PM-04 y PM-31), Calle y Altura, servicio fuera del resumen de Destino y un solo «Guardar» (DEV), servicios postales (DEV, PM-09) y fines comerciales sin el error 401 (QA).

Resuelto en DEV desde la auditoría del 10/11: switch v2, leyenda de la declaración, modal de artículo en dos pasos con niveles y «Agregar» deshabilitado, mapa de Origen, «N.º de orden» y datos de ejemplo de Destino, un radio por servicio y el resumen que abre la sección del paso.
