# Simulador de calorímetros 3D

Visualización interactiva en 3D de un detector de partículas tipo ATLAS, construida con React y Three.js. El proyecto explora cómo representar sistemas físicos complejos —geometría de un detector, campo magnético y trazas de eventos— en una interfaz web en tiempo real, una habilidad directamente aplicable a gemelos digitales y visualización industrial.

**Demo en vivo:** https://simulador-calorimetros-3d.vercel.app

![Captura de simulador-calorimetros-3d](https://s0.wp.com/mshots/v1/https%3A%2F%2Fsimulador-calorimetros-3d.vercel.app?w=1200)

## Qué hace

- Genera proceduralmente los módulos de un calorímetro cilíndrico (384 bloques distribuidos en anillos).
- Dibuja las líneas de un campo magnético solenoidal envolvente, con intensidad ajustable.
- Simula tres tipos de eventos de colisión: chorro de alta energía (jet), par de muones y dispersión radial, con trazas e impactos de energía.
- Permite mostrar u ocultar capas (calorímetro, campo, trazas), ajustar la opacidad del detector y orbitar la escena con el ratón.
- Anima la escena y el campo magnético de forma independiente.

## Tecnologías

React · Vite · Three.js · React Three Fiber · drei · Leva

## Ejecutar localmente

```bash
npm install
npm run dev
```

## Aprendizajes

- Modelado procedural de geometrías 3D y parametrización de escenas físicas.
- Renderizado en tiempo real con React Three Fiber y controles de parámetros con Leva.
- Separación de capas visuales para comunicar sistemas complejos.

## Siguientes pasos

- [ ] Añadir captura/GIF de demostración.
- [ ] Publicar una demo en línea.
- [ ] Parametrizar la geometría del detector desde la interfaz.
- [ ] Reutilizar la arquitectura de visualización en un gemelo digital de una máquina industrial.
