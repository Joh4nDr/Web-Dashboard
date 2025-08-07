# Nuxt.js 3 + Vue.js 3 + Tailwind CSS - Dashboard CRM

Un proyecto moderno con **Nuxt.js 3**, **Vue.js 3** y **Tailwind CSS** que reproduce exactamente la interfaz de un dashboard CRM/Leads con todas las ventajas de Nuxt.

## 🚀 Stack Tecnológico

- **Nuxt.js 3.4.0** - Framework full-stack con SSR, routing automático y más
- **Vue.js 3.5.17** - Framework progresivo con Composition API  
- **Tailwind CSS 3.4.4** - Framework de utilidades CSS (versión estable)
- **@nuxtjs/tailwindcss** - Módulo oficial de Tailwind para Nuxt

## ⚡ Instalación y Desarrollo

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Comandos Disponibles

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo con hot reload
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## 🎨 Características del Dashboard

### Interfaz CRM Completa:
- **Sidebar con navegación** - Dashboard, Leads, Asesores, etc.
- **Header con branding** - Logo "Virture" y perfil de usuario
- **Gestión de Leads** - Tarjetas de leads con información detallada
- **Filtros y búsqueda** - Por fecha, asesor, estado
- **Diseño responsivo** - Optimizado para desktop y móvil

### Componentes implementados:
- ✅ Sidebar de navegación completo
- ✅ Header con usuario y notificaciones  
- ✅ Tarjetas de leads con métricas
- ✅ Filtros de búsqueda
- ✅ Estados y badges (Broker, etc.)
- ✅ Iconografía y estados visuales

## 🛠️ Configuración Técnica

### Tailwind CSS
El proyecto usa Tailwind CSS 3.4.4 (versión estable) con:
- `tailwind.config.js` - Configuración ES modules
- `postcss.config.js` - PostCSS con ES modules  
- `src/style.css` - Directivas de Tailwind

### Estructura del Proyecto
```
src/
├── components/         # Componentes reutilizables
├── assets/            # Archivos estáticos
├── App.vue           # Dashboard principal (interfaz CRM)
├── main.js          # Punto de entrada
└── style.css        # Estilos globales con Tailwind
```

## 📦 Extensiones Recomendadas de VS Code

- Vue Language Features (Volar)
- Tailwind CSS IntelliSense

## � Funcionalidades del Dashboard

- **Navegación lateral** con todas las secciones del CRM
- **Gestión de leads** con información completa
- **Métricas en tiempo real** (Perfil app, Cultivo, Agenda)
- **Sistema de filtros** avanzado
- **Estados visuales** (Broker, seguimiento, etc.)
- **Diseño pixel-perfect** basado en mockup original

## � Solución de Problemas

### Si Tailwind no se aplica:
1. Verificar que el servidor esté ejecutándose: `npm run dev`
2. Confirmar que las configuraciones usen ES modules (export default)
3. Limpiar caché: `rm -rf node_modules/.vite`

---

Recreación exacta de interfaz CRM con Vue.js 3 + Tailwind CSS 3.4.4
