# REMODELA - Plataforma de Franquicia de Remodelaciones

Prototipo visual funcional de una plataforma SaaS para estandarizar y digitalizar el proceso comercial de una red de franquicias de remodelaciones.

## 🎯 Características Principales

### Dashboard
- KPIs en tiempo real (leads, oportunidades, citas, presupuestos)
- Embudo de conversión comercial
- Últimas oportunidades
- Sistema de alertas de franquiciados

### Gestión Comercial
- **CRM de Leads**: Gestión completa de leads con filtros y búsqueda
- **Detalle de Oportunidad**: Información completa del cliente y su historial
- **Agenda de Citas**: Visualización de citas en showroom e inmuebles
- **Proyectos**: Seguimiento de proyectos en ejecución con avances

### Presupuestos
- Creación de presupuestos con detalle de items
- Cálculo automático de subtotal e IVA
- Vista cliente amigable para aceptar presupuestos
- Portal para solicitar modificaciones

### Control y Trazabilidad
- **Control de Franquicias**: Monitor de desempeño de cada franquicia
- **Panel Franquiciado**: Vista operativa para el gestor comercial
- **Portal del Cliente**: Seguimiento de proyectos desde la perspectiva del cliente
- Sistema de alertas para operaciones fuera del flujo

## 🚀 Tecnología

- **Frontend**: React 18 + React Router v7
- **Styling**: Tailwind CSS + PostCSS
- **Icons**: Lucide React
- **Build Tool**: Vite 5
- **Data**: Mock data realista (sin backend)
- **TypeScript**: No implementado aún (próxima mejora)

## 📁 Estructura del Proyecto

```
remodela-platform/
├── src/
│   ├── pages/              # Páginas/vistas principales
│   │   ├── Dashboard.jsx
│   │   ├── LeadsList.jsx
│   │   ├── LeadDetail.jsx
│   │   ├── AppointmentsList.jsx
│   │   ├── ProjectsList.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── BudgetsList.jsx
│   │   ├── BudgetDetail.jsx
│   │   ├── BudgetClientView.jsx
│   │   ├── ClientPortal.jsx
│   │   ├── FranchiseControl.jsx
│   │   └── FranchiseePortal.jsx
│   ├── components/         # Componentes reutilizables
│   │   ├── Sidebar.jsx
│   │   ├── Header.jsx
│   │   ├── StatCard.jsx
│   │   ├── Badge.jsx
│   │   └── ConversionChart.jsx
│   ├── layouts/            # Layouts envolventes
│   │   └── AppLayout.jsx   # Layout principal con Sidebar + Header
│   ├── routes/             # Configuración de rutas
│   │   └── router.jsx      # Router centralizado con React Router
│   ├── hooks/              # Custom hooks
│   │   └── useNavigation.js # Hook para navegación consistente
│   ├── config/             # Configuración centralizada
│   │   └── constants.js    # Constantes y rutas
│   ├── data/               # Datos mock
│   │   └── mockData.js
│   ├── utils/              # Funciones utilitarias
│   ├── App.jsx             # Componente principal
│   ├── main.jsx            # Entry point
│   └── index.css           # Estilos globales
├── .env.example            # Variables de entorno de ejemplo
├── .gitignore
├── CLAUDE.md               # Documentación para desarrollo
├── README.md               # Este archivo
├── index.html
├── vite.config.js          # Config Vite con aliases
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🛠 Instalación y Desarrollo

### Requisitos
- Node.js 16+
- npm o yarn

### Instalación

```bash
# Clonar o descargar el proyecto
cd remodela-platform

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El proyecto se abrirá automáticamente en `http://localhost:3000`

## 📦 Build para Producción

```bash
# Crear build de producción
npm run build

# Previsualizar build
npm run preview
```

## 🌐 Despliegue en Vercel

### Opción 1: Git + Vercel Dashboard
```bash
# Inicializar git (si no lo está)
git init

# Agregar archivos
git add .
git commit -m "Initial commit: REMODELA platform prototype"

# Conectar con GitHub y crear repositorio
# Luego ir a https://vercel.com/new y conectar el repo
```

### Opción 2: Vercel CLI
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel

# Para producción
vercel --prod
```

## 📊 Datos Mock

El prototipo incluye datos ficticios realistas de:
- 5 leads en diferentes estados
- 3 citas agendadas
- 4 proyectos activos
- 3 presupuestos con detalles
- 4 franquicias con métricas de desempeño

Todos los datos se encuentran en `src/data/mockData.js` y pueden ser fácilmente modificados.

## 🎨 Diseño Visual

- **Colores Corporativos**: Azul (#3B82F6), Gris oscuro, Beige/Arena
- **Tipografía**: System fonts (Apple/Windows)
- **Componentes**: Cards, Tablas, Charts, Badges, Formularios
- **Responsive**: Mobile-first con breakpoints para tablet y desktop

## 📱 Vistas Principales

### Desktop (Panel Administrativo/Franquiciado)
- Dashboard completo con KPIs
- Navegación lateral persistente
- Tablas y grillas de información
- Formularios de edición

### Mobile (Cliente)
- Vista simplificada de presupuesto
- Botones grandes para aceptar/rechazar
- Información clara del proyecto
- Acceso rápido a contacto

## 🔄 Flujo Comercial

```
Lead → Contactado → Cita Agendada → Visita Realizada
↓
Presupuesto en Proceso → Presupuesto Enviado → Presupuesto Aceptado
↓
Proyecto Creado → En Ejecución → Finalizado → Validado
```

## 👤 Usuarios Demo

El prototipo no tiene autenticación real, pero simula los siguientes perfiles:

- **Admin**: Acceso a todo el sistema
- **Franquiciado**: Acceso a leads, citas, proyectos y presupuestos asignados
- **Cliente**: Acceso solo a su presupuesto y proyecto

## 🎯 Próximas Mejoras

- Autenticación y roles de usuario
- Backend real con base de datos
- Integración de pagos
- Sistema de notificaciones
- Edición de datos en tiempo real
- Exportación de reportes PDF
- Integración con Google Calendar

## 📞 Contacto

Para preguntas o sugerencias sobre el prototipo, contactar a:
- Email: soporte@remodela.com
- Teléfono: +58 212 123 4567

## 📄 Licencia

Prototipo comercial - Derechos reservados REMODELA 2024
