# Logoscript - Catalogo de demos

Demos: Casa Brisa Azul, Patitas Felices, Brisamar y Dientitos Felices.

## Desarrollo y compilacion
Desde la raiz del proyecto, ejecuta `npm install` y `npm run dev`. Para generar
el sitio listo para publicar, ejecuta `npm run build`; el catalogo queda en
`dist/logoscript-demos/`.

El catalogo se edita en `src/App.tsx` y `src/index.css`. Las cuatro demos
utilizan los componentes, estilos e imagenes originales en
`../miselania/Beach+Resort/`, `../miselania/Patitas+Felices+Veterinaria/`,
`../miselania/Brisamar+Restaurante/` y
`../miselania/Dientitos+Felices+Consultorio/`. Cada una se publica en una
pagina independiente para aislar sus estilos. La barra de navegacion comun se
mantiene en `src/DemoLayout.jsx` y `src/DemoLayout.css`.

La barra social del catalogo comparte `../src/components/SocialFloat.jsx` con
la pagina principal; los enlaces se configuran en ese componente.

Las agendas originales de Patitas Felices, Brisamar y Dientitos Felices
requieren una API `actions` compatible con `records.list` y `records.create`.
La vista previa estatica no guarda citas ni reservas.

Cambia WhatsApp/correo placeholder en DEFAULT_CONTACT dentro de App.tsx.
El guardado de contacto usa API interna de la demo; conectalo a tu WhatsApp/backend en tu sitio.
