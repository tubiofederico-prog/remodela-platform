# REMODELA Platform - Documentación de Desarrollo

## 📋 Descripción del Proyecto

REMODELA es una plataforma SaaS B2B para gestionar franquicias de remodelaciones. Proporciona herramientas completas para:
- Gestión de leads y CRM
- Calendarios de citas
- Control de proyectos
- Generación de presupuestos
- Portales para clientes y franquiciados
- Administración de franquicias

## 🏗️ Arquitectura y Estructura

### Stack Tecnológico
- **Frontend**: React 18 + Vite
- **Routing**: React Router v7
- **Estilos**: TailwindCSS + PostCSS
- **Iconografía**: Lucide React
- **Build Tool**: Vite 5

### Estructura de Carpetas

```
src/
├── components/          # Componentes reutilizables (Header, Sidebar, etc)
├── pages/              # Páginas/vistas completas
├── layouts/            # Layouts envolventes (AppLayout)
├── routes/             # Configuración de rutas con React Router
├── hooks/              # Custom hooks (useNavigation, etc)
├── config/             # Configuración centralizada y constantes
├── data/               # Mock data para desarrollo
├── utils/              # Funciones utilitarias
└── index.css           # Estilos globales
```

## 🚀 Cambios Recientes (Modernización)

### ✅ React Router v7 Implementado
- Migración de manual state management → React Router
- Sistema de rutas centralizado en `src/routes/router.jsx`
- Layout envolvente con `AppLayout` componente
- Eliminación de props `currentPage` y `onNavigate` en componentes

### ✅ Estructura Mejorada
- Creación de carpetas organizadas: `/hooks`, `/config`, `/layouts`, `/routes`
- Archivo `.env.example` para variables de entorno
- Constantes centralizadas en `src/config/constants.js`

### ✅ Custom Hook
- `useNavigation()` hook para navegación consistente y tipable
- Métodos específicos para cada ruta (e.g., `navigateToLeadDetail(id)`)

### ✅ Vite Optimizado
- Aliases de rutas para imports más limpios:
  - `@` → `src/`
  - `@components` → `src/components/`
  - etc.
- Configuración de build optimizada con minificación

## 📝 Scripts Disponibles

```bash
npm run dev          # Iniciar desarrollo con hot reload
npm run build        # Build para producción
npm run preview      # Preview local del build
npm run start        # Alias de npm run dev
npm run serve        # Alias de npm run preview
```

## 🔄 Flujo de Navegación

### Rutas Principales
- `/` - Dashboard (inicio)
- `/leads` - Lista de leads
- `/leads/:id` - Detalle de lead
- `/appointments` - Citas
- `/projects` - Proyectos
- `/projects/:id` - Detalle de proyecto
- `/budgets` - Presupuestos
- `/budgets/:id` - Detalle de presupuesto
- `/budgets/:id/client-view` - Vista cliente de presupuesto
- `/clients` - Portal de clientes
- `/franchise-control` - Control de franquicias
- `/franchisee-portal` - Portal del franquiciado

## 🛠️ Variables de Entorno

Copia `.env.example` a `.env.local` y ajusta:

```env
VITE_API_BASE_URL=http://localhost:3001
VITE_API_TIMEOUT=30000
VITE_APP_NAME=REMODELA
VITE_APP_VERSION=1.0.0
VITE_ENV=development
```

## 📚 Próximas Mejoras Recomendadas

- [ ] TypeScript completo
- [ ] ESLint + Prettier para formateo automático
- [ ] Context API para estado global
- [ ] Error boundaries
- [ ] Lazy loading de páginas
- [ ] Testing (Vitest + React Testing Library)
- [ ] Autenticación y autorización
- [ ] Integración API real
- [ ] Dark mode
- [ ] PWA support

## 👨‍💻 Convenciones de Código

### Naming
- **Componentes**: PascalCase (`Header.jsx`, `LeadsList.jsx`)
- **Hooks**: camelCase con prefijo `use` (`useNavigation`, `useFetch`)
- **Archivos**: 
  - Componentes: PascalCase + `.jsx`
  - Hooks: camelCase + `.js`
  - Utilidades: camelCase + `.js`

### Componentes
- Functional components preferidos
- Props al principio de la función
- Hooks después de imports
- JSX al final

### Imports
Usar aliases:
```javascript
import MyComponent from '@components/MyComponent'
import { useNavigation } from '@hooks/useNavigation'
import { APP_CONFIG } from '@config/constants'
```

## 🚨 Notas Importantes

- El proyecto usa `type: "module"` en package.json
- No hay typado TypeScript actualmente (considerar migración)
- Mock data en `src/data/mockData.js` para desarrollo
- Tailwind v3 con PostCSS configurado

---

**Última actualización**: 2026-05-19
