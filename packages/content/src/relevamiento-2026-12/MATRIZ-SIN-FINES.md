# Brechas Figma · web DEV · prototipo — Envío internacional sin fines comerciales

**Relevado el 01/12/2026 y actualizado el 04/12/2026.** Mismo recorrido en las tres fuentes: Uruguay · Regalo · 1 artículo (2 u., USD 10, 0,3 kg) · paquete 30×20×10 cm, 1 kg · sucursal La Plata.

- **Figma:** Mi Correo 2.0, Propuesta 05 (`11695:15086`). Capturas en `figma/` (f01–f18, f20–f22, f30–f36).
- **Web DEV:** `/internacional` en el entorno dev2. Capturas en `dev/`: d01–d23 del 01/12 (usuario consumidor final) y e01–e21 del 04/12 (usuario empresa, con CUIT). No se tocó «Guardar» con datos completos. En Origen se ocultan el nombre y la dirección de la cuenta.
- **Prototipo:** `expo-envio-internacional-v2.vercel.app/internacional`. Capturas en `proto/`: p01–p34 del 01/12 y q01–q06 del 04/12. El 04/12 se volvieron a mirar en pantalla los puntos 1.1, 1.12, 1.21, 1.22, 1.24, 5.5, 5.7 y 5.10; el resto del prototipo es del 01/12 o del registro de cambios (se indica).
- **Referencia** (orden del proyecto desde D-34, 03/12): 1) Figma, 2) definiciones acordadas D-01…D-37 (ALINEACION-FIGMA-PROTO.md §6), 3) prototipo y ambiente DEV. El HTML de la PM ya no se usa como referencia. Si ninguna fuente define el punto: **A decidir**.
- **Alcance:** alta completa (con estados de error y categoría Documento), Mis envíos y Gestionar sin fines comerciales. Mis envíos y Gestionar **no están implementados en DEV**: ahí se compara Figma con el prototipo.
- **Con fines comerciales: bloqueado en DEV** (04/12). Con el usuario empresa, al activar el interruptor la validación del CUIT responde 401 y la app vuelve a la landing (puntos 1.22 y 8.5).
- **Responsive:** esta matriz compara escritorio. El prototipo se alineó con Figma responsive v1.9 (D-36, 03/12). Por decisión del usuario quedaron sin alinear: la botonera de Paquete y Origen (no entra en 375 px), el visor PDF (más ancho que la pantalla), los botones del modal Arrepentimiento (siguen lado a lado) e «Ingresar un cupón» en Mercado Pago.

Estado de cada lado: ✅ coincide con la referencia · ❌ difiere · — no aplica.

## 1. Paso 1 · Declaración

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 1.1 | Modal «Información a tener en cuenta» al entrar | Se abre solo al elegir Internacional (`14469:65546`) | ✅ Se abre al entrar (04/12; el 01/12 no se abría) | ✅ Se abre | Figma | — (resuelto en DEV el 04/12) |
| 1.2 | Tab «Masivo» | Oculto | ✅ Oculto con el usuario empresa (04/12); el 01/12 se veía con el usuario consumidor final | ✅ Oculto | D-01 | **A verificar** en DEV con el usuario consumidor final |
| 1.3 | Valor inicial de los selects | Placeholder «País de destino» / «Categoría de envío» | ❌ «Seleccione» | ❌ «-» | Figma | **DEV y prototipo** |
| 1.4 | Rango geográfico | «Rango geográfico: **País limítrofe**» | ❌ «Limítrofes» (formulario) y «Países Limítrofes» (resumen), sin negrita | ✅ | D-10 | **DEV** |
| 1.5 | Resumen sin datos | «-» | ❌ «0», «USD 0,00», «0,000 kg» | ✅ | Figma | **DEV** |
| 1.6 | «Cantidad de artículos» | Cuenta unidades (3 artículos × 3 = 9) | ❌ Cuenta artículos (1) | ✅ Cuenta unidades (2) | Figma | **DEV** |
| 1.7 | Título de la tarjeta del artículo | Descripción del usuario («Remera de algodón») | ❌ Texto de VUCE con guiones («--Remaches») | ✅ «Remera» | Figma | **DEV** |
| 1.8 | Tarjeta: fila «Unidad de medida» | Sí | ❌ No | ✅ Sí | Figma | **DEV** |
| 1.9 | Tarjeta: «Editar» | Sí | ✅ Sí | ❌ No (pendiente conocido, 01/12) | Figma | **Prototipo** |
| 1.10 | Error al seguir sin la declaración jurada | No hay pantalla de error en Figma | Recuadro rojo con ícono: «Debés aceptar la Declaración Jurada para continuar.» (01/12) | Recuadro rojo sin ícono: «Tenés que confirmar la declaración jurada.» (01/12) | FV v0.2 (Error Box); texto sin definir | **A decidir** el texto; después DEV o prototipo |
| 1.11 | Categorías de envío | No se ven en las pantallas | ✅ Regalo · Documento · Ayuda familiar | ✅ Regalo · Documentos · Ayuda familiar, sin «Muestra comercial» | D-25 | — (el rótulo «Documentos» sigue en 1.18) |
| 1.12 | Borde del modal informativo | Sin borde | ✅ Sin borde | ❌ Borde azul (04/12) | Figma | **Prototipo** |
| 1.13 | Switch de fines comerciales | Versión 2 | ✅ | ✅ | Figma | — (resuelto en DEV desde el 10/11) |
| 1.14 | Leyenda de la declaración | Termina en «…punto E.» | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 1.21 | Aviso del límite de USD 5.000 en «Información a tener en cuenta» (D-37, 04/12) | Primer párrafo: «Tené en cuenta que los envíos sin fines comerciales tienen un límite de USD 5.000 mensuales por remitente (Decreto 604/2026, art. 2)…» (`14469:65546`) | ❌ No lo tiene: el modal arranca en «También revisá y controlá aquí si:» | ✅ Igual a Figma | Figma, D-37 | **DEV** |
| 1.22 | Activar «Envío con fines comerciales» con una cuenta empresa (D-27) | CUIT validado en ARCA: se activa. Sin validar: modal «Inscripción en ARCA requerida» (`11695:15657`). Consumidor final: modal «Cuenta con CUIT requerida» (`11695:15656`) | ❌ El interruptor valida el CUIT, el servicio responde 401 y la app vuelve a la landing: se pierde lo cargado y no hay ningún aviso | ✅ «Validando CUIT en ARCA…» y después se activa o abre el modal | Figma, D-27 | **DEV** (ver también 8.5) |
| 1.24 | Aviso del límite de USD 5.000 en el modal con fines comerciales (D-37, 04/12) | Párrafo final, después de la lista de «(hacé click acá)», con el mismo texto literal (`14459:54298`) | No se puede relevar: con fines comerciales está bloqueado (1.22) | ✅ Igual a Figma (04/12) | Figma, D-37 | **A verificar** en DEV cuando se destrabe 1.22 |

## 1b. Paso 1 · Estados de error y categoría Documento

| N.º | Estado | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 1.15 | País no disponible (`11695:15177`, ejemplo Ucrania) | País y rango en rojo; recuadro «El país seleccionado no está disponible para envíos internacionales.»; «Siguiente» habilitado | ❌ Ucrania se acepta: no hay aviso (puede depender de los datos del servicio) | ✅ Igual a Figma, pero deshabilita «Siguiente» | Figma + FV v0.2 (el CTA no se deshabilita) | **DEV** (verificar qué países no están disponibles); **prototipo** (no deshabilitar «Siguiente») |
| 1.16 | Rango geográfico de un país no limítrofe | «Países del resto del mundo» | ❌ «Europa» / «Países de Europa» | ✅ | D-10 | **DEV** |
| 1.17 | Límite de peso superado (`11739:25379`) | Peso total en rojo; recuadro «Tus artículos declarados superan el límite de peso de 20 kg. Ajustá los pesos ingresados para continuar.» | ✅ Igual (suma un ícono al recuadro) | ❌ «El peso declarado supera el máximo de 20 kg por bulto.»; peso sin rojo; «Siguiente» deshabilitado con «Revisá el peso total.» | Figma + FV v0.2 | **Prototipo** |
| 1.18 | Categoría Documento (`11695:15443`) | Categoría «Documento»; «Agregar documento»; resumen «Cantidad de documentos»; **peso máximo 2 kg** | ❌ Resumen dice «Cantidad de artículos»; peso máximo 20 kg | ❌ Categoría «Documentos»; peso máximo 20 kg (01/12) | Figma, D-25 (EMS Documentación, 2 kg) | **DEV y prototipo** |
| 1.19 | Cambiar de categoría con artículos cargados | No definido | Borra los artículos sin avisar | No probado | Sin definir | **A decidir** |
| 1.20 | Contenido no permitido para el destino (`11695:15714`) | Recuadro «El contenido declarado no está permitido para envíos con destino a [país]…» y tarjeta en rojo | No se pudo disparar | Simulado desde el panel (no se probó) | Figma | **A verificar** |
| 1.23 | Validación del contenido con Zonos (04/12) | No hay pantalla en Figma | Al agregar el artículo: «No pudimos validar el artículo con Zonos. Podés reintentar al continuar.»; al tocar «Siguiente»: «No pudimos validar el contenido con Zonos. Revisá la conexión e intentá de nuevo.» Pasa al tercer intento | No valida con Zonos en el alta | Sin definir | **A decidir**: si el alta valida con Zonos, sumar el estado a Figma y al prototipo (la falla en sí es del ambiente, 8.4) |

## 2. Modal «Agregar artículo» (`12795:20185`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 2.1 | Estructura de dos pasos, niveles y radio en la posición final | 01 a 07 | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 2.2 | Estado inicial | Ilustración de lupa, «Todavía no hay resultados» y ayuda «Ej.: Remera» | ✅ | ❌ Sin ilustración ni ayuda (01/12) | Figma | **Prototipo** |
| 2.3 | Ícono junto a «Agregar artículo» | ⓘ | ✅ ⓘ | ❌ «!» (01/12) | Figma | **Prototipo** |
| 2.4 | «Todavía no hay resultados» con sugerencias a la vista | No se muestra | ✅ | ❌ Se muestra debajo de la lista (01/12) | Figma | **Prototipo** |
| 2.5 | Descripción al elegir una sugerencia | Pasa al texto de VUCE (03 · Nivel 1) | ❌ Igual, pero con guiones («--Remaches») | ✅ | Figma | **DEV** (quitar los guiones) |
| 2.6 | Paso 2: subtítulo «Datos del artículo» | Sí | ❌ Sólo en el rótulo del paso («Paso 2 de 2 · Datos del artículo») | ✅ | Figma | **DEV** |
| 2.7 | Paso 2: ayuda del peso | «Hasta 3 decimales. Ej.: 0.582» | ❌ No | ✅ Sí | Figma, D-17, D-24 | **DEV** |
| 2.8 | «Precio total en dólares» | Con tilde | ❌ «dolares» | ✅ | Figma | **DEV** |
| 2.9 | «Agregar» deshabilitado hasta completar | Sí | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 2.10 | Decimales en los campos y en el detalle | Punto en los campos («0.582»), coma en el detalle («0,600 kg») | ✅ «10.00» y «0.3» en los campos; «USD 10,00» y «0,600 kg» en la tarjeta | ✅ | D-24 | — |

## 3. Paso 2 · Paquete (`11695:15272`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 3.1 | Peso aforado en el resumen | Sí (L×A×H/6000) | ❌ No aparece | ✅ | Figma | **DEV** |
| 3.2 | «Medidas frecuentes» y «Guardar medida» | No están en la pantalla por defecto | ✅ No están | ❌ Están | Figma | **A decidir**: quitar del prototipo o sumar a Figma |
| 3.3 | Rótulo del peso de los artículos | «Peso total de artículos declarados» | ❌ «Peso Total de Artículos» | ❌ «Peso total de artículos/documentos declarados» | Figma | **DEV y prototipo** |
| 3.4 | Orden de los bloques | Peso del paquete → peso máximo → peso total | ✅ | ❌ Peso total arriba del peso del paquete (01/12) | Figma | **Prototipo** |
| 3.5 | «Peso máximo» | Ayuda chica debajo del campo | ❌ Fila de texto normal | ✅ | Figma | **DEV** |
| 3.6 | El resumen abre la sección del paso | Sí | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 3.7 | Ayuda del peso del paquete | «Hasta 3 decimales. Ej.: 3.200» | ❌ No | ✅ | Figma, D-17 | **DEV** |

## 4. Paso 3 · Origen (`11695:15612`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 4.1 | Títulos y rótulo del selector | Título «Remitente»; selector «Dirección de devolución» (F-01) | ❌ «Origen» + «Remitente»; selector «Remitente» | ✅ | Figma | **DEV** |
| 4.2 | Nombre del remitente | Dato fijo (texto) | ❌ Campo deshabilitado (también con el usuario empresa) | ✅ | Figma | **DEV** |
| 4.3 | Mapa de sucursales | Mapa | ✅ Carga | ❌ Recuadro gris (pendiente conocido, 01/12) | Figma | **Prototipo** |
| 4.4 | Resumen › Origen | Rótulo arriba, valor abajo | ❌ En filas | ✅ Apilado, pero rotula «Remitente» a la dirección | Figma | **DEV**; **prototipo** revisa el rótulo |

## 5. Paso 4 · Destino (`11695:15365`, `16077:36396`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 5.1 | Código de país del teléfono | Precargado según el destino (🇺🇾 +598) | ❌ Vacío («-») | ✅ | Figma | **DEV** |
| 5.2 | Ayudas: teléfono, ID fiscal, código postal | «Ej.: 30 12345678», «Ingresá el número fiscal…», «Código postal · Ej.: 11200» | ❌ No están | ✅ | Figma | **DEV** |
| 5.3 | Rótulo del país | «País de destino seleccionado:» | ❌ «País de destino» | ✅ | Figma | **DEV** |
| 5.4 | Rótulo de la línea de dirección | «Línea de dirección 1» | ❌ «Línea 1 de dirección» | ✅ | Figma | **DEV** |
| 5.5 | Servicios postales que se ofrecen | Sólo los que admiten la categoría, el peso y las medidas, con «Hasta X kg» (D-25) | ✅ EMS Paquetería (preseleccionado), Encomienda Internacional y Pequeño Paquete, con «Hasta X kg»: los tres admiten 1 kg y 30×20×10 | ❌ Filtra según D-25, pero no muestra «Hasta X kg» | Figma, D-25 | **Prototipo** (sumar «Hasta X kg») |
| 5.6 | Subtítulo del servicio | «Disponibles según destino y peso declarado» | ❌ «Disponible…» | ✅ | Figma | **DEV** |
| 5.7 | Representación ante Aduana | Casilla «Representación ante Aduana» con su texto; es obligatoria | ❌ Otra casilla: «Acepto que Correo Argentino realice todos los pasos correspondientes…» | ✅ Casilla y texto correctos (la maqueta la marca al autocompletar) | Figma, D-23, D-28 | **DEV** |
| 5.8 | Resumen › Destino | País, Ciudad, Dirección | ❌ Suma «Servicio postal» | ✅ | Figma | **DEV** |
| 5.9 | «N.º de orden» y datos de ejemplo precargados | No | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 5.10 | «Guardar» sin aceptar la representación (D-23) | Error Box al final del formulario: «Aceptá la representación ante Aduana para continuar.» (`16371:39823`) | ❌ Valida al presionar, pero el recuadro dice «Debés aceptar que Correo Argentino realice todos los pasos del servicio de entrega para continuar.»; además marca cada campo vacío | ✅ Igual a Figma | Figma, D-23 | **DEV** (texto); **a verificar** si los errores por campo van (FV-12) |
| 5.11 | Provincia / estado y Ciudad (04/12) | Campos de texto | ❌ Lista con 5 departamentos de Uruguay que muestra «Canelones» sin que esté elegido: al guardar pide «Ingresá la provincia / estado» y «Ciudad» queda deshabilitada hasta elegir otro | ✅ Campos de texto | Figma | **DEV** (corregir la preselección); **a decidir** si se usa una lista |

## 6. Mis envíos (`15876:37121`, todos los estados `16296:37157`)

DEV: **no implementado** (informado por el usuario el 01/12). Se compara Figma con el prototipo.

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 6.1 | Lista única con todos los estados (11 filas: pendiente de declaración, prepagado, pendiente de pago, cotización vencida, pendiente de FE, lista para llevar, caducado) | Sí | No implementado | ✅ Mismas filas, columnas, textos y botón por fila (D-07) | Figma, D-05, D-07 | — |
| 6.2 | Menú de tres puntos abierto | Dibujado: Ver detalle · Modificar · Arrepentimiento · Eliminar (`16409:38337`) | No implementado | ✅ Mismo menú, con «Arrepentimiento» (según el registro del prototipo, D-29) | Figma, D-29 | — (resuelto en Figma el 03/12) |

## 7. Gestionar · sin fines comerciales (sección `16277:42323`)

DEV: **no implementado** (informado por el usuario). Se compara Figma con el prototipo; la referencia suma las definiciones D-02, D-11, D-16, D-32, D-35 y el relevamiento G-xx.

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 7.1 | Indicador de pasos | Stepper segmentado «Tributos · 2 Pago»: al primer paso le falta el «1» | No implementado | Stepper segmentado «1 Tributos · 2 Pago» (según D-32) | D-32 | **Figma**: sumar el «1» a «Tributos» (detalle) |
| 7.2 | Error «El ID de declaración es incorrecto» | Dice «iconrrecto» (`16279:39788`, sigue el 04/12) | No implementado | Texto corregido (G-14) | G-14 | **Figma**: corregir el tipeo en la sección sin fines comerciales |
| 7.3 | Acordeón «¿Cómo declaro en Zonos?» | Cerrado por defecto; la tabla «Datos para declarar en Zonos» está fuera del acordeón (`16279:39722`) | No implementado | Abierto por defecto, con pasos, enlaces a tiendas, la tabla adentro y «Ir a Zonos» (01/12) | Figma (comparar también con la variante desplegada `16279:39755`) | **A verificar** contra la variante desplegada |
| 7.4 | Paso Pago pendiente | Tabla de cotización, Mercado Pago, «Encomienda Internacional $93.800,00 · Derechos de exportación Exento» (D-30) | No implementado | ✅ Mismos montos y estructura (01/12) | Figma, D-12, D-30 | — |
| 7.5 | Pagado: medio de pago | Visible y deshabilitado («Mercado Pago» en gris, `16279:40088`); D-35 usa el mismo criterio con el ID caducado | No implementado | Lo ocultaba (G-11) el 01/12 | Figma, D-35 | **A decidir**: ocultarlo (G-11) o mostrarlo deshabilitado (Figma) |
| 7.6 | Resumen lateral | Incluye «Dirección de destino» | No implementado | ❌ Muestra «Destino» (país · ciudad) sin la dirección | Figma | **Prototipo** |
| 7.7 | Éxito · envío listo | «Tu envío está listo para llevar a la sucursal», resumen, «Crear rótulo» y «Volver a Mis envíos» | No implementado | ✅ | Figma, D-03, D-04 | — |
| 7.8 | Verificación de seguridad y Mercado Pago | Modal hCaptcha y réplica de Mercado Pago | No implementado | Réplica presente (no se recorrió: no se completan verificaciones de seguridad, ni simuladas) | Figma | — |
| 7.9 | ID caducado, pago conservado y error al confirmar (D-08, D-09, D-16, D-35) | Pantallas `16279:39821`, `16279:40246`, `16279:40207` | No implementado | Implementados según el registro del prototipo (no se verificaron en pantalla) | D-08, D-09, D-16, D-35 | **A verificar** |

## 8. Problemas del ambiente DEV (no son diferencias con Figma)

| N.º | Problema |
|---|---|
| 8.1 | VUCE devuelve una sola sugerencia para «Remera» («Remaches 7318.23.00»), ahora con la marca «IA». |
| 8.2 | Texto con error de codificación en VUCE: «Los dem?s» en el último nivel (el nivel anterior ya dice «Los demás»). |
| 8.3 | Panel «Analytics Debug» abierto sobre la pantalla. |
| 8.4 | La validación con Zonos falla: hay que tocar «Siguiente» tres veces para pasar a Paquete (04/12). |
| 8.5 | La validación del CUIT responde 401 con el usuario empresa y la sesión vuelve a la landing: no se puede probar el envío con fines comerciales (04/12). |

## Resumen

| | DEV | Prototipo | Figma | A decidir / verificar |
|---|---|---|---|---|
| Declaración y estados de error | 11 | 6 | — | 6 |
| Agregar artículo | 4 | 3 | — | — |
| Paquete | 4 | 2 | — | 1 |
| Origen | 3 | 2 | — | — |
| Destino | 9 | 1 | — | 2 |
| Mis envíos | No implementado | — | — | — |
| Gestionar sin fines | No implementado | 1 | 2 | 3 |
| **Total** | **31** | **15** | **2** | **12** |

Cuenta los puntos que piden ajuste en cada lado; un punto puede sumar en más de una columna.

Resuelto desde el 01/12: modal informativo al entrar (DEV), tab «Masivo» oculto (DEV, a verificar con consumidor final), «Muestra comercial» quitada (prototipo, D-25), menú de tres puntos de Mis envíos (Figma, D-29), stepper segmentado de Gestionar (Figma, D-32), servicios postales definidos por D-25 y representación ante Aduana definida por D-23.

Resuelto en DEV desde la auditoría del 10/11: switch v2, leyenda de la declaración, modal de artículo en dos pasos con niveles y «Agregar» deshabilitado, mapa de Origen, «N.º de orden» y datos de ejemplo de Destino, un radio por servicio y el resumen que abre la sección del paso.
