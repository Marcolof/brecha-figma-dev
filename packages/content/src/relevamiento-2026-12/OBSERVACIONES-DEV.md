# Relevamiento web DEV · sin fines comerciales (01/12/2026)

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

## Pendiente

- **Mis envíos y Gestionar: todavía no están implementados en DEV** (informado por el usuario, 01/12). Se relevan cuando estén; la columna DEV queda «No implementado».
- Con fines comerciales: bloqueado por la validación del CUIT (E4). Se releva cuando DEV la resuelva; incluye verificar el aviso del límite de USD 5.000 en el modal con fines comerciales (1.24, D-37).
- Verificar el tab «Masivo» con el usuario consumidor final.
