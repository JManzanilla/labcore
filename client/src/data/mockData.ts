export type OrderStatus = 'recibida' | 'proceso' | 'maquila' | 'validar' | 'lista' | 'urgente';

export interface LabOrder {
  id: string;
  patient: string;
  age: number;
  sex: 'F' | 'M';
  study: string;
  doctor: string;
  origin: string;
  status: OrderStatus;
  eta: string;
}

export const PIPELINE_STAGES: { id: OrderStatus; label: string; count: number; hint: string }[] = [
  { id: 'recibida', label: 'Recibidas', count: 142, hint: '+12% hoy' },
  { id: 'proceso', label: 'En proceso', count: 84, hint: 'En análisis' },
  { id: 'maquila', label: 'En maquila', count: 37, hint: 'Derivadas' },
  { id: 'validar', label: 'Por validar', count: 29, hint: 'Requiere firma' },
  { id: 'lista', label: 'Listas / Entregadas', count: 218, hint: '94% a tiempo' },
  { id: 'urgente', label: 'Urgentes', count: 18, hint: 'Prioridad alta' },
];

export const TOP_TESTS = [
  { name: 'Hemograma', total: 250 },
  { name: 'Bioquímica', total: 171 },
  { name: 'Glucosa', total: 140 },
  { name: 'TSH', total: 123 },
  { name: 'Urocultivo', total: 110 },
  { name: 'Lípidos', total: 86 },
  { name: 'HbA1c', total: 50 },
  { name: 'PCR', total: 26 },
];

export const INCOME_SPLIT = [
  { name: 'Laboratorio propio', value: 74, lightColor: '#0284c7', darkColor: '#38bdf8' },
  { name: 'Maquila / Derivación', value: 26, lightColor: '#d97706', darkColor: '#fbbf24' },
];



export const MOCK_ORDERS: LabOrder[] = [
  { id: '#ORD-2026-4819', patient: 'Sofía Méndez Ríos', age: 34, sex: 'F', study: 'Perfil Tiroideo Completo', doctor: 'Dr. Carlos Mendoza', origin: 'Urgencias Central', status: 'lista', eta: 'Entregado' },
  { id: '#ORD-2026-4880', patient: 'Julio Sánchez', age: 36, sex: 'M', study: 'Hemograma + VHS', doctor: 'Dra. Beatriz Vega', origin: 'Consulta Externa', status: 'proceso', eta: '12 min restante' },
  { id: '#ORD-2026-4877', patient: 'Laura Sánchez', age: 29, sex: 'F', study: 'Urocultivo con Antibiograma', doctor: 'Dr. Carlos Mendoza', origin: 'Clínica San José', status: 'validar', eta: 'Por validar' },
  { id: '#ORD-2026-4806', patient: 'Roberto Bernardo', age: 42, sex: 'M', study: 'Perfil Lipídico, Glucosa', doctor: 'Dr. Vicente Real', origin: 'Consulta Externa', status: 'maquila', eta: 'En traslado' },
  { id: '#ORD-2026-4805', patient: 'María Torres', age: 34, sex: 'F', study: 'PCR Cuantitativa', doctor: 'Dra. Ana Aguilar', origin: 'Clínica San José', status: 'urgente', eta: '35 min restante' },
  { id: '#ORD-2026-4801', patient: 'Diego Morales', age: 27, sex: 'M', study: 'Química Sanguínea (24)', doctor: 'Dr. Jorge Ruiz', origin: 'Recepción', status: 'recibida', eta: 'En espera' },
];

export type SamplingStatus = 'pendiente' | 'confirmada' | 'reprogramada';
export type SamplingSlot = '08:00 - 11:00' | '11:00 - 14:00' | '14:00 - 17:00';

export interface SamplingRequest {
  id: string;
  companyName: string;
  date: string; // YYYY-MM-DD
  slot: SamplingSlot;
  services: ('Alimentos' | 'Superficies' | 'Agua' | 'Clínico personal')[];
  address: string;
  contactName: string;
  status: SamplingStatus;
  notes?: string;
}

export const INITIAL_SAMPLING_REQUESTS: SamplingRequest[] = [
  {
    id: 'ms-001',
    companyName: 'Hotel Costa Dorada',
    date: '2026-12-30',
    slot: '08:00 - 11:00',
    services: ['Alimentos', 'Superficies', 'Agua'],
    address: 'Blvd. Costero 412, Cocina Central',
    contactName: 'Lic. Mariana Soto',
    status: 'confirmada',
  },
  {
    id: 'ms-002',
    companyName: 'Restaurante El Fogón',
    date: '2027-01-04',
    slot: '11:00 - 14:00',
    services: ['Alimentos', 'Superficies'],
    address: 'Av. Juárez 88, Col. Centro',
    contactName: 'Chef Roberto Díaz',
    status: 'pendiente',
    notes: 'Acceso por puerta de proveedores',
  },
  {
    id: 'ms-003',
    companyName: 'Café La Palma',
    date: '2027-01-07',
    slot: '14:00 - 17:00',
    services: ['Agua'],
    address: 'Calle Morelos 15',
    contactName: 'Ana Morales',
    status: 'pendiente',
  },
];
