## Entorno e instalacion

- Node: v24.21.0
- Navegador: Chrome 131
- Repositorio: https://github.com/iam-anouar/reactpr-ctica.git

**Q0.** Al pulsar «Cambiar padre +1» se ejecuta `setSeconds(s => s + 1)`, que
incrementa en 1 el estado `seconds` de `App` (el reloj). Como cambia un estado
de `App`, React vuelve a ejecutar `App` y, por defecto, también sus hijos
(`Summary` y `ProductList`), y se vuelve a llamar a `calculate`, aunque
`category`, `cart` y `PRODUCTS` no han cambiado.