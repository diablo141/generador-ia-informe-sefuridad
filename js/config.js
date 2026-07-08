/**
 * ============================================
 * CONFIG.JS - Configuración Global
 * ============================================
 * Archivo de configuración centralizado con constantes,
 * tipos de incidentes, y parámetros de la aplicación.
 * 
 * Este archivo está preparado para integración
 * con APIs de IA sin requerir cambios arquitectónicos.
 */

// ============================================
// CONFIGURACIÓN DE LA APLICACIÓN
// ============================================
const CONFIG = {
    // Información de la aplicación
    APP_NAME: 'SecureReport AI',
    APP_VERSION: '1.0.0',
    APP_AUTHOR: 'Security Solutions Team',

    // Límites de formulario
    FORM: {
        MAX_DESCRIPTION_LENGTH: 500,
        MAX_OPERATOR_NAME_LENGTH: 100,
        MAX_LOCATION_LENGTH: 200
    },

    // Configuración de almacenamiento
    STORAGE: {
        PREFIX: 'securereport_',
        INCIDENTS_KEY: 'securereport_incidents',
        SETTINGS_KEY: 'securereport_settings'
    },

    // Configuración de API (Preparada para IA)
    API: {
        // Base URL para APIs futuras
        BASE_URL: 'https://api.securereport.local/v1',
        TIMEOUT: 30000, // 30 segundos
        RETRY_ATTEMPTS: 3,
        RETRY_DELAY: 1000, // 1 segundo

        // Endpoints para IA
        ENDPOINTS: {
            ANALYZE_INCIDENT: '/ai/analyze',
            GENERATE_SUMMARY: '/ai/summary',
            EXTRACT_KEYWORDS: '/ai/keywords',
            RECOMMEND_ACTION: '/ai/recommend'
        }
    },

    // Configuración de Inteligencia Artificial
    AI: {
        // Proveedores soportados: 'openai', 'azure', 'google', 'mock'
        PROVIDER: 'openai',
        
        // OpenAI
        OPENAI: {
            API_KEY: process.env.REACT_APP_OPENAI_API_KEY || '', // Usar variable de entorno
            BASE_URL: 'https://api.openai.com/v1',
            MODEL: 'gpt-4-turbo-preview', // o 'gpt-3.5-turbo'
            TEMPERATURE: 0.7,
            MAX_TOKENS: 2000
        },
        
        // Azure OpenAI
        AZURE: {
            API_KEY: process.env.REACT_APP_AZURE_API_KEY || '',
            BASE_URL: 'https://<your-resource>.openai.azure.com/v1',
            DEPLOYMENT_ID: 'gpt-4-turbo'
        },
        
        // Google Gemini
        GOOGLE: {
            API_KEY: process.env.REACT_APP_GOOGLE_API_KEY || '',
            BASE_URL: 'https://generativelanguage.googleapis.com/v1beta/models',
            MODEL: 'gemini-pro'
        },
        
        // Timeout para respuestas de IA
        TIMEOUT: 60000, // 60 segundos
        
        // Configuración de prompts
        PROMPT: {
            TEMPERATURE: 0.7,
            MAX_TOKENS: 2000,
            TOP_P: 0.9
        }
    },

    // Configuración de incidentes
    INCIDENT: {
        STATUS_PENDING: 'pendiente',
        STATUS_IN_PROGRESS: 'en_progreso',
        STATUS_COMPLETED: 'completado',
        STATUS_ARCHIVED: 'archivado'
    }
};

// ============================================
// TIPOS DE INCIDENTES
// ============================================
const INCIDENT_TYPES = {
    UNAUTHORIZED_ACCESS: {
        id: 'acceso_no_autorizado',
        name: 'Acceso no autorizado',
        icon: 'fa-ban',
        color: '#d32f2f',
        description: 'Intento o entrada sin autorización en áreas restringidas'
    },
    ATTEMPTED_THEFT: {
        id: 'intento_robo',
        name: 'Intento de robo',
        icon: 'fa-person-hiking',
        color: '#d32f2f',
        description: 'Intento de robo o sustracción de bienes'
    },
    PROPERTY_DAMAGE: {
        id: 'daño_propiedad',
        name: 'Daño a la propiedad',
        icon: 'fa-hammer',
        color: '#f44336',
        description: 'Daño intencional o accidental a la propiedad'
    },
    SUSPICIOUS_BEHAVIOR: {
        id: 'comportamiento_sospechoso',
        name: 'Comportamiento sospechoso',
        icon: 'fa-eye',
        color: '#ff9800',
        description: 'Comportamiento que representa una amenaza potencial'
    },
    SECURITY_FAILURE: {
        id: 'falla_seguridad',
        name: 'Falla de seguridad',
        icon: 'fa-exclamation-triangle',
        color: '#f44336',
        description: 'Falla o vulnerabilidad en sistemas de seguridad'
    },
    ACCIDENT: {
        id: 'accidente',
        name: 'Accidente',
        icon: 'fa-ambulance',
        color: '#ffc107',
        description: 'Accidente o evento sin intención maliciosa'
    },
    FIGHT_ALTERCATION: {
        id: 'pelea_altercado',
        name: 'Pelea o altercado',
        icon: 'fa-fists-raised',
        color: '#d32f2f',
        description: 'Confrontación física o verbal entre personas'
    },
    OTHER: {
        id: 'otro',
        name: 'Otro',
        icon: 'fa-file',
        color: '#666',
        description: 'Otro tipo de incidente de seguridad'
    }
};

// ============================================
// NIVELES DE PRIORIDAD
// ============================================
const PRIORITY_LEVELS = {
    LOW: {
        id: 'baja',
        name: 'Baja',
        value: 1,
        icon: 'fa-arrow-down',
        color: '#28a745',
        bgColor: 'rgba(40, 167, 69, 0.1)',
        description: 'No requiere acción inmediata'
    },
    MEDIUM: {
        id: 'media',
        name: 'Media',
        value: 2,
        icon: 'fa-arrow-right',
        color: '#ffc107',
        bgColor: 'rgba(255, 193, 7, 0.1)',
        description: 'Requiere seguimiento'
    },
    HIGH: {
        id: 'alta',
        name: 'Alta',
        value: 3,
        icon: 'fa-arrow-up',
        color: '#dc3545',
        bgColor: 'rgba(220, 53, 69, 0.1)',
        description: 'Requiere atención prioritaria'
    },
    CRITICAL: {
        id: 'critica',
        name: 'Crítica',
        value: 4,
        icon: 'fa-exclamation',
        color: '#fff',
        bgColor: '#d32f2f',
        description: 'Acción inmediata requerida'
    }
};

// ============================================
// MENSAJES DE VALIDACIÓN
// ============================================
const VALIDATION_MESSAGES = {
    REQUIRED: 'Este campo es obligatorio',
    INVALID_DATE: 'La fecha no es válida',
    INVALID_TIME: 'La hora no es válida',
    INVALID_EMAIL: 'El correo electrónico no es válido',
    MIN_LENGTH: 'Debe tener al menos {0} caracteres',
    MAX_LENGTH: 'No puede exceder {0} caracteres',
    NO_SELECTION: 'Debe seleccionar una opción',
    FUTURE_DATE: 'No puede ser una fecha futura',
    INVALID_FORMAT: 'Formato no válido'
};

// ============================================
// MENSAJES DE INTELIGENCIA ARTIFICIAL
// ============================================
const AI_MESSAGES = {
    GENERATING: 'Generando análisis con IA...',
    ANALYZING: 'Analizando incidente...',
    SUCCESS: 'Análisis completado exitosamente',
    ERROR: 'Error al conectar con el servicio de IA',
    TIMEOUT: 'Tiempo de espera agotado',
    INVALID_KEY: 'Clave de API inválida',
    RATE_LIMIT: 'Límite de solicitudes excedido',
    CONFIG_MISSING: 'Configuración de IA no encontrada',
    RETRY: 'Reintentando conexión...'
};

// ============================================
// SECCIONES DE ANÁLISIS DE IA
// ============================================
const AI_ANALYSIS_SECTIONS = {
    EXECUTIVE_SUMMARY: {
        id: 'executive_summary',
        title: 'Resumen Ejecutivo',
        icon: 'fa-file-lines',
        description: 'Análisis conciso del incidente'
    },
    RISK_LEVEL: {
        id: 'risk_level',
        title: 'Nivel de Riesgo',
        icon: 'fa-triangle-exclamation',
        description: 'Evaluación del riesgo identificado'
    },
    POSSIBLE_CAUSES: {
        id: 'possible_causes',
        title: 'Posibles Causas',
        icon: 'fa-magnifying-glass',
        description: 'Análisis de causas raíz potenciales'
    },
    RECOMMENDATIONS: {
        id: 'recommendations',
        title: 'Recomendaciones de Seguridad',
        icon: 'fa-shield-check',
        description: 'Medidas preventivas sugeridas'
    },
    IMMEDIATE_ACTIONS: {
        id: 'immediate_actions',
        title: 'Acciones Inmediatas',
        icon: 'fa-bolt',
        description: 'Pasos a seguir de forma urgente'
    },
    OBSERVATIONS: {
        id: 'observations',
        title: 'Observaciones Finales',
        icon: 'fa-comments',
        description: 'Notas adicionales y consideraciones'
    }
};
const NOTIFICATION_MESSAGES = {
    SUCCESS: {
        INCIDENT_SAVED: 'Incidente registrado exitosamente',
        REPORT_GENERATED: 'Informe generado correctamente',
        FORM_CLEARED: 'Formulario limpiado',
        REPORT_PRINTED: 'Impresión iniciada',
        REPORT_DOWNLOADED: 'Informe descargado'
    },
    ERROR: {
        FORM_INVALID: 'Por favor, completa todos los campos correctamente',
        INCIDENT_SAVE_FAILED: 'Error al guardar el incidente',
        REPORT_GENERATION_FAILED: 'Error al generar el informe',
        API_ERROR: 'Error de conexión con el servidor',
        BROWSER_STORAGE_FULL: 'El almacenamiento del navegador está lleno'
    },
    WARNING: {
        UNSAVED_CHANGES: 'Hay cambios sin guardar',
        CLEAR_FORM_CONFIRM: '¿Estás seguro de que quieres limpiar el formulario?'
    },
    INFO: {
        LOADING: 'Cargando...',
        ANALYZING: 'Analizando incidente...',
        GENERATING_REPORT: 'Generando informe...'
    }
};

// ============================================
// ESTADOS DEL FORMULARIO
// ============================================
const FORM_STATES = {
    EMPTY: 'empty',
    FILLING: 'filling',
    VALID: 'valid',
    INVALID: 'invalid',
    SUBMITTING: 'submitting',
    SUBMITTED: 'submitted'
};

// ============================================
// FUNCIONES UTILITARIAS DE CONFIGURACIÓN
// ============================================

/**
 * Obtiene un tipo de incidente por su ID
 * @param {string} id - ID del tipo de incidente
 * @returns {Object|null} Objeto del tipo de incidente o null
 */
function getIncidentTypeById(id) {
    return Object.values(INCIDENT_TYPES).find(type => type.id === id) || null;
}

/**
 * Obtiene un nivel de prioridad por su ID
 * @param {string} id - ID del nivel de prioridad
 * @returns {Object|null} Objeto del nivel de prioridad o null
 */
function getPriorityLevelById(id) {
    return Object.values(PRIORITY_LEVELS).find(level => level.id === id) || null;
}

/**
 * Obtiene todos los tipos de incidentes como array
 * @returns {Array} Array de tipos de incidentes
 */
function getAllIncidentTypes() {
    return Object.values(INCIDENT_TYPES);
}

/**
 * Obtiene todos los niveles de prioridad como array
 * @returns {Array} Array de niveles de prioridad
 */
function getAllPriorityLevels() {
    return Object.values(PRIORITY_LEVELS);
}

/**
 * Formatea una fecha a formato legible
 * @param {string} dateStr - Fecha en formato YYYY-MM-DD
 * @returns {string} Fecha formateada
 */
function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr + 'T00:00:00');
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        timeZone: 'UTC'
    };
    return date.toLocaleDateString('es-ES', options);
}

/**
 * Formatea una hora a formato legible
 * @param {string} timeStr - Hora en formato HH:MM
 * @returns {string} Hora formateada
 */
function formatTime(timeStr) {
    if (!timeStr) return '';
    return timeStr; // HH:MM es formato estándar
}

/**
 * Genera un ID único para incidentes
 * @returns {string} ID único basado en timestamp
 */
function generateIncidentId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `INC-${timestamp}-${random}`;
}

/**
 * Obtiene la fecha actual en formato YYYY-MM-DD
 * @returns {string} Fecha actual
 */
function getTodayDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

/**
 * Obtiene la hora actual en formato HH:MM
 * @returns {string} Hora actual
 */
function getCurrentTime() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
}

// Exportar configuración global (Compatible con módulos)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CONFIG,
        INCIDENT_TYPES,
        PRIORITY_LEVELS,
        VALIDATION_MESSAGES,
        NOTIFICATION_MESSAGES,
        FORM_STATES,
        getIncidentTypeById,
        getPriorityLevelById,
        getAllIncidentTypes,
        getAllPriorityLevels,
        formatDate,
        formatTime,
        generateIncidentId,
        getTodayDate,
        getCurrentTime
    };
}
