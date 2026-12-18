# Taller React: rendimiento

## Autor y repositorio

- Nombre: Anouar Outouli
- Grupo: 2.º DAW
- Repositorio: https://github.com/iam-anouar/reactpr-ctica

## Entorno e instalacion

- Node: v24.21.0
- Navegador: Google Chrome
- Proyecto: React 19 + Vite + TypeScript + Emotion

Arranque:

    npm install
    npm run dev

**Carga artificial:** límite del bucle de `calculate` = 3.500.000 iteraciones
(sin modificar). El diagnóstico inicial se hizo con la primera versión de la
guía, que no pedía ajustar la carga; para no modificar las evidencias iniciales
y que todas las fases sean comparables, se mantiene el mismo límite en todas
las mediciones. Duración aproximada del cálculo: entre 5 y 17 ms según el
momento.

**Q0.** Al pulsar «Cambiar padre +1» se ejecuta `setSeconds(s => s + 1)`, que
incrementa en 1 el estado `seconds` de `App` (el reloj). Como cambia un estado
de `App`, React vuelve a ejecutar `App` y, por defecto, también sus hijos
(`Summary` y `ProductList`), y se vuelve a llamar a `calculate`, aunque
`category`, `cart` y `PRODUCTS` no han cambiado.

## Fase 1: diagnostico inicial

![Consola inicial](evidencias/inicial.webp)

Ensayos aparte: con el reloj automático la aplicación responde con fluidez.
Al seleccionar Audio, los datos del catálogo cambian correctamente.

**Q1.** `calculate` se llama directamente en el cuerpo de `App`. Cuando cambia
`seconds`, React vuelve a ejecutar la función `App` completa, y con ella el
cálculo, aunque `category` y `PRODUCTS` sean los mismos. React no recuerda el
resultado anterior por sí solo.

**Q2.** No necesariamente. Al pulsar el botón, React ejecuta `Summary` (render)
para ver qué debería mostrar, pero sigue mostrando «Todos», así que en el commit
no tiene que cambiar su DOM. El cálculo es la ejecución de `calculate` dentro del
render de `App`; el render es ejecutar las funciones de los componentes; el
commit es aplicar al DOM solo lo que ha cambiado. En mi prueba solo cambiaron en
pantalla el reloj y el tiempo de la tarjeta.

**Q3.** a) Un cálculo de 0 ms se habría ejecutado y habría sido muy rápido; un
cálculo no ejecutado no se ha llamado, así que no hay tiempo que medir. Poner
0 ms sería falso. b) Los tiempos varían por el calentamiento del motor
JavaScript, otros procesos del equipo y la carga del navegador. En la fase
inicial el primer clic tardó 8,26 ms y los siguientes unos 5 ms; en la fase 2,
con el mismo límite, los tiempos oscilaron entre 9,47 y 16,22 ms sin cambiar el código.

## Fase 2: memo

**Cambios:** he envuelto `Summary` y `ProductList` con `memo`, conservando sus
props, tipos (`SummaryProps`, `ProductListProps`) y JSX.

**Hipótesis antes de probar ProductList:** no estaba seguro de si `memo` sería
suficiente. Con `Summary` había funcionado, pero no sabía si las props de
`ProductList` se consideraban iguales entre renders.

**Resultado:** `Summary` ya no se ejecuta con los clics (0 ejecuciones), pero
`ProductList` sí (5). El cálculo se sigue repitiendo (5), porque `memo` no
afecta a `App`. Por tanto, `memo` no fue suficiente para `ProductList`.



**Q4.** Resultados:

- `Object.is("Audio", "Audio")` → `true`: son cadenas, se comparan por valor.
- `Object.is([1, 2], [1, 2])` → `false`: son dos arrays distintos creados por
  separado; aunque tengan el mismo contenido, son objetos diferentes.
- `Object.is(() => {}, () => {})` → `false`: son dos funciones distintas,
  aunque tengan el mismo código.
- `Object.is(a, a)` → `true`: es la misma referencia, el mismo array.

Los valores simples (cadenas, números) se comparan por su valor. Los objetos,
arrays y funciones se comparan por referencia: solo son iguales si son
exactamente el mismo objeto.

**Q5.** `Summary` recibe `category`, que es una cadena y sigue valiendo «Todos»
al pulsar el reloj, así que `memo` ve la prop igual y se salta el render
(Summary = 0 en la tabla A). `ProductList` recibe `items` y `onAdd`: `items`
sale de `filter` dentro de `calculate`, que crea un array nuevo cada vez, y
`onAdd` es `add`, una función que se vuelve a declarar en cada render de `App`.
Aunque el contenido sea igual, las referencias son nuevas, así que `memo`
considera que las props han cambiado y `ProductList` se ejecuta (5 en la
tabla A). La línea `[Profiler] Summary | update` sigue apareciendo, pero el
contador `Render Summary` demuestra que su función no se ejecutó.

![Contadores con memo](evidencias/memo-contadores.png)
![Tiempos con memo](evidencias/memo-tiempos.png)

## Fase 3: useMemo

**Cambios:** he importado `useMemo` y he sustituido la llamada directa
`const result = calculate(PRODUCTS, category);` por:

    const result = useMemo(
      () => calculate(PRODUCTS, category),
      [category]
    );

La única dependencia es `category`, porque es el único valor reactivo que
cambia el resultado. `PRODUCTS` es una constante externa que no cambia, y
`seconds` y `cart` no intervienen en el cálculo.

**Resultado:** tras los cinco clics, `calculate` ya no se ejecuta
(0 ejecuciones); solo aparece el cálculo de la carga inicial (8,21 ms).
`App` sigue ejecutándose (5), `Summary` no (0) y `ProductList` sí (5).
Al cambiar a Audio se hace un cálculo nuevo y aparecen 400 productos.

![Contadores con useMemo](evidencias/usememo-contadores.png)
![Tiempos con useMemo](evidencias/usememo-tiempos.png)


**Experimento con dependencias (actividad 3.2):**

- Con `[]`: al cambiar a Audio, el selector muestra Audio pero la tarjeta sigue
  en 1200 productos y no aparece ningún cálculo nuevo (solo
  `Cálculo de catálogo: 1`). Los datos quedan obsoletos.
- Con `[category, seconds]`: tras tres clics en «Cambiar padre +1» hay cuatro
  cálculos (el inicial y uno por clic). `useMemo` recalcula en cada cambio del
  reloj y deja de ser útil.
- Con `[category]` (solución final): el reloj no provoca cálculos y al cambiar
  de categoría se calcula de nuevo con los datos correctos.

![useMemo con dependencias vacías](evidencias/usememo-vacio.png)
![useMemo con seconds](evidencias/usememo-seconds.png)



## Resultados: tablas A, B y C

### Tabla A. Ejecuciones adicionales tras cinco clics

| Fase | App | calculate | Summary | ProductList |
|---|---:|---:|---:|---:|
| Inicial | 5 | 5 | 5 | 5 |
| memo en ambos hijos | 5 | 5 | 0 | 5 |
| + useMemo | 5 | 0 | 0 | 5 |
| + useCallback | ... | ... | ... | ... |

### Tabla B. Duración del cálculo (ms)

| Fase | Carga inicial (ms) | Tiempos tras clics 1–5 (ms) | Media de los cálculos de los clics (ms) |
|---|---:|---|---:|
| Inicial | 5,85 | 8,26 · 6,08 · 5,62 · 5,05 · 5,30 | 6,06 |
| memo | 17,01 | 10,23 · 12,20 · 9,47 · 10,60 · 16,22 | 11,74 |
| + useMemo | 8,21 | No ejecutado (×5) | No procede |
| + useCallback | ... | ... | ... |

