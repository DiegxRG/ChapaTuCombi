// Centralized mock data for the prototype
export interface Paradero { id: string; name: string; waitTime: number; waitingCount: number; lat: number; lng: number; }
export interface Combi { id: string; plate: string; driverName: string; driverPhoto: string; routeName: string; routeColor: string; eta: number; capacity: number; currentPassengers: number; fare: number; rating: number; verified: boolean; empresa: string; }
export interface Trip { id: string; date: string; origin: string; destination: string; driverName: string; plate: string; fare: number; rating: number; status: 'completed' | 'cancelled' | 'in_progress'; }
export interface ReportType { id: string; label: string; icon: any; } // Using appropriate icon name for Ionicons
export interface Incident { id: string; date: string; type: string; description: string; status: 'pending' | 'resolved' | 'escalated'; reporterName: string; reporterRole: 'passenger' | 'driver'; targetName: string; }
export interface FleetDriver { id: string; name: string; plate: string; photo: string; routeName: string; status: 'active' | 'suspended-temp' | 'suspended-perm'; rating: number; strikes: number; tripsToday: number; earningsToday: number; }
export interface AiAlert { id: string; type: 'traffic' | 'weather' | 'demand' | 'competitor' | 'speed' | 'event' | 'voice'; message: string; priority: 'high' | 'medium' | 'low' | 'info' | 'warning'; timestamp: string; expiresAt?: string; }
export interface OnboardingSlide { id: string; title: string; subtitle: string; description: string; icon: any; }

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
    {
        id: '1',
        title: 'Viaja seguro',
        subtitle: 'Rastreo en vivo',
        description: 'Mira exactamente dónde viene tu combi y en cuánto tiempo llegará a tu paradero.',
        icon: 'location',
    },
    {
        id: '2',
        title: 'Paga sin efectivo',
        subtitle: 'Yape / Plin / Tarjeta',
        description: 'Recarga tu billetera digital y olvídate del sencillo. Escanea tu boleto al subir.',
        icon: 'wallet',
    },
    {
        id: '3',
        title: 'Viaje limpio y justo',
        subtitle: 'Comunidad + IA',
        description: 'Califica, reporta incidentes y viaja en una flota monitoreada por Inteligencia Artificial.',
        icon: 'shield-checkmark',
    },
];

export const PARADEROS: Paradero[] = [
    { id: 'p1', name: 'Paradero Javier Prado', waitTime: 4, waitingCount: 12, lat: -12.085, lng: -77.034 },
    { id: 'p2', name: 'Paradero Angamos', waitTime: 7, waitingCount: 25, lat: -12.111, lng: -77.028 },
    { id: 'p3', name: 'Paradero Benavides', waitTime: 2, waitingCount: 8, lat: -12.126, lng: -77.021 },
    { id: 'p4', name: 'Paradero Larco', waitTime: 12, waitingCount: 34, lat: -12.122, lng: -77.031 },
    { id: 'p5', name: 'Paradero Óvalo Gutiérrez', waitTime: 5, waitingCount: 15, lat: -12.103, lng: -77.037 },
    { id: 'p6', name: 'Paradero Salaverry', waitTime: 6, waitingCount: 10, lat: -12.089, lng: -77.051 },
    { id: 'p7', name: 'Paradero San Martín', waitTime: 9, waitingCount: 18, lat: -12.050, lng: -77.035 },
];

export const COMBIS: Combi[] = [
    {
        id: 'c1', plate: 'A1B-234', driverName: 'Carlos Mendoza', driverPhoto: 'person-circle', routeName: 'Ate - Callao (Ruta 73)',
        routeColor: '#3B82F6', eta: 3.5, capacity: 20, currentPassengers: 14, fare: 2.50, rating: 4.8, verified: true, empresa: 'ETRASA S.A.',
    },
    {
        id: 'c2', plate: 'Z9X-112', driverName: 'Luis Quispe', driverPhoto: 'person-circle', routeName: 'Chorrillos - Comas (La 10)',
        routeColor: '#EAB308', eta: 8.2, capacity: 18, currentPassengers: 18, fare: 3.00, rating: 4.2, verified: false, empresa: 'Ruta 10 Express',
    },
    {
        id: 'c3', plate: 'F4T-889', driverName: 'Roberto Carlos', driverPhoto: 'person-circle', routeName: 'SJM - SJL (La C)',
        routeColor: '#EF4444', eta: 12.0, capacity: 22, currentPassengers: 5, fare: 2.00, rating: 4.9, verified: true, empresa: 'Los Rápidos',
    },
    {
        id: 'c4', plate: 'M2P-444', driverName: 'Jorge Ramos', driverPhoto: 'person-circle', routeName: 'Surco - Centro (Ruta A)',
        routeColor: '#10B981', eta: 15.5, capacity: 16, currentPassengers: 10, fare: 2.50, rating: 4.5, verified: true, empresa: 'Transportes A',
    },
];

export const TRIP_HISTORY: Trip[] = [
    { id: 't1', date: '22 Feb, 09:15 AM', origin: 'Paradero Javier Prado', destination: 'Paradero Larco', driverName: 'Carlos Mendoza', plate: 'A1B-234', fare: 2.50, rating: 5, status: 'completed' },
    { id: 't2', date: '21 Feb, 06:30 PM', origin: 'Paradero Angamos', destination: 'Óvalo Higuereta', driverName: 'Luis Quispe', plate: 'Z9X-112', fare: 3.00, rating: 4, status: 'completed' },
    { id: 't3', date: '20 Feb, 08:00 AM', origin: 'Paradero Benavides', destination: 'Estación Central', driverName: 'Desconocido', plate: 'Unknown', fare: 0.00, rating: 0, status: 'cancelled' },
    { id: 't4', date: '19 Feb, 07:45 AM', origin: 'Paradero Salaverry', destination: 'Paradero San Martín', driverName: 'Jorge Ramos', plate: 'M2P-444', fare: 2.50, rating: 5, status: 'completed' },
];

export const PASSENGER_REPORT_TYPES: ReportType[] = [
    { id: 'fare_overcharge', label: 'Cobro excesivo de pasaje', icon: 'cash-outline' },
    { id: 'reckless_driving', label: 'Manejo temerario / Exceso de velocidad', icon: 'speedometer-outline' },
    { id: 'harassment', label: 'Acoso o agresión verbal', icon: 'warning-outline' },
    { id: 'refused_stop', label: 'No quiso parar en el paradero', icon: 'close-circle-outline' },
    { id: 'capacity_exceeded', label: 'Exceso de pasajeros', icon: 'people-outline' },
    { id: 'dirty_vehicle', label: 'Vehículo en mal estado o sucio', icon: 'trash-outline' },
];

export const DRIVER_REPORT_TYPES: ReportType[] = [
    { id: 'fare_evasion', label: 'Pasajero no pagó su pasaje', icon: 'cash-outline' },
    { id: 'intoxicated', label: 'Pasajero en estado de ebriedad', icon: 'wine-outline' },
    { id: 'dangerous_items', label: 'Llevaba objetos peligrosos/armas', icon: 'alert-circle-outline' },
    { id: 'aggression', label: 'Agresión verbal o física al chofer', icon: 'warning-outline' },
    { id: 'vehicle_damage', label: 'Daño a la propiedad de la combi', icon: 'construct-outline' },
];

export const INCIDENTS: Incident[] = [
    { id: 'i1', date: '22 Feb, 10:30 AM', type: 'Manejo temerario', description: 'Se pasó luz roja en Av. Arequipa.', status: 'pending', reporterName: 'Diego Flores', reporterRole: 'passenger', targetName: 'Luis Quispe' },
    { id: 'i2', date: '21 Feb, 04:15 PM', type: 'Pasajero no pagó', description: 'El chico de polera roja se bajó sin pagar.', status: 'resolved', reporterName: 'Carlos Mendoza', reporterRole: 'driver', targetName: 'Usuario Anónimo' },
    { id: 'i3', date: '20 Feb, 08:45 AM', type: 'Acoso', description: 'El cobrador me faltó el respeto.', status: 'escalated', reporterName: 'María García', reporterRole: 'passenger', targetName: 'Roberto Carlos' },
];

export const DRIVER_EARNINGS = [
    { hour: '06:00', amount: 15.50 }, { hour: '07:00', amount: 32.00 }, { hour: '08:00', amount: 45.50 },
    { hour: '09:00', amount: 28.00 }, { hour: '10:00', amount: 12.00 }, { hour: '11:00', amount: 10.50 },
    { hour: '12:00', amount: 18.00 }, { hour: '13:00', amount: 25.00 }, { hour: '14:00', amount: 14.50 },
];

export const FLEET_DRIVERS: FleetDriver[] = [
    { id: 'd1', name: 'Carlos Mendoza', plate: 'A1B-234', photo: 'person-circle', routeName: 'Ate-Callao', status: 'active', rating: 4.8, strikes: 0, tripsToday: 24, earningsToday: 156.50 },
    { id: 'd2', name: 'Luis Quispe', plate: 'Z9X-112', photo: 'person-circle', routeName: 'Chorrillos-Comas', status: 'active', rating: 4.2, strikes: 1, tripsToday: 18, earningsToday: 110.00 },
    { id: 'd3', name: 'Roberto Carlos', plate: 'F4T-889', photo: 'person-circle', routeName: 'SJM-SJL', status: 'suspended-temp', rating: 3.5, strikes: 3, tripsToday: 0, earningsToday: 0.00 },
    { id: 'd4', name: 'Jorge Ramos', plate: 'M2P-444', photo: 'person-circle', routeName: 'Surco-Centro', status: 'active', rating: 4.5, strikes: 0, tripsToday: 12, earningsToday: 85.50 },
    { id: 'd5', name: 'Miguel Ángel', plate: 'C3X-901', photo: 'person-circle', routeName: 'SJL-Callao', status: 'suspended-perm', rating: 2.1, strikes: 5, tripsToday: 0, earningsToday: 0.00 },
];

export const AI_ALERTS: AiAlert[] = [
    { id: 'a1', type: 'demand', message: 'Alta demanda en Paradero Javier Prado. 15 pasajeros esperando. (+S/ 10 est.)', priority: 'high', timestamp: 'Hace 2 min' },
    { id: 'a2', type: 'competitor', message: 'Combi de la ruta 73 (Competencia) a 3 cuadras por detrás. Mantén el ritmo.', priority: 'medium', timestamp: 'Hace 5 min' },
    { id: 'a3', type: 'traffic', message: 'Accidente en Av. Canadá reportado por Waze. Desvío sugerido: Av. del Aire.', priority: 'high', timestamp: 'Hace 8 min' },
    { id: 'a4', type: 'weather', message: 'Lluvia moderada en San Isidro. Se activó Tarifa Dinámica (+1.5x) para la zona.', priority: 'info', timestamp: 'Hace 15 min' },
    { id: 'a5', type: 'speed', message: 'Velocidad: 65 km/h (Límite: 60 km/h). Reduce la velocidad para evitar strikes de IA.', priority: 'warning', timestamp: 'Hace 18 min' },
];
