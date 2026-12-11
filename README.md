# Taller React · Catálogo
Requisitos: Node.js 22.12+ (o Node 20.19+), npm y navegador.

```bash
npm install
npm run dev
```
Abre la URL que aparece en terminal y F12 → Consola. El reloj comienza pausado. Pulsa Cambiar padre +1 o Iniciar reloj. Cambia la categoría para comprobar un recálculo legítimo. El tiempo mostrado es el del último cálculo, no el del render completo. Los logs cuentan ejecuciones; Profiler mide trabajo de render, no modificaciones DOM.

El proyecto inicial no usa las cuatro APIs estudiadas. Buscar/Cancelar tiene un fallo intencionado y Enfocar está pendiente. La carga artificial es únicamente didáctica. No se activa StrictMode ni React Compiler para aislar las mediciones; en aplicaciones reales conviene StrictMode. Recarga tras editar para comparar desde cero. Si la carga es demasiado baja, aumenta 3500000 a 15000000.

Documentación: https://es.react.dev/reference/react/memo · https://es.react.dev/reference/react/useMemo · https://es.react.dev/reference/react/useCallback · https://es.react.dev/reference/react/useRef

## Estilos con Emotion
El proyecto utiliza TypeScript (TSX), `@emotion/react` y `@emotion/styled`. Los estilos están en `src/styles.ts`; los componentes estilizados se declaran fuera de App para conservar su identidad entre renders. No se necesita configuración especial de JSX porque se usa `styled` y el componente `Global`. Los ejercicios y las mediciones de la guía siguen siendo los mismos.

## Adaptación a TypeScript
La guía PDF sigue siendo válida: `App.jsx` pasa a `App.tsx` y `main.jsx` a `main.tsx`. Conserva los tipos al modificar las funciones. Para el reto de referencias, utiliza `useRef<HTMLInputElement>(null)` y `useRef<ReturnType<typeof setTimeout> | null>(null)`; comprueba que el identificador no sea null antes de cancelar. Ejecuta `npm run typecheck` para revisar tipos y `npm run build` para generar la compilación.
