/**
 * ============================================
 * INCIDENT_MANAGER.JS - Gestión de Incidentes
 * ============================================
 * Gestiona la creación, almacenamiento y 
 * recuperación de incidentes en la aplicación.
 */

// ============================================
// CLASE DE GESTOR DE INCIDENTES
// ============================================

class IncidentManager {
    /**
     * Constructor del gestor
     */
    constructor() {
        this.incidents = [];
        this.currentIncident = null;
        this.loadIncidentsFromStorage();
    }

    /**
     * Carga incidentes desde el almacenamiento
     */
    loadIncidentsFromStorage() {
        this.incidents = storageGet('incidents', []) || [];
        log(`${this.incidents.length} incidentes cargados desde storage`, 'info');
    }

    /**
     * Guarda incidentes en el almacenamiento
     * @returns {boolean} Éxito de la operación
     */
    saveIncidentsToStorage() {
        return storageSet('incidents', this.incidents);
    }

    /**
     * Crea un nuevo incidente
     * @param {Object} data - Datos del incidente
     * @returns {Object} Incidente creado
     */
    createIncident(data) {
        const incident = {
            id: generateIncidentId(),
            date: data.date,
            time: data.time,
            location: data.location,
            type: data.type,
            description: data.description,
            operator: data.operator,
            priority: data.priority,
            status: CONFIG.INCIDENT.STATUS_PENDING,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            aiAnalysis: null, // Reservado para análisis de IA
            notes: [] // Para notas futuras
        };

        this.incidents.push(incident);
        this.currentIncident = incident;
        this.saveIncidentsToStorage();
        
        log(`Incidente creado: ${incident.id}`, 'info');
        return incident;
    }

    /**
     * Obtiene un incidente por ID
     * @param {string} id - ID del incidente
     * @returns {Object|null} Incidente encontrado
     */
    getIncidentById(id) {
        return this.incidents.find(inc => inc.id === id) || null;
    }

    /**
     * Obtiene todos los incidentes
     * @returns {Array} Lista de incidentes
     */
    getAllIncidents() {
        return [...this.incidents];
    }

    /**
     * Obtiene incidentes recientes (últimos 10)
     * @returns {Array} Últimos 10 incidentes ordenados por fecha
     */
    getRecentIncidents(limit = 10) {
        return this.incidents
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, limit);
    }

    /**
     * Obtiene incidentes por prioridad
     * @param {string} priority - Nivel de prioridad
     * @returns {Array} Incidentes filtrados
     */
    getIncidentsByPriority(priority) {
        return this.incidents.filter(inc => inc.priority === priority);
    }

    /**
     * Obtiene incidentes por tipo
     * @param {string} type - Tipo de incidente
     * @returns {Array} Incidentes filtrados
     */
    getIncidentsByType(type) {
        return this.incidents.filter(inc => inc.type === type);
    }

    /**
     * Obtiene incidentes por rango de fechas
     * @param {string} startDate - Fecha inicio (YYYY-MM-DD)
     * @param {string} endDate - Fecha fin (YYYY-MM-DD)
     * @returns {Array} Incidentes filtrados
     */
    getIncidentsByDateRange(startDate, endDate) {
        return this.incidents.filter(inc => {
            return inc.date >= startDate && inc.date <= endDate;
        });
    }

    /**
     * Actualiza un incidente
     * @param {string} id - ID del incidente
     * @param {Object} updates - Cambios a realizar
     * @returns {Object|null} Incidente actualizado
     */
    updateIncident(id, updates) {
        const incident = this.getIncidentById(id);
        if (!incident) return null;

        Object.assign(incident, updates, {
            updatedAt: new Date().toISOString()
        });

        this.saveIncidentsToStorage();
        log(`Incidente actualizado: ${id}`, 'info');
        return incident;
    }

    /**
     * Elimina un incidente
     * @param {string} id - ID del incidente
     * @returns {boolean} Éxito de la operación
     */
    deleteIncident(id) {
        const index = this.incidents.findIndex(inc => inc.id === id);
        if (index === -1) return false;

        this.incidents.splice(index, 1);
        this.saveIncidentsToStorage();
        
        if (this.currentIncident?.id === id) {
            this.currentIncident = null;
        }

        log(`Incidente eliminado: ${id}`, 'info');
        return true;
    }

    /**
     * Cambia el estado de un incidente
     * @param {string} id - ID del incidente
     * @param {string} status - Nuevo estado
     * @returns {Object|null} Incidente actualizado
     */
    updateIncidentStatus(id, status) {
        return this.updateIncident(id, { status });
    }

    /**
     * Agrega análisis de IA a un incidente (Preparado para API)
     * @param {string} id - ID del incidente
     * @param {Object} analysis - Análisis de IA
     * @returns {Object|null} Incidente actualizado
     */
    addAIAnalysis(id, analysis) {
        return this.updateIncident(id, { aiAnalysis: analysis });
    }

    /**
     * Obtiene estadísticas de incidentes
     * @returns {Object} Estadísticas
     */
    getStatistics() {
        const stats = {
            total: this.incidents.length,
            byPriority: {},
            byType: {},
            byStatus: {},
            todayCount: 0,
            thisWeekCount: 0,
            thisMonthCount: 0
        };

        // Inicializar contadores
        Object.keys(PRIORITY_LEVELS).forEach(key => {
            stats.byPriority[PRIORITY_LEVELS[key].id] = 0;
        });

        Object.keys(INCIDENT_TYPES).forEach(key => {
            stats.byType[INCIDENT_TYPES[key].id] = 0;
        });

        stats.byStatus[CONFIG.INCIDENT.STATUS_PENDING] = 0;
        stats.byStatus[CONFIG.INCIDENT.STATUS_IN_PROGRESS] = 0;
        stats.byStatus[CONFIG.INCIDENT.STATUS_COMPLETED] = 0;
        stats.byStatus[CONFIG.INCIDENT.STATUS_ARCHIVED] = 0;

        // Contar incidentes
        const now = new Date();
        const today = getTodayDate();
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

        this.incidents.forEach(incident => {
            stats.byPriority[incident.priority]++;
            stats.byType[incident.type]++;
            stats.byStatus[incident.status]++;

            const incidentDate = new Date(incident.date);
            if (incident.date === today) stats.todayCount++;
            if (incidentDate >= oneWeekAgo) stats.thisWeekCount++;
            if (incidentDate >= oneMonthAgo) stats.thisMonthCount++;
        });

        return stats;
    }

    /**
     * Busca incidentes por término
     * @param {string} term - Término de búsqueda
     * @returns {Array} Incidentes que coinciden
     */
    searchIncidents(term) {
        const searchTerm = term.toLowerCase();
        return this.incidents.filter(incident => {
            return incident.id.toLowerCase().includes(searchTerm) ||
                   incident.location.toLowerCase().includes(searchTerm) ||
                   incident.description.toLowerCase().includes(searchTerm) ||
                   incident.operator.toLowerCase().includes(searchTerm);
        });
    }

    /**
     * Exporta incidentes a JSON
     * @param {Array} incidents - Incidentes a exportar (todos si no se especifica)
     * @returns {string} JSON de incidentes
     */
    exportToJSON(incidents = null) {
        const data = incidents || this.incidents;
        return JSON.stringify(data, null, 2);
    }

    /**
     * Importa incidentes desde JSON
     * @param {string} jsonString - JSON de incidentes
     * @returns {boolean} Éxito de la operación
     */
    importFromJSON(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            if (Array.isArray(data)) {
                this.incidents = data;
                this.saveIncidentsToStorage();
                log(`${data.length} incidentes importados`, 'info');
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error al importar JSON:', error);
            return false;
        }
    }

    /**
     * Limpia todos los incidentes
     * @returns {boolean} Éxito de la operación
     */
    clearAllIncidents() {
        this.incidents = [];
        this.currentIncident = null;
        this.saveIncidentsToStorage();
        log('Todos los incidentes han sido eliminados', 'warn');
        return true;
    }

    /**
     * Obtiene el incidente actual
     * @returns {Object|null} Incidente actual
     */
    getCurrentIncident() {
        return this.currentIncident;
    }

    /**
     * Establece el incidente actual
     * @param {string} id - ID del incidente
     * @returns {boolean} Éxito de la operación
     */
    setCurrentIncident(id) {
        const incident = this.getIncidentById(id);
        if (incident) {
            this.currentIncident = incident;
            return true;
        }
        return false;
    }
}

// ============================================
// INSTANCIA GLOBAL DEL GESTOR
// ============================================

let incidentManager = null;

/**
 * Obtiene la instancia del gestor de incidentes
 * @returns {IncidentManager}
 */
function getIncidentManager() {
    if (!incidentManager) {
        incidentManager = new IncidentManager();
    }
    return incidentManager;
}

/**
 * Inicializa el gestor de incidentes
 */
function initializeIncidentManager() {
    incidentManager = new IncidentManager();
    log(`IncidentManager inicializado con ${incidentManager.getAllIncidents().length} incidentes`, 'info');
}
