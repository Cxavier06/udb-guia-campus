import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@udb_lugares';

/**
 * DATA_INICIAL Ampliada: Campus Soyapango
 * Fuente: UDB360 y Guía Estudiantil UDB
 */
export const DATA_INICIAL = [
  {
    id: '1', nombre: 'Edificio de Ingeniería (C)', tipo: 'Facultad',
    desc: 'Sede de la Facultad de Ingeniería y laboratorios de computación.',
    coords: { latitude: 13.7161, longitude: -89.1533 }, fotos: [], reseñas: []
  },
  {
    id: '2', nombre: 'Plaza Don Bosco', tipo: 'Plaza',
    desc: 'Punto de encuentro central entre los edificios A y B.',
    coords: { latitude: 13.7158, longitude: -89.1530 }, fotos: [], reseñas: []
  },
  {
    id: '3', nombre: 'Biblioteca Meza Ayau', tipo: 'Biblioteca',
    desc: 'Centro de recursos para el aprendizaje y áreas de estudio silencioso.',
    coords: { latitude: 13.7165, longitude: -89.1528 }, fotos: [], reseñas: []
  },
  {
    id: '4', nombre: 'Hangar de Aeronáutica', tipo: 'Laboratorio',
    desc: 'Espacio de prácticas con aeronaves reales de la Facultad de Aeronáutica.',
    coords: { latitude: 13.7170, longitude: -89.1540 }, fotos: [], reseñas: []
  },
  {
    id: '5', nombre: 'Auditorio Don Bosco', tipo: 'Eventos',
    desc: 'Teatro principal para actos de graduación y conferencias.',
    coords: { latitude: 13.7152, longitude: -89.1538 }, fotos: [], reseñas: []
  },
  {
    id: '6', nombre: 'Observatorio Micro Macro (OMM)', tipo: 'Investigación',
    desc: 'Centro astronómico y científico para divulgación y estudio.',
    coords: { latitude: 13.7145, longitude: -89.1525 }, fotos: [], reseñas: []
  },
  {
    id: '7', nombre: 'Edificio de Ortesis y Prótesis', tipo: 'Facultad',
    desc: 'Centro especializado en rehabilitación y tecnologías de asistencia.',
    coords: { latitude: 13.7168, longitude: -89.1545 }, fotos: [], reseñas: []
  },
  {
    id: '8', nombre: 'Polideportivo UDB', tipo: 'Deportes',
    desc: 'Canchas para fútbol, básquetbol y actividades físicas.',
    coords: { latitude: 13.7155, longitude: -89.1520 }, fotos: [], reseñas: []
  },
  {
    id: '9', nombre: 'Laboratorios FESTO', tipo: 'Tecnológico',
    desc: 'Centro de excelencia en automatización y mecatrónica.',
    coords: { latitude: 13.7163, longitude: -89.1535 }, fotos: [], reseñas: []
  },
  {
    id: '10', nombre: 'Capilla Campus Soyapango', tipo: 'Religioso',
    desc: 'Espacio de reflexión y espiritualidad salesiana.',
    coords: { latitude: 13.7150, longitude: -89.1532 }, fotos: [], reseñas: []
  },
  {
    id: '11', nombre: 'Magnas A y B', tipo: 'Aulas',
    desc: 'Salones amplios para clases magistrales y exámenes.',
    coords: { latitude: 13.7159, longitude: -89.1537 }, fotos: [], reseñas: []
  },
  {
    id: '12', nombre: 'Glorietas UDB', tipo: 'Recreación',
    desc: 'Áreas verdes con mesas para estudio al aire libre y descanso.',
    coords: { latitude: 13.7160, longitude: -89.1522 }, fotos: [], reseñas: []
  }
];

// --- FUNCIONES DE PERSISTENCIA ---

export const getLugares = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) { return []; }
};

export const updateLugares = async (lista) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    return true;
  } catch (error) { return false; }
};

export const inicializarApp = async () => {
  try {
    const existing = await getLugares();
    // Si la lista está vacía o tiene menos lugares de los nuevos, reiniciamos
    if (existing.length < DATA_INICIAL.length) {
      await updateLugares(DATA_INICIAL);
    }
  } catch (error) { console.error(error); }
};
