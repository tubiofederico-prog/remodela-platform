export const mockLeads = [
  {
    id: 1,
    name: 'Carlos Rodríguez',
    phone: '+58 414 123 4567',
    email: 'carlos@email.com',
    city: 'Caracas',
    type: 'vivienda',
    origin: 'Google Ads',
    status: 'contactado',
    commercialManager: 'María González',
    franchise: 'REMODELA Caracas',
    createdAt: '2024-05-10'
  },
  {
    id: 2,
    name: 'Ana López',
    phone: '+58 424 234 5678',
    email: 'ana@email.com',
    city: 'Valencia',
    type: 'oficina',
    origin: 'Meta Ads',
    status: 'cita_agendada',
    commercialManager: 'Juan Pérez',
    franchise: 'REMODELA Valencia',
    createdAt: '2024-05-11'
  },
  {
    id: 3,
    name: 'Roberto Martínez',
    phone: '+58 416 345 6789',
    email: 'roberto@email.com',
    city: 'Maracaibo',
    type: 'local_comercial',
    origin: 'Referencia',
    status: 'presupuesto_enviado',
    commercialManager: 'Luis Díaz',
    franchise: 'REMODELA Maracaibo',
    createdAt: '2024-05-08'
  },
  {
    id: 4,
    name: 'Daniela Santos',
    phone: '+58 412 456 7890',
    email: 'daniela@email.com',
    city: 'Barquisimeto',
    type: 'vivienda',
    origin: 'Orgánico',
    status: 'aceptado',
    commercialManager: 'Patricia Ruiz',
    franchise: 'REMODELA Barquisimeto',
    createdAt: '2024-05-07'
  },
  {
    id: 5,
    name: 'Fernando Blanco',
    phone: '+58 414 567 8901',
    email: 'fernando@email.com',
    city: 'Caracas',
    type: 'apartamento_completo',
    origin: 'Instagram',
    status: 'nuevo',
    commercialManager: 'María González',
    franchise: 'REMODELA Caracas',
    createdAt: '2024-05-14'
  }
];

export const mockAppointments = [
  {
    id: 1,
    clientName: 'Carlos Rodríguez',
    leadId: 1,
    date: '2024-05-18',
    time: '10:00 AM',
    type: 'showroom',
    location: 'Showroom REMODELA Caracas',
    address: 'Av. Francisco de Miranda, Caracas',
    status: 'confirmada',
    commercialManager: 'María González',
    notes: 'Cliente interesado en remodelación de cocina'
  },
  {
    id: 2,
    clientName: 'Ana López',
    leadId: 2,
    date: '2024-05-19',
    time: '2:00 PM',
    type: 'inmueble',
    location: 'Oficina del cliente',
    address: 'Av. Bolívar, Valencia',
    status: 'confirmada',
    commercialManager: 'Juan Pérez',
    notes: 'Visita técnica a oficina'
  },
  {
    id: 3,
    clientName: 'Roberto Martínez',
    leadId: 3,
    date: '2024-05-20',
    time: '11:30 AM',
    type: 'inmueble',
    location: 'Local comercial',
    address: 'Centro Comercial, Maracaibo',
    status: 'realizada',
    commercialManager: 'Luis Díaz',
    notes: 'Mediciones completadas'
  }
];

export const mockProjects = [
  {
    id: 1,
    name: 'Remodelación Cocina - Residencia Santos',
    clientName: 'Daniela Santos',
    leadId: 4,
    franchise: 'REMODELA Barquisimeto',
    type: 'cocina',
    environments: 'Cocina, Pasillo',
    status: 'presupuesto_aceptado',
    initialPhotos: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400'],
    budget: 15000,
    startDate: '2024-05-15',
    estimatedEnd: '2024-06-15',
    progress: 35,
    createdAt: '2024-05-07'
  },
  {
    id: 2,
    name: 'Oficina Ejecutiva - López & Asociados',
    clientName: 'Ana López',
    leadId: 2,
    franchise: 'REMODELA Valencia',
    type: 'oficina',
    environments: 'Recepción, 3 Oficinas, Sala de Juntas',
    status: 'presupuesto_enviado',
    initialPhotos: ['https://images.unsplash.com/photo-1497366216548-37519c06fe5d?w=400'],
    budget: 28000,
    startDate: null,
    estimatedEnd: null,
    progress: 0,
    createdAt: '2024-05-11'
  },
  {
    id: 3,
    name: 'Remodelación Local - Tienda Retail',
    clientName: 'Roberto Martínez',
    leadId: 3,
    franchise: 'REMODELA Maracaibo',
    type: 'local_comercial',
    environments: 'Área de ventas, Almacén, Baños',
    status: 'en_ejecucion',
    initialPhotos: ['https://images.unsplash.com/photo-1487891726017-b79daba89d20?w=400'],
    budget: 35000,
    startDate: '2024-05-10',
    estimatedEnd: '2024-07-10',
    progress: 65,
    createdAt: '2024-05-08'
  },
  {
    id: 4,
    name: 'Apartamento Full - Reforma Integral',
    clientName: 'Fernando Blanco',
    leadId: 5,
    franchise: 'REMODELA Caracas',
    type: 'apartamento_completo',
    environments: 'Sala, Cocina, 2 Habitaciones, 2 Baños',
    status: 'relevamiento_inicial',
    initialPhotos: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400'],
    budget: 45000,
    startDate: '2024-05-14',
    estimatedEnd: '2024-09-14',
    progress: 15,
    createdAt: '2024-05-14'
  }
];

export const mockBudgets = [
  {
    id: 1,
    projectId: 1,
    projectName: 'Remodelación Cocina - Residencia Santos',
    clientName: 'Daniela Santos',
    status: 'aceptado',
    total: 15000,
    currency: 'USD',
    createdAt: '2024-05-09',
    items: [
      { concept: 'Demolición', quantity: 1, unit: 'Lot', unitPrice: 800, total: 800 },
      { concept: 'Instalación de muebles', quantity: 3, unit: 'm', unitPrice: 2500, total: 7500 },
      { concept: 'Revestimiento cerámico', quantity: 12, unit: 'm²', unitPrice: 400, total: 4800 },
      { concept: 'Mano de obra', quantity: 15, unit: 'día', unitPrice: 300, total: 4500 },
      { concept: 'Acabados', quantity: 1, unit: 'Lot', unitPrice: 1400, total: 1400 }
    ]
  },
  {
    id: 2,
    projectId: 2,
    projectName: 'Oficina Ejecutiva - López & Asociados',
    clientName: 'Ana López',
    status: 'enviado',
    total: 28000,
    currency: 'USD',
    createdAt: '2024-05-12',
    items: [
      { concept: 'Paredes divisoras', quantity: 50, unit: 'm', unitPrice: 180, total: 9000 },
      { concept: 'Pintura y acabados', quantity: 120, unit: 'm²', unitPrice: 80, total: 9600 },
      { concept: 'Iluminación LED', quantity: 20, unit: 'und', unitPrice: 450, total: 9000 },
      { concept: 'Mano de obra instalación', quantity: 25, unit: 'día', unitPrice: 320, total: 8000 },
      { concept: 'Limpieza final', quantity: 1, unit: 'Lot', unitPrice: 2400, total: 2400 }
    ]
  },
  {
    id: 3,
    projectId: 3,
    projectName: 'Remodelación Local - Tienda Retail',
    clientName: 'Roberto Martínez',
    status: 'en_ejecucion',
    total: 35000,
    currency: 'USD',
    createdAt: '2024-05-09',
    items: [
      { concept: 'Estructura y refuerzo', quantity: 1, unit: 'Lot', unitPrice: 8000, total: 8000 },
      { concept: 'Revestimiento comercial', quantity: 150, unit: 'm²', unitPrice: 150, total: 22500 },
      { concept: 'Sistema de iluminación', quantity: 1, unit: 'Lot', unitPrice: 3500, total: 3500 },
      { concept: 'Mano de obra especializada', quantity: 30, unit: 'día', unitPrice: 350, total: 10500 },
      { concept: 'Limpieza y desmantelamiento', quantity: 1, unit: 'Lot', unitPrice: 2000, total: 2000 }
    ]
  }
];

export const mockFranchises = [
  {
    id: 1,
    name: 'REMODELA Caracas',
    owner: 'Grupo Constructora Central',
    city: 'Caracas',
    status: 'activa',
    leadsReceived: 12,
    projectsCreated: 4,
    budgetsSent: 3,
    budgetsAccepted: 2,
    performance: 78,
    alerts: 1,
    lastActivity: '2024-05-15'
  },
  {
    id: 2,
    name: 'REMODELA Valencia',
    owner: 'Construcciones Valencia Plus',
    city: 'Valencia',
    status: 'activa',
    leadsReceived: 8,
    projectsCreated: 2,
    budgetsSent: 2,
    budgetsAccepted: 1,
    performance: 92,
    alerts: 0,
    lastActivity: '2024-05-14'
  },
  {
    id: 3,
    name: 'REMODELA Maracaibo',
    owner: 'Soluciones Constructivas Zulia',
    city: 'Maracaibo',
    status: 'activa',
    leadsReceived: 6,
    projectsCreated: 2,
    budgetsSent: 1,
    budgetsAccepted: 1,
    performance: 85,
    alerts: 2,
    lastActivity: '2024-05-15'
  },
  {
    id: 4,
    name: 'REMODELA Barquisimeto',
    owner: 'Construcciones del Centro',
    city: 'Barquisimeto',
    status: 'activa',
    leadsReceived: 5,
    projectsCreated: 2,
    budgetsSent: 2,
    budgetsAccepted: 2,
    performance: 95,
    alerts: 0,
    lastActivity: '2024-05-13'
  }
];

export const mockModifications = [
  {
    id: 1,
    projectId: 1,
    description: 'Cambiar material del piso',
    status: 'aceptado',
    costImpact: 500,
    timeImpact: 2,
    createdAt: '2024-05-13',
    createdBy: 'Daniela Santos'
  },
  {
    id: 2,
    projectId: 2,
    description: 'Agregar iluminación adicional en sala de juntas',
    status: 'en_analisis',
    costImpact: 1200,
    timeImpact: 3,
    createdAt: '2024-05-14',
    createdBy: 'Ana López'
  },
  {
    id: 3,
    projectId: 3,
    description: 'Expandir área de ventas',
    status: 'cotizado',
    costImpact: 4000,
    timeImpact: 7,
    createdAt: '2024-05-12',
    createdBy: 'Roberto Martínez'
  }
];

export const mockProgressUpdates = [
  {
    id: 1,
    projectId: 3,
    stage: 'Demolición',
    completed: true,
    photos: ['https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400'],
    date: '2024-05-15',
    notes: 'Demolición completada exitosamente'
  },
  {
    id: 2,
    projectId: 3,
    stage: 'Instalación de estructura',
    completed: false,
    photos: ['https://images.unsplash.com/photo-1504917595217-340fc1d267bc?w=400'],
    date: '2024-05-10',
    notes: 'Estructuras en proceso'
  }
];

export const getStatusColor = (status) => {
  const colors = {
    nuevo: 'badge-gray',
    contactado: 'badge-info',
    cita_agendada: 'badge-info',
    visita_realizada: 'badge-info',
    presupuesto_en_proceso: 'badge-warning',
    presupuesto_enviado: 'badge-warning',
    aceptado: 'badge-success',
    en_ejecucion: 'badge-info',
    finalizado: 'badge-success',
    perdido: 'badge-danger',
    relevamiento_inicial: 'badge-info',
    diseno_conceptual: 'badge-info',
    presupuesto_aceptado: 'badge-success',
    validado: 'badge-success'
  };
  return colors[status] || 'badge-gray';
};

export const getStatusLabel = (status) => {
  const labels = {
    nuevo: 'Nuevo',
    contactado: 'Contactado',
    cita_agendada: 'Cita Agendada',
    visita_realizada: 'Visita Realizada',
    presupuesto_en_proceso: 'Presupuesto en Proceso',
    presupuesto_enviado: 'Presupuesto Enviado',
    aceptado: 'Aceptado',
    en_ejecucion: 'En Ejecución',
    finalizado: 'Finalizado',
    perdido: 'Perdido',
    relevamiento_inicial: 'Relevamiento Inicial',
    diseno_conceptual: 'Diseño Conceptual',
    presupuesto_aceptado: 'Presupuesto Aceptado',
    validado: 'Validado',
    showroom: 'Showroom',
    inmueble: 'En Inmueble',
    confirmada: 'Confirmada',
    realizada: 'Realizada',
    cancelada: 'Cancelada',
    pendiente: 'Pendiente'
  };
  return labels[status] || status;
};
