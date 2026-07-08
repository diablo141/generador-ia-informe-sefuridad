/**
 * ============================================
 * SAMPLE_DATA.JS - Datos de Ejemplo
 * ============================================
 * 
 * Archivo con datos de prueba para la aplicación.
 * 
 * CÓMO USAR:
 * 1. Abre la consola del navegador (F12)
 * 2. Copia y pega este código en la consola
 * 3. Los datos de prueba se cargarán automáticamente
 * 
 * O incluye en index.html antes de app.js:
 * <script src="js/sample-data.js"></script>
 */

// Datos de ejemplo para pruebas
const SAMPLE_INCIDENTS = [
    {
        id: 'INC-1722051200000-5432',
        date: '2024-07-06',
        time: '14:30',
        location: 'Entrada principal, Piso 1',
        type: 'acceso_no_autorizado',
        description: 'Persona desconocida intentó acceder al área de servidores sin credenciales. El vigilante detuvo al individuo y se procedió a documentar el incidente. La persona fue identificada como vendedor que se equivocó de edificio.',
        operator: 'Carlos Mendoza López',
        priority: 'alta',
        status: 'completado',
        createdAt: '2024-07-06T14:35:00.000Z',
        updatedAt: '2024-07-06T15:00:00.000Z',
        aiAnalysis: null,
        notes: []
    },
    {
        id: 'INC-1722051300000-7821',
        date: '2024-07-05',
        time: '22:45',
        location: 'Estacionamiento trasero',
        type: 'comportamiento_sospechoso',
        description: 'Reporte de dos individuos merodeando en el estacionamiento trasero durante la madrugada. Las cámaras captaron movimientos sospechosos alrededor de vehículos. Se activaron las luces de seguridad y los individuos huyeron. Área inspeccionada sin evidencia de daño.',
        operator: 'Patricia García Rodríguez',
        priority: 'critica',
        status: 'completado',
        createdAt: '2024-07-05T22:50:00.000Z',
        updatedAt: '2024-07-05T23:30:00.000Z',
        aiAnalysis: null,
        notes: []
    },
    {
        id: 'INC-1722051400000-3456',
        date: '2024-07-05',
        time: '10:15',
        location: 'Oficina de administración, Piso 2',
        type: 'daño_propiedad',
        description: 'Se detectó vandalismos en las paredes del área de recepción. Múltiples rayones y escrituras con marcador permanente. Se limpió el área y se revisaron las cámaras de seguridad para identificar al responsable. Evidencia documentada con fotografías.',
        operator: 'Miguel Ángel Sánchez',
        priority: 'media',
        status: 'en_progreso',
        createdAt: '2024-07-05T10:20:00.000Z',
        updatedAt: '2024-07-05T11:00:00.000Z',
        aiAnalysis: null,
        notes: []
    },
    {
        id: 'INC-1722051500000-8765',
        date: '2024-07-04',
        time: '09:30',
        location: 'Almacén de inventario',
        type: 'intento_robo',
        description: 'Alarma de seguridad activada en la sección de dispositivos electrónicos. Se encontró personal no autorizado intentando desconectar una caja de herramientas de seguridad. Personal de seguridad intervino inmediatamente. Individuo fue detenido y se procedió a llamar a las autoridades. Inventario verificado sin pérdidas.',
        operator: 'Roberto Flores Jiménez',
        priority: 'critica',
        status: 'completado',
        createdAt: '2024-07-04T09:35:00.000Z',
        updatedAt: '2024-07-04T10:15:00.000Z',
        aiAnalysis: null,
        notes: []
    },
    {
        id: 'INC-1722051600000-2109',
        date: '2024-07-03',
        time: '17:20',
        location: 'Pasillo central, Piso 1',
        type: 'accidente',
        description: 'Empleado se desmayó en el pasillo central. Se brindó primeros auxilios inmediatos. Se contactó a emergencias. Ambulancia llegó en 5 minutos. Paciente fue trasladado al hospital para evaluación. Área fue limpiada y desinfectada. Seguimiento con la familia del empleado.',
        operator: 'Ana María Torres Ruiz',
        priority: 'alta',
        status: 'completado',
        createdAt: '2024-07-03T17:25:00.000Z',
        updatedAt: '2024-07-03T18:00:00.000Z',
        aiAnalysis: null,
        notes: []
    },
    {
        id: 'INC-1722051700000-5234',
        date: '2024-07-02',
        time: '16:45',
        location: 'Sala de conferencias A',
        type: 'falla_seguridad',
        description: 'Sistema de control de acceso de la sala de conferencias presentó fallo. Puerta permaneció bloqueada durante 2 horas. Personal fue desalojado por las escaleras de emergencia. Técnicos de mantenimiento repararon el sistema. Se reinstalaron protocolos de seguridad y se realizó prueba de funcionamiento.',
        operator: 'Fernando González López',
        priority: 'media',
        status: 'completado',
        createdAt: '2024-07-02T16:50:00.000Z',
        updatedAt: '2024-07-02T18:30:00.000Z',
        aiAnalysis: null,
        notes: []
    },
    {
        id: 'INC-1722051800000-9876',
        date: '2024-07-01',
        time: '11:00',
        location: 'Zona común, Piso 3',
        type: 'pelea_altercado',
        description: 'Altercado verbal que escaló a empujones entre dos empleados en la zona común. Personal de seguridad intervino inmediatamente separando a los individuos. Ambas partes fueron trasladadas a oficinas separadas. Se documentaron las versiones de ambos lados. Ambos empleados fueron enviados a casa por el día.',
        operator: 'Javier Ramírez Ortiz',
        priority: 'alta',
        status: 'completado',
        createdAt: '2024-07-01T11:05:00.000Z',
        updatedAt: '2024-07-01T12:00:00.000Z',
        aiAnalysis: null,
        notes: []
    },
    {
        id: 'INC-1722051900000-1234',
        date: '2024-06-30',
        time: '15:30',
        location: 'Recepción, Piso 1',
        type: 'otro',
        description: 'Visitante reportó haber encontrado una billetera en la recepción. Billetera contenía documentos de identidad y dinero en efectivo. Personal de seguridad lo reportó y la billetera fue entregada a la administración. Se intentó contactar al propietario de la billetera.',
        operator: 'Sofía Méndez Sánchez',
        priority: 'baja',
        status: 'completado',
        createdAt: '2024-06-30T15:35:00.000Z',
        updatedAt: '2024-06-30T16:15:00.000Z',
        aiAnalysis: null,
        notes: []
    }
];

/**
 * Carga datos de ejemplo en la aplicación
 */
function loadSampleData() {
    try {
        const manager = getIncidentManager();
        
        // Limpiar datos anteriores
        manager.clearAllIncidents();
        
        // Cargar datos de ejemplo
        manager.incidents = SAMPLE_INCIDENTS;
        manager.saveIncidentsToStorage();
        
        // Actualizar UI
        if (updateRecentIncidentsList) {
            updateRecentIncidentsList();
        }
        if (updateDashboardStats) {
            updateDashboardStats();
        }
        
        console.log(`✅ ${SAMPLE_INCIDENTS.length} incidentes de ejemplo cargados`);
        return true;
    } catch (error) {
        console.error('❌ Error al cargar datos de ejemplo:', error);
        return false;
    }
}

/**
 * Exporta datos de ejemplo como JSON
 */
function exportSampleDataAsJSON() {
    const json = JSON.stringify(SAMPLE_INCIDENTS, null, 2);
    console.log(json);
    return json;
}

/**
 * Descarga datos de ejemplo como archivo
 */
function downloadSampleData() {
    try {
        const json = JSON.stringify(SAMPLE_INCIDENTS, null, 2);
        const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'sample-incidents.json');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        console.log('✅ Archivo de datos de ejemplo descargado');
    } catch (error) {
        console.error('❌ Error al descargar datos de ejemplo:', error);
    }
}

/**
 * Muestra estadísticas de los datos de ejemplo
 */
function showSampleDataStats() {
    const stats = {
        total: SAMPLE_INCIDENTS.length,
        byPriority: {
            baja: SAMPLE_INCIDENTS.filter(i => i.priority === 'baja').length,
            media: SAMPLE_INCIDENTS.filter(i => i.priority === 'media').length,
            alta: SAMPLE_INCIDENTS.filter(i => i.priority === 'alta').length,
            critica: SAMPLE_INCIDENTS.filter(i => i.priority === 'critica').length
        },
        byType: {
            acceso_no_autorizado: SAMPLE_INCIDENTS.filter(i => i.type === 'acceso_no_autorizado').length,
            intento_robo: SAMPLE_INCIDENTS.filter(i => i.type === 'intento_robo').length,
            daño_propiedad: SAMPLE_INCIDENTS.filter(i => i.type === 'daño_propiedad').length,
            comportamiento_sospechoso: SAMPLE_INCIDENTS.filter(i => i.type === 'comportamiento_sospechoso').length,
            falla_seguridad: SAMPLE_INCIDENTS.filter(i => i.type === 'falla_seguridad').length,
            accidente: SAMPLE_INCIDENTS.filter(i => i.type === 'accidente').length,
            pelea_altercado: SAMPLE_INCIDENTS.filter(i => i.type === 'pelea_altercado').length,
            otro: SAMPLE_INCIDENTS.filter(i => i.type === 'otro').length
        },
        byStatus: {
            pendiente: SAMPLE_INCIDENTS.filter(i => i.status === 'pendiente').length,
            en_progreso: SAMPLE_INCIDENTS.filter(i => i.status === 'en_progreso').length,
            completado: SAMPLE_INCIDENTS.filter(i => i.status === 'completado').length
        }
    };
    
    console.table(stats);
    return stats;
}

// ============================================
// INSTRUCCIONES DE USO
// ============================================

console.log(`
╔════════════════════════════════════════════╗
║       DATOS DE EJEMPLO - SAMPLE DATA      ║
║════════════════════════════════════════════╝

COMANDOS DISPONIBLES EN CONSOLA:

1. Cargar datos de ejemplo:
   loadSampleData()

2. Ver estadísticas:
   showSampleDataStats()

3. Exportar como JSON:
   exportSampleDataAsJSON()

4. Descargar archivo JSON:
   downloadSampleData()

5. Ver todos los incidentes:
   console.table(SAMPLE_INCIDENTS)

6. Limpiar datos:
   getIncidentManager().clearAllIncidents()
   updateRecentIncidentsList()

════════════════════════════════════════════
`);
