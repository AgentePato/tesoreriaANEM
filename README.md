# Tesorería ANEM · Controlador de gastos

Web para consultar y actualizar el presupuesto y lo ejecutado de la ANEM.

## Qué hay en el repositorio

| Archivo | Qué es |
|---|---|
| `index.html` | La página. |
| `datos.js` | **Todos los datos** (partidas, líneas, desgloses y pendientes). Es lo único que cambia al actualizar. |
| `assets/app.js` | La lógica: cálculos, vistas y edición. |
| `assets/estilo.css` | El aspecto (colores del Manual de Identidad ANEM). |

## Publicarla con GitHub Pages

1. En el repositorio: **Settings › Pages**.
2. En *Build and deployment*, elige **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Guarda.
3. En un par de minutos estará en `https://agentepato.github.io/tesoreriaANEM/`.

> Ojo: con el repositorio **privado**, GitHub Pages solo está disponible con GitHub Pro (o Team/Enterprise), y aun así la página publicada es **pública** para quien tenga el enlace. La página lleva `noindex` para que no salga en buscadores, pero contiene nombres e importes: valóralo antes de publicarla.

También funciona sin publicar nada: descarga el repositorio y abre `index.html` en el navegador.

## Cómo se usa

- **Resumen**: dinero a final de año, ingresos y gastos ejecutados, lo pendiente y el resultado de cada partida.
- **Partidas**: el detalle de cada evento. Las filas con «▸ N movimientos» se despliegan para ver de dónde sale el importe.
- **Pendientes**: lo que falta por cobrar y por pagar, con filtro por estado.
- **Informes**: gastos de Junta Directiva, gráfico por partida y mayores desviaciones.
- **Buscador** (arriba; atajo `/`): busca en conceptos, notas, desgloses y pendientes.
- **Estimado**: interruptor para ver también lo presupuestado y la desviación (oculto por defecto).
- **⋯**: exportar a Excel (CSV), imprimir/PDF, descargar `datos.js`.

Rojo y entre paréntesis = gasto; verde = ingreso; Σ = el importe sale de la suma del desglose.

## Editar y guardar

1. Pulsa **Editar**. Los cambios se guardan solos en tu navegador mientras trabajas (si cierras la pestaña, no se pierden).
2. Los importes se escriben **en positivo**; el botón *Ingreso / Gasto* de cada línea pone el signo. Si escribes un número negativo en una línea de ingreso, pasa a gasto.
3. Pulsa **Guardar** para subir los cambios a la web. Hay dos opciones:
   - **Automática**: la primera vez, conecta el navegador con GitHub mediante un *fine-grained token* con permiso **Contents: Read and write** solo sobre este repositorio (la web te explica los pasos). A partir de ahí, «Guardar» hace un commit que actualiza `datos.js`. El token se queda en tu navegador, nunca en el repositorio.
   - **A mano**: *⋯ › Descargar datos.js* y súbelo aquí con *Add file › Upload files*, sustituyendo el actual.

Si alguien ha guardado otra versión mientras editabas, la web te avisa antes de sobrescribirla.

## Sincronización automática

- Al pulsar «Guardar», el commit va directo a `main` y GitHub Pages vuelve a publicar la web sola (tarda 1-2 minutos).
- La página abierta comprueba cada minuto (y cada vez que vuelves a la pestaña) si hay una versión nueva de los datos y la carga sin recargar. Si tienes cambios sin subir, no los pisa: te avisa.

## Sobre los números

Los datos de `datos.js` son exactamente los del archivo HTML original (*Controlador de gastos ANEM, 1 dic*) y los cálculos usan las mismas fórmulas, así que todos los importes, totales y desviaciones coinciden con los de aquel archivo.
