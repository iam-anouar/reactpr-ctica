## Entorno e instalacion

- Node: v24.21.0
- Navegador: Chrome 131
- Repositorio: https://github.com/iam-anouar/reactpr-ctica.git

**Q0.** Al pulsar «Cambiar padre +1» se ejecuta `setSeconds(s => s + 1)`, que
incrementa en 1 el estado `seconds` de `App` (el reloj). Como cambia un estado
de `App`, React vuelve a ejecutar `App` y, por defecto, también sus hijos
(`Summary` y `ProductList`), y se vuelve a llamar a `calculate`, aunque
`category`, `cart` y `PRODUCTS` no han cambiado.

## Fase 1: diagnostico inicial

![Consola inicial](evidencias/inicial.webp)

### Tabla A. Ejecuciones adicionales tras cinco clics

| Fase | App | calculate | Summary | ProductList |
|---|---:|---:|---:|---:|
| Inicial | 5 | 5 | 5 | 5 |
| memo en ambos hijos | ... | ... | ... | ... |
| + useMemo | ... | ... | ... | ... |
| + useCallback | ... | ... | ... | ... |

### Tabla B. Tiempos de cálculo en milisegundos

| Fase | Primer cálculo | Tiempos de los 5 clics | Media (ms) |
|---|---:|---|---:|
| Inicial | 5,85 | 8,26 · 6,08 · 5,62 · 5,05 · 5,30 | 6,06 |
| memo | ... | ... | ... |
| + useMemo | ... | ... | ... |
| + useCallback | ... | ... | ... |