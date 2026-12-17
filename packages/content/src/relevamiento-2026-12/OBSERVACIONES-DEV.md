# Relevamiento web DEV · envío internacional (01/12, 04/12 y 17/12/2026)

- **Entorno:** `/internacional` en el entorno dev2 (usuario de prueba). Sólo envíos **sin fines comerciales** (limitación del usuario de prueba).
- **Datos de prueba:** Uruguay · Regalo · 1 artículo (2 u., USD 10, 0,3 kg) · paquete 30×20×10 cm, 1 kg · sucursal La Plata.
- **No se tocó «Guardar»** (crearía un envío en DEV). Sin eso no se puede ver Mis envíos ni Gestionar en DEV.
- Capturas en `dev/` (d01–d19). El panel «Analytics Debug» de DEV se cerró antes de cada captura.

## Paso 1 · Declaración

| # | Observación en DEV | Antes (10/11) |
|---|---|---|
| D1 | El modal «Información a tener en cuenta» **no** se abre al entrar (sí desde el enlace). Contenido del modal igual a Figma. | DEC-01, sigue |
| D2 | Sigue el tab «Masivo» (D-01: fuera de alcance, no se muestra). | — |
| D3 | Switch de fines comerciales en versión 2 (etiqueta arriba, interruptor con «No»). | DEC-03, **resuelto** |
| D4 | Leyenda de la declaración sin el párrafo extra. | DEC-05, **resuelto** |
| D5 | Rango geográfico: «Rango geográfico: Limítrofes» (formulario) y «Países Limítrofes» (resumen), sin negrita. Figma/D-10: «País limítrofe». | DEC-09, cambió el texto |
| D6 | Selects con «Seleccione» como valor inicial. | — |
| D7 | Resumen vacío con «0», «USD 0,00», «0 kg». | RES-04, sigue |
| D8 | Tarjeta del artículo sin «Unidad de medida». | DEC-10, sigue |
| D9 | La tarjeta del artículo y la descripción muestran el texto de VUCE («--Remaches»), con guiones; se pisa lo que escribió el usuario. | ART-03, sigue |
| D10 | «Siguiente» habilitado sin la declaración jurada; al tocarlo, recuadro rojo «Debés aceptar la Declaración Jurada para continuar.». | Revisar contra FV |

## Modal «Agregar artículo»

| # | Observación en DEV | Antes (10/11) |
|---|---|---|
| A1 | Dos pasos con mini stepper, sugerencias con marca IA, niveles con volver y radios en la posición final. | ART-01/ART-02, **resueltos** |
| A2 | «Agregar» deshabilitado hasta completar los datos. | ART-04, **resuelto** |
| A3 | «Precio total en dolares» sin tilde. | — |
| A4 (ambiente) | VUCE devuelve una sola sugerencia para «Remera» («Remaches 7318.23.00») y un texto con error de codificación («Los dem?s»). | AMB-05 (otro caso) |

## Paso 2 · Paquete

| # | Observación en DEV | Antes (10/11) |
|---|---|---|
| P1 | No hay selector de producto (Figma: «Productos» con Pequeño paquete / Encomienda / Mercadería EMS). | Cambió |
| P2 | No hay peso aforado ni en el formulario ni en el resumen. | PAQ-01/RES-02, empeoró |
| P3 | Sin «Guardar medida». | PAQ-02, cambió |
| P4 | Rótulo «Peso Total de Artículos» (mayúsculas). | PAQ-03, sigue |
| P5 | El resumen abre la sección Paquete en este paso. | RES-01, **resuelto en parte** |

## Paso 3 · Origen

| # | Observación en DEV | Antes (10/11) |
|---|---|---|
| O1 | Encabezados «Origen» y «Remitente» y selector «Remitente». Figma (F-01): título «Remitente» y selector «Dirección de devolución». | ORI-01, sigue |
| O2 | El nombre es un campo deshabilitado; en Figma es un dato fijo. | — |
| O3 | El mapa carga (Leaflet + IGN). | AMB-02, **resuelto** |
| O4 | Resumen de Origen en filas (rótulo y valor en la misma línea). | RES-03, sigue |

## Paso 4 · Destino

| # | Observación en DEV | Antes (10/11) |
|---|---|---|
| T1 | Sin «N.º de orden» ni datos de ejemplo precargados. | DES-02 / AMB-03, **resueltos** |
| T2 | Código de país vacío («-»); Figma lo precarga según el país. | DES-03, cambió |
| T3 | «Guardar» habilitado con los obligatorios vacíos. | AMB-06, sigue |
| T4 | Servicios: EMS Paquetería, Encomienda Internacional y Pequeño Paquete, un radio por tarjeta; «Disponible según destino y peso declarado». | DES-06 **resuelto**; comparar opciones con Figma |
| T5 | Casilla «Acepto que Correo Argentino realice todos los pasos correspondientes…». Comparar con Figma (representación ante Aduana). | — |
| T6 | Resumen › Destino con la fila «Servicio postal». | RES-08, sigue |

## Vuelta del 04/12/2026 · usuario empresa (con CUIT)

Capturas e01–e21. Mismo recorrido sin fines comerciales; en Origen se ocultan el nombre y la dirección de la cuenta.

| # | Observación en DEV | Respecto del 01/12 |
|---|---|---|
| E1 | El modal «Información a tener en cuenta» se abre al entrar. | **Resuelto** (1.1) |
| E2 | No aparece el tab «Masivo». | **Resuelto** con este usuario; verificar con consumidor final (1.2) |
| E3 | El modal informativo no tiene el aviso del límite de USD 5.000 (D-37, 04/12). | Nuevo (1.21) |
| E4 | Al activar «Envío con fines comerciales», la validación del CUIT responde 401 y la app vuelve a la landing; se pierde lo cargado. Probado cuatro veces, con y sin país elegido. | Nuevo (1.22, 8.5): bloquea el relevamiento con fines comerciales |
| E5 | Al agregar el artículo: «No pudimos validar el artículo con Zonos. Podés reintentar al continuar.»; al tocar «Siguiente»: «No pudimos validar el contenido con Zonos…». Pasa al tercer intento. | Nuevo (1.23, 8.4) |
| E6 | VUCE: la sugerencia lleva la marca «IA»; el nivel intermedio ya dice «Los demás», el último sigue con «Los dem?s». | 8.1 y 8.2, siguen |
| E7 | Los campos usan punto decimal («10.00», «0.3») y el detalle coma («0,600 kg»), como pide D-24. | Coincide (2.10) |
| E8 | Siguen sin cambios: selects con «Seleccione», «Limítrofes», resumen con ceros, cantidad de artículos = 1, tarjeta «--Remaches» sin «Unidad de medida», sin ayudas de peso, «dolares», Paquete sin peso aforado, títulos de Origen, Destino sin código de país, sin ayudas y con «Línea 1 de dirección». | Siguen |
| E9 | «Provincia / estado» es una lista con 5 departamentos de Uruguay que muestra «Canelones» sin que esté elegido: al guardar pide la provincia, y «Ciudad» queda deshabilitada hasta elegir otro. | Nuevo (5.11) |
| E10 | «Guardar» con campos vacíos valida: error debajo de cada campo y recuadro rojo «Debés aceptar que Correo Argentino realice todos los pasos del servicio de entrega para continuar.» | Resuelve lo pendiente de 5.10; difiere del texto de D-23 |

## Vuelta del 17/12/2026 · ambiente QA, cuenta empresa de prueba

Capturas q17-01 a q17-19 (no hay q17-09). Destinos España y Estados Unidos (con Zonos) y Andorra, Brasil, Chile y Camboya (sin Zonos). No se guardó ningún envío, no se pagó, no se creó rótulo, no se usó Arrepentimiento ni se finalizó ninguna factura. Se difuminaron el remitente, los destinatarios de Mis envíos y los datos personales del modal de detalle. La captura de Origen no se guardó porque muestra datos de la cuenta. Fuente: `Envio internacional CLAUDE/documentation/relevamiento-qa-2026-12-17/`.

### Alta

| # | Observación en QA | Matriz |
|---|---|---|
| Q1 | Con Zonos y sin fines (España, Regalo y Ayuda familiar): estado vacío «El contenido se declara en Zonos», sin «Agregar artículo», y casilla sin marcar. Documento: ícono de documento y casilla «exclusivamente documentos…». | 1.30, 1.32, 1.33: coinciden |
| Q2 | Sin marcar la casilla: «Debés confirmar que declararás el contenido en Zonos para continuar.» Figma: «Tenés que confirmar que vas a declarar el contenido en Zonos.» | 1.31 |
| Q3 | Resumen con Zonos con ceros («0», «USD 0,00», «0,000 kg») en lugar de «Contenido: Se declara en Zonos» (PM-20). | 1.34 (R-04) |
| Q4 | Rango geográfico de España: «Europa» en el formulario y «Países de Europa» en el resumen. Estados Unidos: «Resto de América» / «Países del resto de América». | 1.16 |
| Q5 | Paquete con Zonos muestra «Peso Total de Artículos 0,000 kg»; sigue sin la ayuda del peso y con «Peso máximo» como fila normal. | 3.3, 3.5, 3.7, 3.8 (R-05) |
| Q6 | Destino: código de país vacío; Provincia / estado es una lista («Seleccione») y Ciudad queda deshabilitada; Calle y Altura; sin ayudas; «País de destino»; un solo «Guardar»; resumen País de destino · Ciudad · Dirección en filas. | 5.1, 5.11, 5.13; resueltos 5.2, 5.3, 5.4, 5.8, 5.12 |
| Q7 | Con fines (España): «Venta de mercadería» bloqueada, «Derechos de exportación», casilla de ARCA y «Siguiente» deshabilitado hasta marcarla. El interruptor ya no da 401. | 9.1 a 9.4, 1.22 |

### Mis envíos y Gestionar (implementados en QA)

| # | Observación en QA | Matriz |
|---|---|---|
| Q8 | Tabla con las columnas de Figma. Estados vistos: Pendiente de pago, Pagado sin factura E, Validando Factura E (ARCA) y Lista para llevar. Los demás no tienen ejemplos en la cuenta (M-08). | 6.1 |
| Q9 | Menú de la fila: Ver detalle · Modificar · Arrepentimiento · **Eliminar** (D-48 lo quita). | 6.2 |
| Q10 | «Pagado sin factura E» con la factura escrita: la columna muestra el número y el estado no cambia (M-09). | 6.3 |
| Q11 | Modal «Ver detalle» con bloque Envío, Origen, Destino y Datos del paquete; Figma (PM-26) tiene otro contenido (M-01). | 6.4 |
| Q12 | Fila en «Validando Factura E (ARCA)» con «Gestionar» (PM-27: «Ver detalle»). | 6.5 |
| Q13 | Gestionar repite Destinatario, Destino y Estado en el encabezado y pone «Volver a mis envíos» arriba del título (PM-13). | 7.12 |
| Q14 | Sin Zonos y sin fines: un único nodo «Pago» sobre una línea (D-38: sin stepper). | 7.10 |
| Q15 | Pago: «Ítems cotizados: 4» (D-43 lo quita); desglose sin «Costo de no representación» ni cotización del dólar (M-03, M-04). Resumen lateral con «Destino» en vez de «Dirección de destino». | 7.14, 7.4, 7.6 |
| Q16 | Envío Documento: categoría «Documentos» en plural y «Artículos 3 unidades» en el resumen (M-05). | 7.11 |
| Q17 | Tributos: acordeón «¿Cómo declaro en Zonos?» abierto por defecto y arriba de la tabla. | 7.3 |
| Q18 | Con fines: Tributos · Pago · Factura E (con Zonos) y Pago · Factura E (sin Zonos); pantalla de Factura E igual a Figma. | 9.7 a 9.9 |
| Q19 | Volver a «Pago» desde Factura E en un envío pagado: «No pudimos cotizar el envío. Intentá de nuevo.» (M-06). Volver a «Tributos»: el ID se ve editable (M-07). | 9.10, 9.11 |
| Q20 | Espera «Validando Factura E con ARCA…» con título «Gestionar» y botones «Volver a Mis envíos» / «Actualizar estado» (PM-11 la define distinta, M-02). | 7.13 |

## Pendiente

- Relevar en QA lo que no se vio el 17/12: Origen (sin guardar la captura con datos de la cuenta), el aviso del límite de USD 5.000 (1.21), los avisos de Zonos con fines (9.5), los estados de Mis envíos sin ejemplos (6.1) y lo que pasa después de «Guardar» con Zonos.
- Verificar el tab «Masivo» con el usuario consumidor final y los modales de cuenta sin CUIT o sin ARCA (1.22).
