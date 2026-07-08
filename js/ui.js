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

/**
 * Inicializa la interfaz completa
 */
function initializeUI() {
    log('Inicializando interfaz de usuario', 'info');
    
    initializeUIListeners();
    clearReportPreview();
    updateRecentIncidentsList();
    updateDashboardStats();
    
    // Aplicar tema
    setTheme(getTheme());

    log('Interfaz de usuario lista', 'info');
}
