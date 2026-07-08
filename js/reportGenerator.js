/**
 * ============================================
 * REPORT_GENERATOR.JS - Generador de Reportes
 * ============================================
 * Genera reportes de incidentes en HTML
 * con formato profesional y exportables.
 */

// ============================================
// CLASE GENERADOR DE REPORTES
// ============================================

class ReportGenerator {
    /**
     * Constructor
     */
    constructor() {
        this.currentReport = null;
    }

    /**
     * Genera un informe a partir de datos de incidente
     * @param {Object} incidentData - Datos del incidente
     * @returns {Object} Objeto del informe generado
     */
    generateReport(incidentData) {
        const incident = getIncidentManager().createIncident(incidentData);
        
        this.currentReport = {
            incident: incident,
            generatedAt: new Date().toISOString(),
            htmlContent: this.generateReportHTML(incident)
        };

        return this.currentReport;
    }

    /**
     * Genera el HTML del informe
     * @param {Object} incident - Objeto del incidente
     * @returns {string} HTML del informe
     */
    generateReportHTML(incident) {
        const incidentType = getIncidentTypeById(incident.type);
        const priorityLevel = getPriorityLevelById(incident.priority);
        
        const html = `
        <div class="report-header">
            <div class="report-title">
                <i class="fas fa-file-pdf me-2"></i>INFORME DE SEGURIDAD
            </div>
            <div class="incident-number">
                ID de Incidente: <strong>${escapeHTML(incident.id)}</strong>
            </div>
        </div>

        <div class="report-section">
            <div class="report-section-title">
                <i class="fas fa-info-circle me-2"></i>Información General
            </div>
            
            <div class="report-item">
                <div class="report-label">Fecha:</div>
                <div class="report-value">${escapeHTML(formatDate(incident.date))}</div>
            </div>
            
            <div class="report-item">
                <div class="report-label">Hora:</div>
                <div class="report-value">${escapeHTML(incident.time)}</div>
            </div>
            
            <div class="report-item">
                <div class="report-label">Lugar:</div>
                <div class="report-value">${escapeHTML(incident.location)}</div>
            </div>
        </div>

        <div class="report-section">
            <div class="report-section-title">
                <i class="fas fa-exclamation-triangle me-2"></i>Detalles del Incidente
            </div>
            
            <div class="report-item">
                <div class="report-label">Tipo:</div>
                <div class="report-value">
                    <i class="fas ${escapeHTML(incidentType?.icon || 'fa-file')} me-2"></i>
                    ${escapeHTML(incidentType?.name || incident.type)}
                </div>
            </div>
            
            <div class="report-item">
                <div class="report-label">Descripción:</div>
                <div class="report-value">${escapeHTML(incident.description)}</div>
            </div>
        </div>

        <div class="report-section">
            <div class="report-section-title">
                <i class="fas fa-tasks me-2"></i>Estado del Incidente
            </div>
            
            <div class="report-item">
                <div class="report-label">Operador:</div>
                <div class="report-value">${escapeHTML(incident.operator)}</div>
            </div>
            
            <div class="report-item">
                <div class="report-label">Prioridad:</div>
                <div class="report-value">
                    <span class="priority-badge ${escapeHTML(incident.priority)}">
                        <i class="fas ${escapeHTML(priorityLevel?.icon || 'fa-flag')} me-1"></i>
                        ${escapeHTML(priorityLevel?.name || incident.priority)}
                    </span>
                </div>
            </div>
            
            <div class="report-item">
                <div class="report-label">Estado:</div>
                <div class="report-value">
                    <span class="status-badge">
                        <i class="fas fa-check-circle me-1"></i>
                        ${this.getStatusLabel(incident.status)}
                    </span>
                </div>
            </div>
            
            <div class="report-item">
                <div class="report-label">Generado:</div>
                <div class="report-value">
                    ${escapeHTML(formatDate(incident.createdAt.split('T')[0]))}
                </div>
            </div>
        </div>

        ${incident.aiAnalysis ? this.generateAIAnalysisSection(incident.aiAnalysis) : ''}

        <div class="report-signature">
            <div class="report-section-title">
                <i class="fas fa-pen-fancy me-2"></i>Firma del Operador
            </div>
            
            <div class="mt-4">
                <div class="signature-line"></div>
                <div class="signature-label">
                    ${escapeHTML(incident.operator)}
                </div>
                <div class="signature-label mt-3" style="font-size: 0.85rem; color: #999;">
                    ${escapeHTML(formatDate(incident.createdAt.split('T')[0]))}
                </div>
            </div>
        </div>
        `;

        return html;
    }

    /**
     * Genera sección de análisis IA
     * @param {Object} analysis - Análisis de IA
     * @returns {string} HTML de análisis
     */
    generateAIAnalysisSection(analysis) {
        if (!analysis) return '';

        return `
        <div class="report-section">
            <div class="report-section-title">
                <i class="fas fa-robot me-2"></i>Análisis de IA
            </div>
            
            ${analysis.summary ? `
                <div class="report-item">
                    <div class="report-label">Resumen:</div>
                    <div class="report-value">${escapeHTML(analysis.summary)}</div>
                </div>
            ` : ''}
            
            ${analysis.keywords && analysis.keywords.length > 0 ? `
                <div class="report-item">
                    <div class="report-label">Palabras Clave:</div>
                    <div class="report-value">
                        ${analysis.keywords.map(kw => 
                            `<span class="badge bg-secondary me-2" style="display: inline-block; margin-top: 4px;">${escapeHTML(kw)}</span>`
                        ).join('')}
                    </div>
                </div>
            ` : ''}
            
            ${analysis.recommendation ? `
                <div class="report-item">
                    <div class="report-label">Recomendación:</div>
                    <div class="report-value">${escapeHTML(analysis.recommendation)}</div>
                </div>
            ` : ''}
        </div>
        `;
    }

    /**
     * Obtiene etiqueta de estado
     * @param {string} status - Estado
     * @returns {string} Etiqueta legible
     */
    getStatusLabel(status) {
        const labels = {
            [CONFIG.INCIDENT.STATUS_PENDING]: 'Pendiente',
            [CONFIG.INCIDENT.STATUS_IN_PROGRESS]: 'En Progreso',
            [CONFIG.INCIDENT.STATUS_COMPLETED]: 'Completado',
            [CONFIG.INCIDENT.STATUS_ARCHIVED]: 'Archivado'
        };
        return labels[status] || status;
    }

    /**
     * Obtiene el informe actual en HTML
     * @returns {string} HTML del informe
     */
    getCurrentReportHTML() {
        return this.currentReport?.htmlContent || '';
    }

    /**
     * Exporta el informe a PDF (Usando print API)
     * @returns {void}
     */
    exportToPDF() {
        if (!this.currentReport) {
            showNotification(NOTIFICATION_MESSAGES.ERROR.REPORT_GENERATION_FAILED, 'error');
            return;
        }

        // Crear una ventana oculta para imprimir
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Informe - ${this.currentReport.incident.id}</title>
                <link rel="stylesheet" href="css/styles.css">
                <style>
                    body { margin: 0; padding: 20px; background: white; }
                    @media print {
                        body { margin: 0; padding: 0; }
                    }
                </style>
            </head>
            <body>
                <div class="report-preview">
                    ${this.currentReport.htmlContent}
                </div>
                <script>
                    window.print();
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    }

    /**
     * Descarga el informe como archivo HTML
     * @returns {void}
     */
    downloadAsHTML() {
        if (!this.currentReport) {
            showNotification(NOTIFICATION_MESSAGES.ERROR.REPORT_GENERATION_FAILED, 'error');
            return;
        }

        const htmlContent = `
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Informe - ${this.currentReport.incident.id}</title>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
            <style>
                body { 
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
                    padding: 20px;
                    background-color: #f5f7fa;
                }
                .report-preview {
                    background: white;
                    padding: 40px;
                    border-radius: 8px;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                    max-width: 800px;
                    margin: 0 auto;
                }
            </style>
        </head>
        <body>
            <div class="report-preview">
                ${this.currentReport.htmlContent}
            </div>
        </body>
        </html>
        `;

        const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `informe-${this.currentReport.incident.id}.html`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showNotification(NOTIFICATION_MESSAGES.SUCCESS.REPORT_DOWNLOADED, 'success');
    }

    /**
     * Descarga el informe como JSON
     * @returns {void}
     */
    downloadAsJSON() {
        if (!this.currentReport) {
            showNotification(NOTIFICATION_MESSAGES.ERROR.REPORT_GENERATION_FAILED, 'error');
            return;
        }

        const jsonContent = JSON.stringify(this.currentReport.incident, null, 2);
        const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `informe-${this.currentReport.incident.id}.json`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showNotification(NOTIFICATION_MESSAGES.SUCCESS.REPORT_DOWNLOADED, 'success');
    }

    /**
     * Obtiene todos los reportes
     * @returns {Array} Array de reportes
     */
    getAllReports() {
        return getIncidentManager().getAllIncidents().map(incident => ({
            incident: incident,
            htmlContent: this.generateReportHTML(incident)
        }));
    }

    /**
     * Obtiene reportes del período especificado
     * @param {string} startDate - Fecha inicio
     * @param {string} endDate - Fecha fin
     * @returns {Array} Array de reportes
     */
    getReportsByDateRange(startDate, endDate) {
        const incidents = getIncidentManager().getIncidentsByDateRange(startDate, endDate);
        return incidents.map(incident => ({
            incident: incident,
            htmlContent: this.generateReportHTML(incident)
        }));
    }

    /**
     * Limpia el informe actual
     */
    clearCurrentReport() {
        this.currentReport = null;
    }
}

// ============================================
// INSTANCIA GLOBAL DEL GENERADOR
// ============================================

let reportGenerator = null;

/**
 * Obtiene la instancia del generador de reportes
 * @returns {ReportGenerator}
 */
function getReportGenerator() {
    if (!reportGenerator) {
        reportGenerator = new ReportGenerator();
    }
    return reportGenerator;
}

/**
 * Inicializa el generador de reportes
 */
function initializeReportGenerator() {
    reportGenerator = new ReportGenerator();
    log('ReportGenerator inicializado', 'info');
}
