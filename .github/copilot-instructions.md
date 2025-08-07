<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Vue.js + Tailwind CSS Project Instructions

Este es un proyecto Vue.js 3 con Tailwind CSS y Vite como herramienta de build.

## Stack Tecnológico
- **Vue.js 3**: Framework progresivo con Composition API
- **Tailwind CSS**: Framework de utilidades CSS
- **Vite**: Build tool ultrarrápido
- **JavaScript**: Lenguaje principal (ES6+)

## Convenciones de Código
- Usar Composition API en lugar de Options API
- Preferir `<script setup>` para la sintaxis más concisa
- Usar clases de Tailwind CSS en lugar de CSS personalizado cuando sea posible
- Mantener componentes pequeños y reutilizables
- Usar nombres de archivos en PascalCase para componentes

## Estructura del Proyecto
- `src/components/`: Componentes reutilizables
- `src/assets/`: Archivos estáticos (imágenes, iconos)
- `src/style.css`: Configuración principal de Tailwind CSS
- `public/`: Archivos públicos estáticos

## Mejores Prácticas
- Utilizar las clases responsivas de Tailwind (sm:, md:, lg:, xl:)
- Implementar modo oscuro usando las clases dark: de Tailwind
- Usar refs reactivos para el estado local de componentes
- Aprovechar las transiciones y animaciones de Tailwind para UX mejorada
