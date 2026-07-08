/**
 * ============================================
 * UI.JS - Gestión de Interfaz de Usuario
 * ============================================
 * Maneja la interfaz, notificaciones,
 * y actualizaciones visuales de la aplicación.
 */

// ============================================
// NOTIFICACIONES
// ============================================

/**
 * Muestra una notificación toast
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo (success, error, warning, info)
 * @param {number} duration - Duración en ms
 */
function showNotification(message, type = 'info', duration = 5000) {
    const toast = $('#toastNotification');
    const toastTitle = $('#toastTitle');
    const toastMessage = $('#toastMessage');

    if (!toast || !toastTitle || !toastMessage) return;

    // Establecer estilo según tipo
    const styles = {
        success: { bg: 'bg-success', icon: 'fas fa-check-circle' },
        error: { bg: 'bg-danger', icon: 'fas fa-exclamation-circle' },
        warning: { bg: 'bg-warning', icon: 'fas fa-exclamation-triangle' },
        info: { bg: 'bg-info', icon: 'fas fa-info-circle' }
    };

    const style = styles[type] || styles.info;
    const title = {
        success: 'Éxito',
        error: 'Error',
        warning: 'Advertencia',
        info: 'Información'
    }[type] || 'Notificación';

    // Actualizar contenido
    setText(toastTitle, title);
    setText(toastMessage, message);
    
    // Actualizar estilos
    toast.className = `toast ${style.bg}`;

    // Mostrar toast
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();

    // Auto-cerrar
    if (duration > 0) {
        setTimeout(() => bsToast.hide(), duration);
    }
}

/**
 * Muestra confirmación
 * @param {string} message - Mensaje a mostrar
 * @param {Function} onConfirm - Callback si confirma
 * @param {Function} onCancel - Callback si cancela
 */
function showConfirm(message, onConfirm, onCancel) {
    const confirmed = confirm(message);
    if (confirmed && onConfirm) {
        onConfirm();
    } else if (!confirmed && onCancel) {
        onCancel();
    }
}

// ============================================
// ACTUALIZACIÓN DE VISTA PREVIA DEL INFORME
// ============================================

/**
 * Actualiza la vista previa del informe
 * @param {Object} formData - Datos del formulario
 */
function updateReportPreview(formData) {
    const reportPreview = $('#reportPreview');
    const printBtn = $('#printReportBtn');
    const downloadBtn = $('#downloadReportBtn');

    if (!reportPreview) return;

    // Generar informe
    const report = getReportGenerator().generateReport(formData);

    // Actualizar preview
    setHTML(reportPreview, report.htmlContent);

    // Habilitar botones
    enable(printBtn);
    enable(downloadBtn);

    log('Vista previa del informe actualizada', 'info');
}

/**
 * Limpia la vista previa del informe
 */
function clearReportPreview() {
    const reportPreview = $('#reportPreview');
    const printBtn = $('#printReportBtn');
    const downloadBtn = $('#downloadReportBtn');

    if (!reportPreview) return;

    setHTML(reportPreview, `
        <div class="text-center text-muted py-5">
            <i class="fas fa-file-pdf fa-4x mb-3 opacity-50"></i>
            <p>Completa el formulario para generar una vista previa del informe</p>
        </div>
    `);

    disable(printBtn);
    disable(downloadBtn);

    getReportGenerator().clearCurrentReport();
}

// ============================================
// LISTA DE INCIDENTES RECIENTES
// ============================================

/**
 * Actualiza la lista de incidentes recientes
 */
function updateRecentIncidentsList() {
    const listContainer = $('#recentIncidentsList');
    const incidents = getIncidentManager().getRecentIncidents(10);

    if (!listContainer) return;

    if (incidents.length === 0) {
        setHTML(listContainer, `
            <div class="text-center text-muted p-4">
                <i class="fas fa-inbox fa-2x mb-2 opacity-50"></i>
                <p>No hay incidentes registrados</p>
            </div>
        `);
        return;
    }

    const html = incidents.map(incident => {
        const incidentType = getIncidentTypeById(incident.type);
        const priorityLevel = getPriorityLevelById(incident.priority);
        
        return `
            <div class="incident-item" data-incident-id="${escapeHTML(incident.id)}">
                <div class="incident-item-type">
                    <i class="fas ${escapeHTML(incidentType?.icon || 'fa-file')} me-2" 
                       style="color: ${escapeHTML(incidentType?.color || '#666')}"></i>
                    ${escapeHTML(incidentType?.name || incident.type)}
                </div>
                <div class="incident-item-date">
                    <i class="fas fa-calendar me-1"></i>
                    ${escapeHTML(formatDate(incident.date))} ${escapeHTML(incident.time)}
                </div>
                <div class="incident-item-priority">
                    <span class="badge" 
                          style="background-color: ${priorityLevel?.bgColor || '#f0f0f0'}; 
                                 color: ${priorityLevel?.color || '#000'};
                                 display: inline-block; margin-top: 4px;">
                        <i class="fas ${priorityLevel?.icon || 'fa-flag'} me-1"></i>
                        ${escapeHTML(priorityLevel?.name || incident.priority)}
                    </span>
                </div>
            </div>
        `;
    }).join('');

    setHTML(listContainer, html);

    // Agregar listeners a los items
    $$('.incident-item').forEach(item => {
        item.addEventListener('click', function() {
            const incidentId = this.getAttribute('data-incident-id');
            const incident = getIncidentManager().getIncidentById(incidentId);
            if (incident) {
                // Llenar formulario con datos del incidente
                formValidator.populateForm({
                    date: incident.date,
                    time: incident.time,
                    location: incident.location,
                    type: incident.type,
                    description: incident.description,
                    operator: incident.operator,
                    priority: incident.priority
                });
                // Scroll al formulario
                smoothScroll($('#incidentDate'), 500);
                showNotification(`Incidente ${incidentId} cargado`, 'info');
            }
        });
    });
}

// ============================================
// GESTIÓN DE ESTADO DE BOTONES
// ============================================

/**
 * Establece estado de carga en botón
 * @param {Element} button - Elemento botón
 * @param {boolean} isLoading - ¿Está cargando?
 * @param {string} originalText - Texto original
 */
function setButtonLoading(button, isLoading, originalText = '') {
    if (!button) return;

    if (isLoading) {
        button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Procesando...';
        disable(button);
        addClass(button, 'loading');
    } else {
        button.innerHTML = originalText;
        enable(button);
        removeClass(button, 'loading');
    }
}

/**
 * Habilita todos los botones del formulario
 */
function enableFormButtons() {
    enable($('#generateReportBtn'));
    enable($('#clearFormBtn'));
}

/**
 * Deshabilita todos los botones del formulario
 */
function disableFormButtons() {
    disable($('#generateReportBtn'));
    disable($('#clearFormBtn'));
}

// ============================================
// FUNCIONES DE TEMA
// ============================================

/**
 * Detecta preferencia de tema del sistema
 * @returns {string} 'light' o 'dark'
 */
function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Establece el tema
 * @param {string} theme - 'light' o 'dark'
 */
function setTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        storageSet('theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        storageSet('theme', 'light');
    }
}

/**
 * Obtiene el tema actual
 * @returns {string} 'light' o 'dark'
 */
function getTheme() {
    return storageGet('theme', getSystemTheme());
}

// ============================================
// INICIALIZACIÓN DE INTERFAZ
// ============================================

/**
 * Inicializa todos los listeners de UI
 */
function initializeUIListeners() {
    // Botón generar informe
    const generateReportBtn = $('#generateReportBtn');
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', (e) => {
            e.preventDefault();
            handleGenerateReport();
        });
    }

    // Botón limpiar formulario
    const clearFormBtn = $('#clearFormBtn');
    if (clearFormBtn) {
        clearFormBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showConfirm(
                NOTIFICATION_MESSAGES.WARNING.CLEAR_FORM_CONFIRM,
                () => {
                    formValidator.clearForm();
                    clearReportPreview();
                    showNotification(NOTIFICATION_MESSAGES.SUCCESS.FORM_CLEARED, 'success');
                }
            );
        });
    }

    // Botón imprimir informe
    const printReportBtn = $('#printReportBtn');
    if (printReportBtn) {
        printReportBtn.addEventListener('click', () => {
            getReportGenerator().exportToPDF();
            showNotification(NOTIFICATION_MESSAGES.SUCCESS.REPORT_PRINTED, 'success');
        });
    }

    // Botón descargar informe
    const downloadReportBtn = $('#downloadReportBtn');
    if (downloadReportBtn) {
        downloadReportBtn.addEventListener('click', () => {
            getReportGenerator().downloadAsHTML();
        });
    }

    // Navegación
    const navReports = $('#navReports');
    if (navReports) {
        navReports.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Función de reportes en desarrollo', 'info');
        });
    }

    const navSettings = $('#navSettings');
    if (navSettings) {
        navSettings.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Configuración en desarrollo', 'info');
        });
    }

    log('UI Listeners inicializados', 'info');
}

/**
 * Maneja la generación de informe
 */
function handleGenerateReport() {
    if (!formValidator.validateAll()) {
        showNotification(NOTIFICATION_MESSAGES.ERROR.FORM_INVALID, 'error');
        return;
    }

    const formData = formValidator.getFormData();
    if (!formData) return;

    // Establecer botón en estado de carga
    const generateBtn = $('#generateReportBtn');
    const originalText = generateBtn.innerHTML;
    setButtonLoading(generateBtn, true, originalText);

    // Simular delay de procesamiento (para UX mejorado)
    setTimeout(() => {
        try {
            updateReportPreview(formData);
            updateRecentIncidentsList();
            showNotification(NOTIFICATION_MESSAGES.SUCCESS.INCIDENT_SAVED, 'success');
        } catch (error) {
            console.error('Error al generar informe:', error);
            showNotification(NOTIFICATION_MESSAGES.ERROR.REPORT_GENERATION_FAILED, 'error');
        } finally {
            setButtonLoading(generateBtn, false, originalText);
        }
    }, 300);
}

/**
 * Actualiza estadísticas en el dashboard
 */
function updateDashboardStats() {
    const stats = getIncidentManager().getStatistics();
    log(`Estadísticas actualizadas: ${stats.total} incidentes totales`, 'info');
    // Aquí se pueden actualizar elementos visuales de estadísticas
}

// ============================================
// MÓDULO DE INTELIGENCIA ARTIFICIAL - UI
// ============================================

/**
 * Renderiza los resultados del análisis de IA
 * @param {Object} analysis - Análisis generado por IA
 * @param {string} provider - Proveedor de IA utilizado
 */
function renderAIResults(analysis, provider = 'mock') {
    const container = $('#aiResultsContainer');
    const card = $('#aiResultsCard');
    const badge = $('#aiProviderBadge');
    
    if (!container || !card) return;

    // Actualizar proveedor
    if (badge) {
        setText(badge, `Proveedor: ${provider.toUpperCase()}`);
    }

    // Mapeo de secciones del análisis a iconos
    const sections = [
        {
            key: 'executiveSummary',
            title: '📋 Resumen Ejecutivo',
            icon: 'fa-file-alt',
            color: '#0d1b2a'
        },
        {
            key: 'riskLevel',
            title: '⚠️ Clasificación de Riesgo',
            icon: 'fa-exclamation-triangle',
            color: '#d32f2f'
        },
        {
            key: 'possibleCauses',
            title: '🔍 Posibles Causas',
            icon: 'fa-search',
            color: '#f57c00'
        },
        {
            key: 'recommendations',
            title: '🛡️ Recomendaciones',
            icon: 'fa-shield-alt',
            color: '#28a745'
        },
        {
            key: 'immediateActions',
            title: '⚡ Acciones Inmediatas',
            icon: 'fa-bolt',
            color: '#003d82'
        },
        {
            key: 'observations',
            title: '📝 Observaciones',
            icon: 'fa-sticky-note',
            color: '#6f42c1'
        }
    ];

    // Generar tarjetas
    const html = sections
        .filter(section => analysis[section.key])
        .map(section => {
            const content = analysis[section.key];
            return `
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 shadow-sm border-0" style="border-left: 4px solid ${section.color}">
                        <div class="card-header" style="background-color: ${section.color}; color: white;">
                            <h6 class="mb-0">
                                <i class="fas ${section.icon} me-2"></i>${section.title}
                            </h6>
                        </div>
                        <div class="card-body p-3" style="overflow-y: auto; max-height: 250px;">
                            <p class="mb-0 text-justify small">${escapeHTML(content)}</p>
                        </div>
                    </div>
                </div>
            `;
        })
        .join('');

    setHTML(container, html);
    
    // Mostrar tarjeta de resultados
    show(card);
    log('Resultados de IA renderizados', 'info');
}

/**
 * Muestra el indicador de carga
 */
function showAILoadingIndicator() {
    const loader = $('#aiLoadingIndicator');
    const container = $('#aiResultsContainer');
    
    if (loader) show(loader);
    if (container) setHTML(container, '');
}

/**
 * Oculta el indicador de carga
 */
function hideAILoadingIndicator() {
    const loader = $('#aiLoadingIndicator');
    if (loader) hide(loader);
}

/**
 * Cierra los resultados de IA
 */
function closeAIResults() {
    const card = $('#aiResultsCard');
    if (card) hide(card);
    setHTML($('#aiResultsContainer'), '');
}

/**
 * Abre modal de configuración de IA
 */
function openAIConfigModal() {
    const modal = new bootstrap.Modal($('#aiConfigModal'));
    const provider = storageGet('ai_provider', 'mock');
    const apiKey = storageGet('ai_api_key', '');
    
    $('#aiProvider').value = provider;
    $('#apiKey').value = apiKey;
    
    updateAPIHelpText();
    modal.show();
}

/**
 * Actualiza el texto de ayuda según el proveedor
 */
function updateAPIHelpText() {
    const provider = $('#aiProvider').value;
    const helpText = $('#apiHelpText');
    
    const helpMessages = {
        mock: 'Usando proveedor de prueba (no requiere API)',
        openai: 'Obtén tu clave en: https://platform.openai.com/api-keys',
        azure: 'Configura Azure OpenAI desde: https://portal.azure.com',
        google: 'Obtén tu clave en: https://makersuite.google.com/app/apikey'
    };

    if (provider === 'mock') {
        hide(helpText);
    } else {
        show(helpText);
        setText(helpText, helpMessages[provider] || '');
    }
}

/**
 * Configura los listeners de IA
 */
function initializeAIListeners() {
    // Botón generar informe IA
    const generateAIBtn = $('#generateAIReportBtn');
    if (generateAIBtn) {
        generateAIBtn.addEventListener('click', async () => {
            handleGenerateAIReport();
        });
    }

    // Botón descargar PDF
    const downloadPdfBtn = $('#downloadAIPdfBtn');
    if (downloadPdfBtn) {
        downloadPdfBtn.addEventListener('click', () => {
            handleDownloadAIPDF();
        });
    }

    // Botón descargar JSON
    const downloadJsonBtn = $('#downloadAIJsonBtn');
    if (downloadJsonBtn) {
        downloadJsonBtn.addEventListener('click', () => {
            handleDownloadAIJSON();
        });
    }

    // Botón descargar CSV
    const downloadCsvBtn = $('#downloadAICsvBtn');
    if (downloadCsvBtn) {
        downloadCsvBtn.addEventListener('click', () => {
            handleDownloadAICSV();
        });
    }

    // Botón guardar al historial
    const saveHistoryBtn = $('#saveToHistoryBtn');
    if (saveHistoryBtn) {
        saveHistoryBtn.addEventListener('click', () => {
            handleSaveToHistory();
        });
    }

    // Botón cerrar resultados
    const closeBtn = $('#closeAIResultsBtn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            closeAIResults();
        });
    }

    // Modal de configuración
    const aiProvider = $('#aiProvider');
    if (aiProvider) {
        aiProvider.addEventListener('change', () => {
            updateAPIHelpText();
        });
    }

    const testConnectionBtn = $('#testConnectionBtn');
    if (testConnectionBtn) {
        testConnectionBtn.addEventListener('click', async () => {
            await handleTestAIConnection();
        });
    }

    const saveConfigBtn = $('#saveAiConfigBtn');
    if (saveConfigBtn) {
        saveConfigBtn.addEventListener('click', () => {
            handleSaveAIConfig();
        });
    }

    log('AI Listeners inicializados', 'info');
}

/**
 * Maneja la generación de informe IA
 */
async function handleGenerateAIReport() {
    // Validar formulario
    if (!formValidator.validateAll()) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }

    const formData = formValidator.getFormData();
    if (!formData) return;

    // Crear objeto incidente
    const incident = {
        id: `INC-${Date.now()}`,
        date: formData.date,
        time: formData.time,
        location: formData.location,
        type: formData.type,
        description: formData.description,
        operator: formData.operator,
        priority: formData.priority
    };

    // Mostrar loader
    showAILoadingIndicator();
    
    try {
        // Obtener proveedor configurado
        const provider = storageGet('ai_provider', 'mock');
        const apiKey = storageGet('ai_api_key', '');

        // Inicializar integración de IA
        const aiIntegration = getAIIntegration();
        if (apiKey && provider !== 'mock') {
            aiIntegration.switchProvider(provider, apiKey);
        }

        // Generar análisis
        const analysis = await aiIntegration.analyzeIncident(incident);
        
        if (!analysis) {
            throw new Error('No se recibió respuesta del análisis');
        }

        // Renderizar resultados
        renderAIResults(analysis, provider);
        hideAILoadingIndicator();

        // Guardar datos para descargas
        window.currentAIAnalysis = {
            incident: incident,
            analysis: analysis,
            provider: provider,
            timestamp: new Date().toISOString()
        };

        showNotification(`Análisis completado con ${provider.toUpperCase()}`, 'success');
        
    } catch (error) {
        console.error('Error en análisis IA:', error);
        hideAILoadingIndicator();
        showNotification(`Error: ${error.message}`, 'error');
    }
}

/**
 * Descarga el PDF del análisis IA
 */
function handleDownloadAIPDF() {
    if (!window.currentAIAnalysis) {
        showNotification('No hay análisis para descargar', 'warning');
        return;
    }

    try {
        const { incident, analysis } = window.currentAIAnalysis;
        const pdfGenerator = getPDFGenerator();
        pdfGenerator.generateCompletePDF(incident, analysis);
    } catch (error) {
        console.error('Error descargando PDF:', error);
        showNotification('Error al descargar PDF', 'error');
    }
}

/**
 * Descarga el JSON del análisis IA
 */
function handleDownloadAIJSON() {
    if (!window.currentAIAnalysis) {
        showNotification('No hay análisis para descargar', 'warning');
        return;
    }

    try {
        const { incident, analysis } = window.currentAIAnalysis;
        const pdfGenerator = getPDFGenerator();
        pdfGenerator.exportJSON(incident, analysis);
        showNotification('JSON descargado correctamente', 'success');
    } catch (error) {
        console.error('Error descargando JSON:', error);
        showNotification('Error al descargar JSON', 'error');
    }
}

/**
 * Descarga el CSV del análisis IA
 */
function handleDownloadAICSV() {
    if (!window.currentAIAnalysis) {
        showNotification('No hay análisis para descargar', 'warning');
        return;
    }

    try {
        const { incident, analysis } = window.currentAIAnalysis;
        const pdfGenerator = getPDFGenerator();
        pdfGenerator.exportCSV(incident, analysis);
        showNotification('CSV descargado correctamente', 'success');
    } catch (error) {
        console.error('Error descargando CSV:', error);
        showNotification('Error al descargar CSV', 'error');
    }
}

/**
 * Guarda el análisis en el historial
 */
function handleSaveToHistory() {
    if (!window.currentAIAnalysis) {
        showNotification('No hay análisis para guardar', 'warning');
        return;
    }

    try {
        const { incident, analysis, provider } = window.currentAIAnalysis;
        const history = getReportHistory();
        
        const report = history.addReport(incident, analysis, {
            aiProvider: provider
        });

        if (report) {
            showNotification(`Análisis guardado en historial (${report.id})`, 'success');
        } else {
            showNotification('Error al guardar en historial', 'error');
        }
    } catch (error) {
        console.error('Error guardando en historial:', error);
        showNotification('Error al guardar en historial', 'error');
    }
}

/**
 * Prueba conexión con proveedor IA
 */
async function handleTestAIConnection() {
    const provider = $('#aiProvider').value;
    const apiKey = $('#apiKey').value;
    
    if (provider === 'mock') {
        showNotification('Proveedor de prueba listo', 'success');
        return;
    }

    if (!apiKey.trim()) {
        showNotification('Por favor ingresa una clave API', 'error');
        return;
    }

    const testBtn = $('#testConnectionBtn');
    const originalText = testBtn.innerHTML;
    setButtonLoading(testBtn, true, originalText);

    try {
        const aiIntegration = new AIIntegration(provider, apiKey);
        const isConfigured = aiIntegration.isConfigured();
        
        if (isConfigured) {
            const isValid = await aiIntegration.validateConnection();
            if (isValid) {
                showNotification(`Conexión exitosa con ${provider.toUpperCase()}`, 'success');
            } else {
                showNotification('No se pudo validar la conexión', 'error');
            }
        } else {
            showNotification('API Key no válida', 'error');
        }
    } catch (error) {
        console.error('Error probando conexión:', error);
        showNotification(`Error: ${error.message}`, 'error');
    } finally {
        setButtonLoading(testBtn, false, originalText);
    }
}

/**
 * Guarda la configuración de IA
 */
function handleSaveAIConfig() {
    const provider = $('#aiProvider').value;
    const apiKey = $('#apiKey').value;
    const rememberKey = $('#rememberApiKey').checked;

    if (!provider) {
        showNotification('Selecciona un proveedor', 'error');
        return;
    }

    if (provider !== 'mock' && !apiKey.trim()) {
        showNotification('Ingresa una clave API', 'error');
        return;
    }

    try {
        storageSet('ai_provider', provider);
        
        if (rememberKey && provider !== 'mock') {
            storageSet('ai_api_key', apiKey);
        } else if (!rememberKey) {
            storageClear('ai_api_key');
        }

        showNotification('Configuración guardada', 'success');
        
        // Cerrar modal
        const modal = bootstrap.Modal.getInstance($('#aiConfigModal'));
        if (modal) modal.hide();

    } catch (error) {
        console.error('Error guardando configuración:', error);
        showNotification('Error al guardar configuración', 'error');
    }
}

/**
 * Inicializa la interfaz completa
 */
function initializeUI() {
    log('Inicializando interfaz de usuario', 'info');
    
    initializeUIListeners();
    initializeAIListeners();
    clearReportPreview();
    updateRecentIncidentsList();
    updateDashboardStats();
    
    // Aplicar tema
    setTheme(getTheme());

    log('Interfaz de usuario lista', 'info');
}
