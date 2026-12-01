# Brechas Figma · web DEV · prototipo — Envío internacional sin fines comerciales

**Relevado el 01/12/2026.** Mismo recorrido en las tres fuentes: Uruguay · Regalo · 1 artículo (2 u., USD 10, 0,3 kg) · paquete 30×20×10 cm, 1 kg · sucursal La Plata.

- **Figma:** Mi Correo 2.0, Propuesta 05 (`11695:15086`), sección sin fines comerciales. Capturas en `figma/`.
- **Web DEV:** `/internacional` en el entorno dev2, usuario de prueba. Capturas en `dev/` (d01–d19). Sólo se puede probar sin fines comerciales. No se tocó «Guardar».
- **Prototipo:** `expo-envio-internacional-v2.vercel.app/internacional`. Capturas en `proto/` (p01–p19).
- **Referencia** (orden del proyecto): 1) Figma, 2) definiciones acordadas D-01…D-16, 3) HTML de la PM, 4) AFU/DF sólo como antecedente. Si ninguna fuente define el punto: **A decidir**.
- **Alcance:** alta completa (con estados de error y categoría Documento), Mis envíos y Gestionar sin fines comerciales. Mis envíos y Gestionar **no están implementados en DEV**: ahí se compara Figma con el prototipo.
- **Fuera de alcance:** envíos con fines comerciales (el usuario de prueba de DEV no lo permite) y los casos borde de Gestionar.

Estado de cada lado: ✅ coincide con la referencia · ❌ difiere · — no aplica.

## 1. Paso 1 · Declaración

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 1.1 | Modal «Información a tener en cuenta» al entrar | Se abre solo al elegir Internacional (`14469:65168`) | ❌ No se abre; sólo desde el enlace | ✅ Se abre | Figma | **DEV** |
| 1.2 | Tab «Masivo» | Oculto | ❌ Visible | ✅ Oculto | D-01 | **DEV** |
| 1.3 | Valor inicial de los selects | Placeholder «País de destino» / «Categoría de envío» | ❌ «Seleccione» | ❌ «-» | Figma | **DEV y prototipo** |
| 1.4 | Rango geográfico | «Rango geográfico: **País limítrofe**» | ❌ «Limítrofes» (formulario) y «Países Limítrofes» (resumen), sin negrita | ✅ | D-10 | **DEV** |
| 1.5 | Resumen sin datos | «-» | ❌ «0», «USD 0,00», «0 kg» | ✅ | Figma | **DEV** |
| 1.6 | «Cantidad de artículos» | Cuenta unidades (3 artículos × 3 = 9) | ❌ Cuenta artículos (1) | ✅ Cuenta unidades (2) | Figma | **DEV** |
| 1.7 | Título de la tarjeta del artículo | Descripción del usuario («Remera de algodón») | ❌ Texto de VUCE con guiones («--Remaches») | ✅ «Remera» | Figma | **DEV** |
| 1.8 | Tarjeta: fila «Unidad de medida» | Sí | ❌ No | ✅ Sí | Figma | **DEV** |
| 1.9 | Tarjeta: «Editar» | Sí | ✅ Sí | ❌ No (pendiente conocido) | Figma | **Prototipo** |
| 1.10 | Error al seguir sin la declaración jurada | No hay pantalla de error en Figma | Recuadro rojo con ícono: «Debés aceptar la Declaración Jurada para continuar.» | Recuadro rojo sin ícono: «Tenés que confirmar la declaración jurada.» | FV v0.2 (Error Box); texto sin definir | **A decidir** el texto; después DEV o prototipo |
| 1.11 | Categorías de envío | No se ven en las pantallas | Regalo · Documento · Ayuda familiar | Regalo · Documentos · Ayuda familiar · Muestra comercial | Figma (a verificar) | **A verificar** en Figma |
| 1.12 | Borde del modal informativo | Sin borde | ✅ Sin borde | ❌ Borde azul | Figma | **Prototipo** |
| 1.13 | Switch de fines comerciales | Versión 2 | ✅ | ✅ | Figma | — (resuelto en DEV desde el 10/11) |
| 1.14 | Leyenda de la declaración | Termina en «…punto E.» | ✅ | ✅ | Figma | — (resuelto en DEV) |

## 1b. Paso 1 · Estados de error y categoría Documento

| N.º | Estado | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 1.15 | País no disponible (`11695:15177`, ejemplo Ucrania) | País y rango en rojo; recuadro «El país seleccionado no está disponible para envíos internacionales.»; «Siguiente» habilitado | ❌ Ucrania se acepta: no hay aviso (puede depender de los datos del servicio) | ✅ Igual a Figma, pero deshabilita «Siguiente» | Figma + FV v0.2 (el CTA no se deshabilita) | **DEV** (verificar qué países no están disponibles); **prototipo** (no deshabilitar «Siguiente») |
| 1.16 | Rango geográfico de un país no limítrofe | «Países del resto del mundo» | ❌ «Europa» / «Países de Europa» (rangos del HTML de la PM) | ✅ | D-10 | **DEV** |
| 1.17 | Límite de peso superado (`11739:25379`) | Peso total en rojo; recuadro «Tus artículos declarados superan el límite de peso de 20 kg. Ajustá los pesos ingresados para continuar.» | ✅ Igual (suma un ícono al recuadro) | ❌ «El peso declarado supera el máximo de 20 kg por bulto.»; peso sin rojo; «Siguiente» deshabilitado con «Revisá el peso total.» | Figma + FV v0.2 | **Prototipo** |
| 1.18 | Categoría Documento (`11695:15443`) | Categoría «Documento»; «Agregar documento»; resumen «Cantidad de documentos»; **peso máximo 2 kg** | ❌ Resumen dice «Cantidad de artículos»; peso máximo 20 kg | ❌ Categoría «Documentos»; resumen «Cantidad de artículos»; peso máximo 20 kg | Figma | **DEV y prototipo** |
| 1.19 | Cambiar de categoría con artículos cargados | No definido | Borra los artículos sin avisar | No probado | Sin definir | **A decidir** |
| 1.20 | Contenido no permitido para el destino (`11695:15714`) | Recuadro «El contenido declarado no está permitido para envíos con destino a [país]…» y tarjeta en rojo | No se pudo disparar | Simulado desde el panel (no se probó en esta vuelta) | Figma | **A verificar** |

## 2. Modal «Agregar artículo» (`12795:20185`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 2.1 | Estructura de dos pasos, niveles y radio en la posición final | 01 a 07 | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 2.2 | Estado inicial | Ilustración de lupa, «Todavía no hay resultados» y ayuda «Ej.: Remera» | ✅ | ❌ Sin ilustración ni ayuda | Figma | **Prototipo** |
| 2.3 | Ícono junto a «Agregar artículo» | ⓘ | ✅ ⓘ | ❌ «!» | Figma | **Prototipo** |
| 2.4 | «Todavía no hay resultados» con sugerencias a la vista | No se muestra | ✅ | ❌ Se muestra debajo de la lista | Figma | **Prototipo** |
| 2.5 | Descripción al elegir una sugerencia | Pasa al texto de VUCE (03 · Nivel 1) | ❌ Igual, pero con guiones («--Remaches») | ✅ | Figma | **DEV** (quitar los guiones) |
| 2.6 | Paso 2: subtítulo «Datos del artículo» | Sí | ❌ No | ✅ | Figma | **DEV** |
| 2.7 | Paso 2: ayuda del peso «Hasta 3 decimales…» | Sí | ❌ No | ✅ Sí | Figma | **DEV** |
| 2.8 | «Precio total en dólares» | Con tilde | ❌ «dolares» | ✅ | Figma | **DEV** |
| 2.9 | «Agregar» deshabilitado hasta completar | Sí | ✅ | ✅ | Figma | — (resuelto en DEV) |

## 3. Paso 2 · Paquete (`11695:15272`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 3.1 | Peso aforado en el resumen | Sí (L×A×H/6000) | ❌ No aparece | ✅ | Figma | **DEV** |
| 3.2 | «Medidas frecuentes» y «Guardar medida» | No están en la pantalla por defecto | ✅ No están | ❌ Están | Figma | **A decidir**: quitar del prototipo o sumar a Figma |
| 3.3 | Rótulo del peso de los artículos | «Peso total de artículos declarados» | ❌ «Peso Total de Artículos» | ❌ «Peso total de artículos/documentos declarados» | Figma | **DEV y prototipo** |
| 3.4 | Orden de los bloques | Peso del paquete → peso máximo → peso total | ✅ | ❌ Peso total arriba del peso del paquete | Figma | **Prototipo** |
| 3.5 | «Peso máximo» | Ayuda chica debajo del campo | ❌ Fila de texto normal | ✅ | Figma | **DEV** |
| 3.6 | El resumen abre la sección del paso | Sí | ✅ | ✅ | Figma | — (resuelto en DEV) |

## 4. Paso 3 · Origen (`11695:15612`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 4.1 | Títulos y rótulo del selector | Título «Remitente»; selector «Dirección de devolución» (F-01) | ❌ «Origen» + «Remitente»; selector «Remitente» | ✅ | Figma | **DEV** |
| 4.2 | Nombre del remitente | Dato fijo (texto) | ❌ Campo deshabilitado | ✅ | Figma | **DEV** |
| 4.3 | Mapa de sucursales | Mapa | ✅ Carga | ❌ Recuadro gris (pendiente conocido) | Figma | **Prototipo** |
| 4.4 | Resumen › Origen | Rótulo arriba, valor abajo | ❌ En filas | ✅ Apilado, pero rotula «Remitente» a la dirección | Figma | **DEV**; **prototipo** revisa el rótulo |

## 5. Paso 4 · Destino (`11695:15365`, `16077:36396`)

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 5.1 | Código de país del teléfono | Precargado según el destino (🇺🇾 +598) | ❌ Vacío («-») | ✅ | Figma | **DEV** |
| 5.2 | Ayudas: teléfono, ID fiscal, código postal | «Ej.: 30 12345678», «Ingresá el número fiscal…», «Código postal · Ej.: 11200» | ❌ No están | ✅ | Figma | **DEV** |
| 5.3 | Rótulo del país | «País de destino seleccionado:» | ❌ «País de destino» | ✅ | Figma | **DEV** |
| 5.4 | Rótulo de la línea de dirección | «Línea de dirección 1» | ❌ «Línea 1 de dirección» | ✅ | Figma | **DEV** |
| 5.5 | Servicios postales que se ofrecen | Ejemplo con uno: EMS Documentación, «Hasta 2kg», preseleccionado | EMS Paquetería (preseleccionado), Encomienda Internacional y Pequeño Paquete, con «Hasta X kg» | 4 servicios, sin «Hasta X kg» y sin preselección | Regla sin definir (F-12/F-13) | **A decidir** (negocio) |
| 5.6 | Subtítulo del servicio | «Disponibles según destino y peso declarado» | ❌ «Disponible…» | ✅ | Figma | **DEV** |
| 5.7 | Representación ante Aduana | Casilla «Representación ante Aduana», marcada | ❌ Otra casilla: «Acepto que Correo Argentino realice todos los pasos correspondientes…» | ❌ Casilla correcta, pero desmarcada | Figma | **DEV** (texto); **a confirmar** si arranca marcada |
| 5.8 | Resumen › Destino | País, Ciudad, Dirección | ❌ Suma «Servicio postal» | ✅ | Figma | **DEV** |
| 5.9 | «N.º de orden» y datos de ejemplo precargados | No | ✅ | ✅ | Figma | — (resuelto en DEV) |
| 5.10 | «Guardar» con campos vacíos | Habilitado; valida al presionar (FV v0.2) | Habilitado (no se probó la validación) | Habilitado | FV v0.2 | **A verificar** la validación en DEV |

## 6. Mis envíos (`15876:37121`, todos los estados `16296:37157`)

DEV: **no implementado** (informado por el usuario el 01/12). Se compara Figma con el prototipo.

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 6.1 | Lista única con todos los estados (11 filas: pendiente de declaración, prepagado, pendiente de pago, cotización vencida, pendiente de FE, lista para llevar, caducado) | Sí | No implementado | ✅ Mismas filas, columnas, textos y botón por fila (D-07) | Figma, D-05, D-07 | — |
| 6.2 | Menú de tres puntos abierto | No está dibujado (M-03) | No implementado | Ver detalle · Modificar · Eliminar, según el HTML de la PM | HTML de la PM (Figma no lo define) | **Figma**: dibujar el menú (M-03) |

## 7. Gestionar · sin fines comerciales (sección `16277:42323`)

DEV: **no implementado** (informado por el usuario). Se compara Figma con el prototipo; la referencia suma las definiciones D-02, D-11, D-16 y el relevamiento G-xx.

| N.º | Elemento | Figma | DEV | Prototipo | Referencia | Ajustar |
|---|---|---|---|---|---|---|
| 7.1 | Indicador de pasos | Barra con «1 ID declaración · 2 Pago» | No implementado | Componente «Stepper gestionar» con «Tributos · Pago» | D-02 (Stepper gestionar), G-03 («Tributos»), D-11 (2 pasos) | **Figma**: las pantallas sin fines comerciales todavía usan la barra y el nombre viejo |
| 7.2 | Error «El ID de declaración es incorrecto» | Dice «iconrrecto» (`16279:39788`) | No implementado | Texto corregido (G-14) | G-14 | **Figma**: corregir el tipeo en la sección sin fines comerciales |
| 7.3 | Acordeón «¿Cómo declaro en Zonos?» | Cerrado por defecto; la tabla «Datos para declarar» está fuera del acordeón (`16279:39722`) | No implementado | Abierto por defecto, con pasos, enlaces a tiendas, la tabla adentro y «Ir a Zonos» | Figma (comparar también con la variante desplegada `16279:39755`) | **A verificar** contra la variante desplegada |
| 7.4 | Paso Pago pendiente | Tabla de cotización, Mercado Pago, «Encomienda Internacional $93.800,00 · Tributos nacionales Exento» (D-12) | No implementado | ✅ Mismos montos y estructura | Figma, D-12 | — |
| 7.5 | Pagado: selector de medio de pago | Sigue visible «Seleccioná un medio de pago» (`16279:40088`) | No implementado | Lo oculta (G-11) | G-11 | **Figma**: quitar el selector en el estado pagado |
| 7.6 | Resumen lateral | Incluye «Dirección de destino» | No implementado | Muestra «Destino» (país · ciudad) sin la dirección | Figma | **Prototipo** |
| 7.7 | Éxito · envío listo | «Tu envío está listo para llevar a la sucursal», resumen, «Crear rótulo» y «Volver a Mis envíos» | No implementado | ✅ | Figma, D-03, D-04 | — |
| 7.8 | Verificación de seguridad y Mercado Pago | Modal hCaptcha y réplica de Mercado Pago | No implementado | Réplica presente (no se recorrió: no se completan verificaciones de seguridad, ni simuladas) | Figma | — |
| 7.9 | ID caducado, pago conservado y error al confirmar (D-08, D-09, D-16) | Pantallas `16279:39821`, `16279:40246`, `16279:40207` | No implementado | Implementados según el registro del prototipo (no se verificaron en esta vuelta) | D-08, D-09, D-16 | **A verificar** |

## 8. Problemas del ambiente DEV (no son diferencias con Figma)

| N.º | Problema |
|---|---|
| 8.1 | VUCE devuelve una sola sugerencia para «Remera» («Remaches 7318.23.00»). |
| 8.2 | Texto con error de codificación en VUCE: «Los dem?s». |
| 8.3 | Panel «Analytics Debug» abierto sobre la pantalla. |

## Resumen

| | DEV | Prototipo | Figma | A decidir / verificar |
|---|---|---|---|---|
| Declaración y estados de error | 11 | 6 | — | 4 |
| Agregar artículo | 4 | 3 | — | — |
| Paquete | 3 | 2 | — | 1 |
| Origen | 3 | 2 | — | — |
| Destino | 7 | 1 | — | 3 |
| Mis envíos | No implementado | — | 1 | — |
| Gestionar sin fines | No implementado | 1 | 3 | 2 |
| **Total** | **28** | **15** | **4** | **10** |

Resuelto en DEV desde la auditoría del 10/11: switch v2, leyenda de la declaración, modal de artículo en dos pasos con niveles y «Agregar» deshabilitado, mapa de Origen, «N.º de orden» y datos de ejemplo de Destino, un radio por servicio y el resumen que abre la sección del paso.
