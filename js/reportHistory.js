/**
 * ============================================
 * REPORT_HISTORY.JS - Historial de Reportes
 * ============================================
 * Gestiona el historial de reportes generados
 * con análisis de IA, usando LocalStorage.
 * 
 * Funcionalidades:
 * - Guardar reportes con análisis
 * - Recuperar reportes
 * - Búsqueda y filtrado
 * - Exportación de historial
 */

class ReportHistory {
    /**
     * Constructor
     */
    constructor() {
        this.reports = [];
        this.maxReports = 100; // Límite de reportes guardados
        this.loadReports();
    }

    /**
     * Carga reportes del almacenamiento
     */
    loadReports() {
        try {
            this.reports = storageGet('ai_reports', []) || [];
            log(`${this.reports.length} reportes cargados del historial`, 'info');
        } catch (error) {
            console.error('Error cargando reportes:', error);
            this.reports = [];
        }
    }

    /**
     * Guarda los reportes en almacenamiento
     * @returns {boolean} Éxito de operación
     */
    saveReports() {
        try {
            // Limitar a últimos N reportes
            if (this.reports.length > this.maxReports) {
                this.reports = this.reports.slice(-this.maxReports);
            }
            return storageSet('ai_reports', this.reports);
        } catch (error) {
            console.error('Error guardando reportes:', error);
            return false;
        }
    }

    /**
     * Agrega un nuevo reporte al historial
     * @param {Object} incident - Incidente
     * @param {Object} analysis - Análisis de IA
     * @param {Object} metadata - Metadatos adicionales
     * @returns {Object} Reporte guardado
     */
    addReport(incident, analysis, metadata = {}) {
        try {
            const report = {
                id: `REPORT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                incidentId: incident.id,
                incident: {
                    id: incident.id,
                    type: incident.type,
                    date: incident.date,
                    time: incident.time,
                    location: incident.location,
                    operator: incident.operator,
                    priority: incident.priority,
                    description: incident.description
                },
                analysis: analysis,
                metadata: {
                    ...metadata,
                    aiProvider: metadata.aiProvider || CONFIG.AI.PROVIDER,
                    timestamp: new Date().toISOString(),
                    userAgent: navigator.userAgent.substring(0, 100)
                },
                status: 'completed',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };

            this.reports.push(report);
            this.saveReports();
            
            log(`Reporte ${report.id} agregado al historial`, 'info');
            return report;

        } catch (error) {
            console.error('Error agregando reporte:', error);
            return null;
        }
    }

    /**
     * Obtiene un reporte por ID
     * @param {string} reportId - ID del reporte
     * @returns {Object|null} Reporte encontrado
     */
    getReportById(reportId) {
        return this.reports.find(r => r.id === reportId) || null;
    }

    /**
     * Obtiene todos los reportes
     * @returns {Array} Lista de reportes
     */
    getAllReports() {
        return [...this.reports];
    }

    /**
     * Obtiene reportes recientes
     * @param {number} limit - Cantidad de reportes
     * @returns {Array} Reportes ordenados por fecha
     */
    getRecentReports(limit = 10) {
        return this.reports
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, limit);
    }

    /**
     * Busca reportes por término
     * @param {string} searchTerm - Término de búsqueda
     * @returns {Array} Reportes que coinciden
     */
    searchReports(searchTerm) {
        const term = searchTerm.toLowerCase();
        return this.reports.filter(report => {
            return (
                report.id.toLowerCase().includes(term) ||
                report.incident.location.toLowerCase().includes(term) ||
                report.incident.operator.toLowerCase().includes(term) ||
                report.incident.description.toLowerCase().includes(term) ||
                report.incidentId.toLowerCase().includes(term)
            );
        });
    }

    /**
     * Filtra reportes por rango de fechas
     * @param {string} startDate - Fecha inicio
     * @param {string} endDate - Fecha fin
     * @returns {Array} Reportes filtrados
     */
    filterByDateRange(startDate, endDate) {
        return this.reports.filter(report => {
            const reportDate = report.incident.date;
            return reportDate >= startDate && reportDate <= endDate;
        });
    }

    /**
     * Filtra reportes por tipo de incidente
     * @param {string} type - Tipo de incidente
     * @returns {Array} Reportes filtrados
     */
    filterByType(type) {
        return this.reports.filter(report => 
            report.incident.type === type
        );
    }

    /**
     * Filtra reportes por proveedor de IA
     * @param {string} provider - Proveedor de IA
     * @returns {Array} Reportes filtrados
     */
    filterByProvider(provider) {
        return this.reports.filter(report => 
            report.metadata.aiProvider === provider
        );
    }

    /**
     * Filtra reportes por operador
     * @param {string} operator - Nombre del operador
     * @returns {Array} Reportes filtrados
     */
    filterByOperator(operator) {
        return this.reports.filter(report => 
            report.incident.operator.toLowerCase().includes(operator.toLowerCase())
        );
    }

    /**
     * Obtiene estadísticas del historial
     * @returns {Object} Estadísticas
     */
    getStatistics() {
        const stats = {
            totalReports: this.reports.length,
            byProvider: {},
            byType: {},
            byOperator: {},
            averageTimePerReport: 0,
            oldestReport: null,
            newestReport: null,
            storageUsed: JSON.stringify(this.reports).length
        };

        if (this.reports.length === 0) {
            return stats;
        }

        // Contar por proveedor
        this.reports.forEach(report => {
            const provider = report.metadata?.aiProvider || 'unknown';
            stats.byProvider[provider] = (stats.byProvider[provider] || 0) + 1;

            const type = report.incident.type || 'unknown';
            stats.byType[type] = (stats.byType[type] || 0) + 1;

            const operator = report.incident.operator || 'unknown';
            stats.byOperator[operator] = (stats.byOperator[operator] || 0) + 1;
        });

        // Fechas
        const dates = this.reports.map(r => new Date(r.createdAt));
        stats.oldestReport = new Date(Math.min(...dates)).toISOString();
        stats.newestReport = new Date(Math.max(...dates)).toISOString();

        return stats;
    }

    /**
     * Actualiza metadatos de un reporte
     * @param {string} reportId - ID del reporte
     * @param {Object} updates - Cambios
     * @returns {Object|null} Reporte actualizado
     */
    updateReport(reportId, updates) {
        const report = this.getReportById(reportId);
        if (!report) return null;

        Object.assign(report, updates, {
            updatedAt: new Date().toISOString()
        });

        this.saveReports();
        return report;
    }

    /**
     * Elimina un reporte
     * @param {string} reportId - ID del reporte
     * @returns {boolean} Éxito de operación
     */
    deleteReport(reportId) {
        const index = this.reports.findIndex(r => r.id === reportId);
        if (index === -1) return false;

        this.reports.splice(index, 1);
        this.saveReports();
        return true;
    }

    /**
     * Elimina múltiples reportes
     * @param {Array} reportIds - IDs de reportes
     * @returns {number} Cantidad eliminada
     */
    deleteMultiple(reportIds) {
        const initialCount = this.reports.length;
        this.reports = this.reports.filter(r => !reportIds.includes(r.id));
        const deleted = initialCount - this.reports.length;
        
        if (deleted > 0) {
            this.saveReports();
        }
        
        return deleted;
    }

    /**
     * Limpia todo el historial
     * @returns {number} Cantidad de reportes eliminados
     */
    clearAll() {
        const count = this.reports.length;
        this.reports = [];
        this.saveReports();
        log(`${count} reportes eliminados del historial`, 'warn');
        return count;
    }

    /**
     * Exporta historial completo como JSON
     * @returns {string} JSON del historial
     */
    exportAsJSON() {
        return JSON.stringify({
            version: CONFIG.APP_VERSION,
            exportedAt: new Date().toISOString(),
            totalReports: this.reports.length,
            reports: this.reports
        }, null, 2);
    }

    /**
     * Importa historial desde JSON
     * @param {string} jsonString - JSON a importar
     * @returns {boolean} Éxito de operación
     */
    importFromJSON(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            if (data.reports && Array.isArray(data.reports)) {
                this.reports = data.reports;
                this.saveReports();
                log(`${data.reports.length} reportes importados`, 'info');
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error importando JSON:', error);
            return false;
        }
    }

    /**
     * Descarga historial como archivo JSON
     * @param {string} filename - Nombre del archivo
     */
    downloadAsJSON(filename = `historial-reportes-${new Date().getTime()}.json`) {
        const json = this.exportAsJSON();
        const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    /**
     * Exporta historial como CSV
     * @returns {string} CSV del historial
     */
    exportAsCSV() {
        let csv = 'ID Reporte,ID Incidente,Tipo,Fecha,Operador,Proveedor IA,Creado\n';

        this.reports.forEach(report => {
            const row = [
                report.id,
                report.incident.id,
                report.incident.type,
                report.incident.date,
                report.incident.operator,
                report.metadata?.aiProvider || 'N/A',
                report.createdAt
            ].map(cell => `"${String(cell).replace(/"/g, '""')}"`);

            csv += row.join(',') + '\n';
        });

        return csv;
    }

    /**
     * Descarga historial como CSV
     * @param {string} filename - Nombre del archivo
     */
    downloadAsCSV(filename = `historial-reportes-${new Date().getTime()}.csv`) {
        const csv = this.exportAsCSV();
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    /**
     * Obtiene información de uso de almacenamiento
     * @returns {Object} Información de almacenamiento
     */
    getStorageInfo() {
        const json = JSON.stringify(this.reports);
        const bytes = new Blob([json]).size;
        const kb = (bytes / 1024).toFixed(2);
        const mb = (bytes / 1024 / 1024).toFixed(2);

        return {
            bytes: bytes,
            kilobytes: kb,
            megabytes: mb,
            reportCount: this.reports.length,
            averageSize: this.reports.length > 0 
                ? (bytes / this.reports.length).toFixed(2) 
                : 0
        };
    }

    /**
     * Limpia almacenamiento eliminando reportes antiguos
     * @param {number} daysOld - Días para considerar como antiguo
     * @returns {number} Cantidad eliminada
     */
    cleanupOldReports(daysOld = 30) {
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - daysOld);

        const initialCount = this.reports.length;
        this.reports = this.reports.filter(report => {
            return new Date(report.createdAt) > cutoffDate;
        });

        const deleted = initialCount - this.reports.length;
        if (deleted > 0) {
            this.saveReports();
            log(`${deleted} reportes antiguos eliminados`, 'info');
        }

        return deleted;
    }

    /**
     * Verifica integridad del historial
     * @returns {Object} Resultado de verificación
     */
    validateIntegrity() {
        const results = {
            valid: true,
            issues: [],
            totalReports: this.reports.length
        };

        this.reports.forEach((report, index) => {
            if (!report.id) {
                results.issues.push(`Reporte ${index}: falta ID`);
                results.valid = false;
            }
            if (!report.incident) {
                results.issues.push(`Reporte ${index}: falta información de incidente`);
                results.valid = false;
            }
            if (!report.createdAt) {
                results.issues.push(`Reporte ${index}: falta fecha de creación`);
                results.valid = false;
            }
        });

        return results;
    }
}

// ============================================
// INSTANCIA GLOBAL DEL HISTORIAL
// ============================================

let reportHistory = null;

/**
 * Obtiene la instancia del historial
 * @returns {ReportHistory}
 */
function getReportHistory() {
    if (!reportHistory) {
        reportHistory = new ReportHistory();
    }
    return reportHistory;
}

/**
 * Inicializa el historial de reportes
 */
function initializeReportHistory() {
    reportHistory = new ReportHistory();
    log('ReportHistory inicializado', 'info');
}
