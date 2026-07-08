/**
 * ============================================
 * APP.JS - Inicialización de Aplicación
 * ============================================
 * Archivo principal que inicializa toda la
 * aplicación y coordina los módulos.
 */

// ============================================
// CLASE PRINCIPAL DE LA APLICACIÓN
// ============================================

class SecureReportAIApp {
    /**
     * Constructor
     */
    constructor() {
        this.isInitialized = false;
        this.version = CONFIG.APP_VERSION;
    }

    /**
     * Inicializa la aplicación
     */
    async initialize() {
        try {
            log(`Inicializando ${CONFIG.APP_NAME} v${this.version}`, 'info');

            // 1. Inicializar managers
            initializeIncidentManager();
            initializeReportGenerator();

            // 2. Inicializar módulos de IA
            initializePromptBuilder();
            initializeAIIntegration();
            initializePDFGenerator();
            initializeReportHistory();

            // 3. Inicializar validador
            initializeFormValidator();

            // 4. Inicializar UI
            initializeUI();

            // 5. Configurar event listeners
            this.setupEventListeners();

            // 6. Cargar datos iniciales
            await this.loadInitialData();

            // 7. Verificar compatibilidad del navegador
            this.checkBrowserCompatibility();

            this.isInitialized = true;
            log(`${CONFIG.APP_NAME} inicializado exitosamente`, 'info');
            showNotification(`${CONFIG.APP_NAME} listo para usar`, 'success', 3000);

        } catch (error) {
            console.error('Error al inicializar la aplicación:', error);
            showNotification('Error al inicializar la aplicación', 'error');
        }
    }

    /**
     * Configura event listeners globales
     */
    setupEventListeners() {
        // Prevenir acciones por defecto en navegación
        document.addEventListener('click', (e) => {
            const target = e.target.closest('a[href^="#"]');
            if (target && target.getAttribute('href') === '#') {
                e.preventDefault();
            }
        });

        // Advertencia si hay cambios sin guardar (Futuro)
        window.addEventListener('beforeunload', (e) => {
            if (formValidator && formValidator.isDirty && formValidator.form.value) {
                e.preventDefault();
                e.returnValue = '';
            }
        });

        // Detectar cambios de conectividad
        window.addEventListener('online', () => {
            log('Conexión de red recuperada', 'info');
            showNotification('Conexión de red recuperada', 'success', 2000);
        });

        window.addEventListener('offline', () => {
            log('Conexión de red perdida', 'warn');
            showNotification('Conexión de red perdida', 'warning', 0);
        });

        // Detectar cambios de tema del sistema
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!storageGet('theme')) {
                setTheme(e.matches ? 'dark' : 'light');
            }
        });

        log('Event listeners globales configurados', 'info');
    }

    /**
     * Carga datos iniciales
     */
    async loadInitialData() {
        try {
            // Cargar incidentes desde storage
            getIncidentManager().loadIncidentsFromStorage();

            // Actualizar UI
            updateRecentIncidentsList();
            updateDashboardStats();

            log('Datos iniciales cargados', 'info');
        } catch (error) {
            console.error('Error al cargar datos iniciales:', error);
        }
    }

    /**
     * Verifica compatibilidad del navegador
     */
    checkBrowserCompatibility() {
        const checks = {
            localStorage: () => {
                try {
                    localStorage.setItem('test', 'test');
                    localStorage.removeItem('test');
                    return true;
                } catch (e) {
                    return false;
                }
            },
            fetch: () => typeof fetch !== 'undefined',
            promise: () => typeof Promise !== 'undefined',
            classes: () => typeof class {} !== 'undefined'
        };

        const issues = [];
        Object.entries(checks).forEach(([name, check]) => {
            if (!check()) {
                issues.push(name);
            }
        });

        if (issues.length > 0) {
            console.warn(`Compatibilidad: ${issues.join(', ')} no soportados`);
            showNotification('Tu navegador podría no soportar todas las características', 'warning');
        } else {
            log('Compatibilidad de navegador verificada', 'info');
        }
    }

    /**
     * Verifica si la aplicación está inicializada
     * @returns {boolean}
     */
    isReady() {
        return this.isInitialized;
    }

    /**
     * Exporta todos los datos
     * @returns {Object} Datos de la aplicación
     */
    exportAppData() {
        return {
            version: this.version,
            exportedAt: new Date().toISOString(),
            incidents: getIncidentManager().getAllIncidents(),
            statistics: getIncidentManager().getStatistics()
        };
    }

    /**
     * Restaura datos desde backup
     * @param {Object} backup - Datos de backup
     * @returns {boolean} Éxito de la operación
     */
    restoreAppData(backup) {
        try {
            if (backup.incidents && Array.isArray(backup.incidents)) {
                getIncidentManager().incidents = backup.incidents;
                getIncidentManager().saveIncidentsToStorage();
                updateRecentIncidentsList();
                updateDashboardStats();
                log('Datos restaurados desde backup', 'info');
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error al restaurar datos:', error);
            return false;
        }
    }

    /**
     * Reinicia la aplicación
     */
    restart() {
        this.isInitialized = false;
        this.initialize();
    }

    /**
     * Limpia todos los datos de la aplicación
     */
    clearAllData() {
        showConfirm(
            '¿Estás seguro de que deseas eliminar todos los datos? Esta acción no se puede deshacer.',
            () => {
                getIncidentManager().clearAllIncidents();
                formValidator.clearForm();
                clearReportPreview();
                updateRecentIncidentsList();
                updateDashboardStats();
                showNotification('Todos los datos han sido eliminados', 'warning');
            }
        );
    }
}

// ============================================
// INSTANCIA GLOBAL DE LA APLICACIÓN
// ============================================

let app = null;

/**
 * Obtiene la instancia de la aplicación
 * @returns {SecureReportAIApp}
 */
function getApp() {
    if (!app) {
        app = new SecureReportAIApp();
    }
    return app;
}

// ============================================
// INICIALIZACIÓN AL CARGAR DOCUMENTO
// ============================================

/**
 * Espera a que el DOM esté completamente cargado
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

/**
 * Función principal de inicialización
 */
async function initializeApp() {
    try {
        // Crear instancia de aplicación
        app = new SecureReportAIApp();

        // Inicializar
        await app.initialize();

        // Exponer a nivel global para debugging
        window.__SECURE_REPORT_AI__ = {
            app: app,
            config: CONFIG,
            incidentManager: getIncidentManager(),
            reportGenerator: getReportGenerator(),
            formValidator: getFormValidator(),
            // Módulos de IA
            promptBuilder: getPromptBuilder(),
            aiIntegration: getAIIntegration(),
            pdfGenerator: getPDFGenerator(),
            reportHistory: getReportHistory()
        };

        log('Aplicación completamente inicializada', 'info');

    } catch (error) {
        console.error('Error fatal durante inicialización:', error);
        document.body.innerHTML += `
            <div style="padding: 20px; background: #fee; color: #c00; border-radius: 4px; margin: 20px;">
                <h2>Error al cargar SecureReport AI</h2>
                <p>${error.message}</p>
                <p>Por favor, intenta recargar la página.</p>
            </div>
        `;
    }
}

// ============================================
// FUNCIONES GLOBALES DE UTILIDAD
// ============================================

/**
 * Acceso directo a la consola del navegador
 * Uso: En consola escribir app.exportAppData()
 */
window.getAppDebug = function() {
    return window.__SECURE_REPORT_AI__;
};

/**
 * Exporta datos de la aplicación a JSON
 */
window.exportData = function() {
    const data = JSON.stringify(app.exportAppData(), null, 2);
    console.log(data);
    return data;
};

/**
 * Descarga datos como archivo JSON
 */
window.downloadAppData = function() {
    const data = app.exportAppData();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `securereport-backup-${new Date().getTime()}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification('Backup descargado correctamente', 'success');
};

/**
 * Imprime estadísticas de la aplicación
 */
window.printStats = function() {
    const stats = getIncidentManager().getStatistics();
    console.table(stats);
    return stats;
};

/**
 * Limpia la consola
 */
window.clearConsole = function() {
    console.clear();
};

// ============================================
// SERVICIOS WEB (FUTURE AI INTEGRATION)
// ============================================

/**
 * Servicio para integración con IA
 * Preparado para futuras implementaciones
 */
const AIService = {
    /**
     * Analiza un incidente con IA
     * @param {Object} incident - Incidente a analizar
     * @returns {Promise<Object>} Análisis de IA
     */
    async analyzeIncident(incident) {
        try {
            // Aquí se integrará con API de IA
            log('Preparado para análisis de IA: ' + incident.id, 'info');
            
            // Placeholder para pruebas
            return {
                summary: 'Análisis de IA - Implementación en progreso',
                keywords: ['seguridad', 'incidente', 'alerta'],
                recommendation: 'Se recomienda seguimiento inmediato'
            };
        } catch (error) {
            console.error('Error en AIService:', error);
            throw error;
        }
    },

    /**
     * Genera resumen de incidente
     * @param {string} description - Descripción del incidente
     * @returns {Promise<string>} Resumen generado
     */
    async generateSummary(description) {
        try {
            log('Preparado para generar resumen con IA', 'info');
            return description.substring(0, 100) + '...';
        } catch (error) {
            console.error('Error en generateSummary:', error);
            throw error;
        }
    },

    /**
     * Extrae palabras clave
     * @param {string} text - Texto a analizar
     * @returns {Promise<Array>} Palabras clave
     */
    async extractKeywords(text) {
        try {
            log('Preparado para extraer palabras clave con IA', 'info');
            return ['seguridad', 'incidente', 'operador'];
        } catch (error) {
            console.error('Error en extractKeywords:', error);
            throw error;
        }
    }
};

// Exponer servicio de IA globalmente
window.AIService = AIService;

// ============================================
// VERSION Y BUILD INFO
// ============================================

console.log(`
╔════════════════════════════════════════════╗
║       🔒 SecureReport AI v${CONFIG.APP_VERSION}              ║
║   Sistema de Informes de Seguridad       ║
║════════════════════════════════════════════╝
Desarrollado con: HTML5, CSS3, JavaScript ES6
Acceso global: window.__SECURE_REPORT_AI__
Comandos útiles: 
  - app.exportAppData()
  - downloadAppData()
  - printStats()
`);
