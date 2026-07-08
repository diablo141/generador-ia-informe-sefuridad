/**
 * ============================================
 * PDF_GENERATOR.JS - Generación de Reportes PDF
 * ============================================
 * Genera PDFs profesionales con:
 * - Análisis de IA
 * - Información del incidente
 * - Diseño profesional
 * - Múltiples páginas si es necesario
 * 
 * Nota: Requiere librería html2pdf o jsPDF
 * Se puede hacer con print CSS también
 */

class PDFGenerator {
    /**
     * Constructor
     */
    constructor() {
        this.documentTitle = 'Informe de Seguridad';
        this.currentReport = null;
    }

    /**
     * Genera un PDF con informe completo
     * @param {Object} incident - Incidente
     * @param {Object} aiAnalysis - Análisis de IA
     * @returns {Promise<void>}
     */
    async generateCompletePDF(incident, aiAnalysis) {
        try {
            const htmlContent = this.buildHTMLContent(incident, aiAnalysis);
            await this.downloadPDF(htmlContent, `informe-${incident.id}.pdf`);
            showNotification('PDF generado y descargado', 'success');
        } catch (error) {
            console.error('Error generando PDF:', error);
            showNotification('Error al generar PDF', 'error');
        }
    }

    /**
     * Construye el contenido HTML para el PDF
     * @param {Object} incident - Incidente
     * @param {Object} analysis - Análisis de IA
     * @returns {string} HTML del PDF
     */
    buildHTMLContent(incident, analysis) {
        const incidentType = getIncidentTypeById(incident.type);
        const priorityLevel = getPriorityLevelById(incident.priority);

        return `
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${this.documentTitle}</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: 'Segoe UI', 'Roboto', sans-serif;
                    line-height: 1.6;
                    color: #333;
                    background: white;
                }

                .page {
                    page-break-after: always;
                    padding: 20mm;
                    background: white;
                }

                .page:last-child {
                    page-break-after: avoid;
                }

                /* HEADER */
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    padding-bottom: 20px;
                    border-bottom: 3px solid #0d1b2a;
                }

                .header h1 {
                    font-size: 28px;
                    color: #0d1b2a;
                    margin-bottom: 10px;
                }

                .header p {
                    color: #666;
                    font-size: 14px;
                }

                .incident-id {
                    background: #f5f5f5;
                    padding: 10px;
                    border-radius: 4px;
                    font-weight: bold;
                    margin-top: 10px;
                    font-size: 12px;
                }

                /* SECTIONS */
                .section {
                    margin-bottom: 30px;
                    page-break-inside: avoid;
                }

                .section-title {
                    font-size: 16px;
                    font-weight: bold;
                    color: #fff;
                    background: #003d82;
                    padding: 12px;
                    margin-bottom: 15px;
                    border-left: 4px solid #d32f2f;
                }

                .section-content {
                    background: #fafbfc;
                    padding: 15px;
                    border-left: 4px solid #003d82;
                }

                /* GRID DE INFORMACIÓN */
                .info-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                    margin-bottom: 15px;
                }

                .info-item {
                    background: white;
                    padding: 12px;
                    border: 1px solid #e0e0e0;
                    border-radius: 4px;
                }

                .info-label {
                    font-size: 11px;
                    font-weight: bold;
                    text-transform: uppercase;
                    color: #666;
                    margin-bottom: 5px;
                }

                .info-value {
                    font-size: 14px;
                    color: #333;
                    word-break: break-word;
                }

                /* BADGES */
                .badge {
                    display: inline-block;
                    padding: 6px 12px;
                    border-radius: 4px;
                    font-size: 12px;
                    font-weight: bold;
                    margin: 3px 0;
                }

                .badge-priority {
                    background: ${priorityLevel?.bgColor || '#f0f0f0'};
                    color: ${priorityLevel?.color || '#000'};
                }

                /* ANÁLISIS AI */
                .ai-section {
                    background: linear-gradient(135deg, #f5f7fa 0%, #eef2f5 100%);
                    padding: 15px;
                    border-radius: 6px;
                    margin-bottom: 15px;
                }

                .ai-section h4 {
                    font-size: 12px;
                    font-weight: bold;
                    color: #003d82;
                    text-transform: uppercase;
                    margin-bottom: 8px;
                    display: flex;
                    align-items: center;
                }

                .ai-section h4:before {
                    content: "🤖 ";
                    margin-right: 5px;
                }

                .ai-content {
                    font-size: 13px;
                    line-height: 1.5;
                    color: #333;
                    text-align: justify;
                }

                /* FOOTER */
                .footer {
                    margin-top: 40px;
                    padding-top: 20px;
                    border-top: 1px solid #ddd;
                    font-size: 10px;
                    color: #999;
                    text-align: center;
                }

                .signature-area {
                    margin-top: 40px;
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 40px;
                }

                .signature-line {
                    text-align: center;
                }

                .signature-line .line {
                    border-top: 1px solid #333;
                    margin: 30px 0 5px 0;
                }

                .signature-line .label {
                    font-size: 11px;
                    font-weight: bold;
                    color: #333;
                }

                /* TABLA */
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 15px 0;
                }

                table th {
                    background: #003d82;
                    color: white;
                    padding: 10px;
                    text-align: left;
                    font-size: 12px;
                    font-weight: bold;
                }

                table td {
                    padding: 10px;
                    border-bottom: 1px solid #e0e0e0;
                    font-size: 12px;
                }

                table tr:nth-child(even) {
                    background: #f9f9f9;
                }

                /* LISTA */
                ul, ol {
                    margin-left: 20px;
                    margin-bottom: 10px;
                    font-size: 13px;
                }

                li {
                    margin-bottom: 6px;
                }

                @media print {
                    body {
                        background: white;
                    }
                    .page {
                        padding: 15mm;
                    }
                }
            </style>
        </head>
        <body>
            <!-- PÁGINA 1: PORTADA Y INFO GENERAL -->
            <div class="page">
                <div class="header">
                    <h1>🔒 INFORME DE SEGURIDAD</h1>
                    <p>SecureReport AI - Sistema de Análisis de Incidentes</p>
                    <div class="incident-id">
                        ID de Incidente: ${escapeHTML(incident.id)}
                    </div>
                </div>

                <div class="section">
                    <div class="section-title">Información del Incidente</div>
                    <div class="section-content">
                        <div class="info-grid">
                            <div class="info-item">
                                <div class="info-label">Fecha</div>
                                <div class="info-value">${escapeHTML(formatDate(incident.date))}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Hora</div>
                                <div class="info-value">${escapeHTML(incident.time)}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Ubicación</div>
                                <div class="info-value">${escapeHTML(incident.location)}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Operador</div>
                                <div class="info-value">${escapeHTML(incident.operator)}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Tipo de Incidente</div>
                                <div class="info-value">
                                    ${escapeHTML(getIncidentTypeById(incident.type)?.name || incident.type)}
                                </div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Nivel de Prioridad</div>
                                <div class="info-value">
                                    <span class="badge badge-priority">
                                        ${escapeHTML(priorityLevel?.name || incident.priority)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <div class="section-title">Descripción del Incidente</div>
                    <div class="section-content">
                        <p>${escapeHTML(incident.description)}</p>
                    </div>
                </div>
            </div>

            <!-- PÁGINA 2: ANÁLISIS DE IA -->
            <div class="page">
                <div class="header">
                    <h1>Análisis de Inteligencia Artificial</h1>
                    <p>Generado: ${new Date().toLocaleString('es-ES')}</p>
                </div>

                ${analysis.executiveSummary ? `
                <div class="section">
                    <div class="section-title">📋 Resumen Ejecutivo</div>
                    <div class="ai-section">
                        <div class="ai-content">${escapeHTML(analysis.executiveSummary)}</div>
                    </div>
                </div>
                ` : ''}

                ${analysis.riskLevel ? `
                <div class="section">
                    <div class="section-title">⚠️ Clasificación de Riesgo</div>
                    <div class="ai-section">
                        <div class="ai-content">${escapeHTML(analysis.riskLevel)}</div>
                    </div>
                </div>
                ` : ''}

                ${analysis.possibleCauses ? `
                <div class="section">
                    <div class="section-title">🔍 Posibles Causas</div>
                    <div class="ai-section">
                        <div class="ai-content">${escapeHTML(analysis.possibleCauses)}</div>
                    </div>
                </div>
                ` : ''}
            </div>

            <!-- PÁGINA 3: RECOMENDACIONES Y ACCIONES -->
            <div class="page">
                <div class="header">
                    <h1>Recomendaciones y Acciones</h1>
                </div>

                ${analysis.recommendations ? `
                <div class="section">
                    <div class="section-title">🛡️ Recomendaciones de Seguridad</div>
                    <div class="ai-section">
                        <div class="ai-content">${escapeHTML(analysis.recommendations)}</div>
                    </div>
                </div>
                ` : ''}

                ${analysis.immediateActions ? `
                <div class="section">
                    <div class="section-title">⚡ Acciones Inmediatas</div>
                    <div class="ai-section">
                        <div class="ai-content">${escapeHTML(analysis.immediateActions)}</div>
                    </div>
                </div>
                ` : ''}

                ${analysis.observations ? `
                <div class="section">
                    <div class="section-title">📝 Observaciones Finales</div>
                    <div class="ai-section">
                        <div class="ai-content">${escapeHTML(analysis.observations)}</div>
                    </div>
                </div>
                ` : ''}

                <div class="signature-area">
                    <div class="signature-line">
                        <div class="label">Operador</div>
                        <div class="line"></div>
                        <div class="label">${escapeHTML(incident.operator)}</div>
                    </div>
                    <div class="signature-line">
                        <div class="label">Supervisor</div>
                        <div class="line"></div>
                        <div class="label">_________________</div>
                    </div>
                </div>

                <div class="footer">
                    <p>Informe generado automáticamente por SecureReport AI</p>
                    <p>Fecha: ${new Date().toLocaleString('es-ES')}</p>
                    <p>Este documento contiene información sensible y debe ser tratado confidencialmente</p>
                </div>
            </div>
        </body>
        </html>
        `;
    }

    /**
     * Descarga el PDF usando print API
     * @param {string} htmlContent - Contenido HTML
     * @param {string} filename - Nombre del archivo
     * @returns {Promise<void>}
     */
    async downloadPDF(htmlContent, filename) {
        return new Promise((resolve, reject) => {
            const printWindow = window.open('', '_blank');
            
            printWindow.document.write(htmlContent);
            printWindow.document.close();

            // Esperar a que cargue el contenido
            printWindow.onload = () => {
                printWindow.print();
                
                // Cerrar ventana después de imprimir
                setTimeout(() => {
                    printWindow.close();
                    resolve();
                }, 100);
            };

            printWindow.onerror = reject;
        });
    }

    /**
     * Genera y descarga PDF usando método alternativo (si html2pdf está disponible)
     * @param {Object} incident - Incidente
     * @param {Object} analysis - Análisis
     * @param {string} filename - Nombre del archivo
     * @returns {Promise<void>}
     */
    async downloadPDFAdvanced(incident, analysis, filename) {
        try {
            // Verificar si html2pdf está disponible
            if (typeof html2pdf === 'undefined') {
                log('html2pdf no disponible, usando método alternativo', 'warn');
                return this.generateCompletePDF(incident, analysis);
            }

            const element = document.createElement('div');
            element.innerHTML = this.buildHTMLContent(incident, analysis);

            const options = {
                margin: 10,
                filename: filename,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { 
                    orientation: 'portrait', 
                    unit: 'mm', 
                    format: 'a4' 
                }
            };

            await html2pdf().set(options).from(element).save();
            showNotification('PDF descargado correctamente', 'success');

        } catch (error) {
            console.error('Error en downloadPDFAdvanced:', error);
            throw error;
        }
    }

    /**
     * Exporta análisis como JSON
     * @param {Object} incident - Incidente
     * @param {Object} analysis - Análisis
     * @param {string} filename - Nombre del archivo
     */
    exportJSON(incident, analysis, filename = 'analisis.json') {
        const data = {
            incident: incident,
            analysis: analysis,
            exportedAt: new Date().toISOString(),
            provider: 'SecureReport AI',
            version: CONFIG.APP_VERSION
        };

        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        this.downloadFile(blob, filename);
    }

    /**
     * Exporta análisis como CSV
     * @param {Object} incident - Incidente
     * @param {Object} analysis - Análisis
     * @param {string} filename - Nombre del archivo
     */
    exportCSV(incident, analysis, filename = 'analisis.csv') {
        let csv = 'Sección,Contenido\n';
        
        csv += `"Información General","ID: ${incident.id}"\n`;
        csv += `"Fecha","${formatDate(incident.date)}"\n`;
        csv += `"Hora","${incident.time}"\n`;
        csv += `"Ubicación","${incident.location}"\n`;
        csv += `"Operador","${incident.operator}"\n`;
        csv += `"Tipo","${getIncidentTypeById(incident.type)?.name}"\n`;
        csv += `"Descripción","${incident.description.replace(/"/g, '""')}"\n\n`;
        
        Object.entries(analysis).forEach(([key, value]) => {
            if (value) {
                csv += `"${key}","${String(value).replace(/"/g, '""')}"\n`;
            }
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        this.downloadFile(blob, filename);
    }

    /**
     * Descarga un archivo
     * @param {Blob} blob - Contenido del archivo
     * @param {string} filename - Nombre del archivo
     */
    downloadFile(blob, filename) {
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
     * Obtiene información de exportación disponibles
     * @returns {Array} Formatos disponibles
     */
    getAvailableFormats() {
        return [
            { id: 'pdf', name: 'PDF', icon: 'fa-file-pdf', available: true },
            { id: 'json', name: 'JSON', icon: 'fa-code', available: true },
            { id: 'csv', name: 'CSV', icon: 'fa-table', available: true },
            { id: 'html', name: 'HTML', icon: 'fa-file-code', available: true }
        ];
    }
}

// ============================================
// INSTANCIA GLOBAL DEL GENERADOR PDF
// ============================================

let pdfGenerator = null;

/**
 * Obtiene la instancia del generador de PDF
 * @returns {PDFGenerator}
 */
function getPDFGenerator() {
    if (!pdfGenerator) {
        pdfGenerator = new PDFGenerator();
    }
    return pdfGenerator;
}

/**
 * Inicializa el generador de PDF
 */
function initializePDFGenerator() {
    pdfGenerator = new PDFGenerator();
    log('PDFGenerator inicializado', 'info');
}
