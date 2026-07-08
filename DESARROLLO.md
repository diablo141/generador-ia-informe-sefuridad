# GUÍA DE DESARROLLO Y CUSTOMIZACIÓN

## 📚 Tabla de Contenidos

1. [Arquitectura de la Aplicación](#arquitectura)
2. [Extender Funcionalidades](#extender)
3. [Integración con APIs](#api)
4. [Personalización de Estilos](#estilos)
5. [Agregar Nuevas Características](#nuevas-características)
6. [Best Practices](#best-practices)

---

## 🏗️ Arquitectura de la Aplicación {#arquitectura}

### Patrón Modular

La aplicación sigue un patrón modular con separación clara de responsabilidades:

```
┌─────────────────────────────────────────┐
│       APP.JS (Coordinador Central)      │
└─────────────────────────────────────────┘
         ↓           ↓           ↓
    ┌────────┐  ┌────────┐  ┌────────┐
    │ CONFIG │  │ UI     │  │ MANAGERS│
    │        │  │        │  │        │
    └────────┘  └────────┘  └────────┘
         ↓           ↓           ↓
    ┌─────────────────────────────────────┐
    │     UTILS, VALIDATOR, GENERATOR     │
    └─────────────────────────────────────┘
         ↓
    ┌─────────────────────────────────────┐
    │      HTML / CSS / DOM / STORAGE     │
    └─────────────────────────────────────┘
```

### Dependencias entre Módulos

```
app.js (inicialización)
  ├── config.js (configuración)
  ├── utils.js (utilidades)
  ├── validator.js (validación)
  │   └── config.js
  │   └── utils.js
  ├── incidentManager.js (gestión)
  │   ├── config.js
  │   └── utils.js
  ├── reportGenerator.js (reportes)
  │   ├── config.js
  │   ├── utils.js
  │   └── incidentManager.js
  └── ui.js (interfaz)
      ├── config.js
      ├── utils.js
      ├── validator.js
      ├── incidentManager.js
      └── reportGenerator.js
```

---

## 🔧 Extender Funcionalidades {#extender}

### 1. Agregar Nuevo Tipo de Incidente

**Paso 1**: Edita `js/config.js`
```javascript
const INCIDENT_TYPES = {
    // ... tipos existentes ...
    
    // NUEVO TIPO
    CYBER_ATTACK: {
        id: 'ciberataque',
        name: 'Ciberataque / Intrusión Digital',
        icon: 'fa-laptop-code',
        color: '#7c3aed', // Púrpura
        description: 'Intento o ataque cibernético al sistema'
    }
};
```

**Paso 2**: El formulario HTML se actualiza automáticamente
```javascript
// En html, el select se genera desde INCIDENT_TYPES
// Reinicia la app para ver el nuevo tipo
```

### 2. Agregar Nuevo Campo al Formulario

**Paso 1**: Edita `index.html` - Agrega el HTML
```html
<!-- Después del campo de descripción -->
<div class="mb-3">
    <label for="incidentEvidence" class="form-label">
        <i class="fas fa-image me-1 text-primary"></i>Evidencia (Foto)
        <span class="text-danger">*</span>
    </label>
    <input 
        type="file" 
        class="form-control form-control-security" 
        id="incidentEvidence"
        accept="image/*"
        required
    >
    <div class="invalid-feedback d-block" id="errorEvidence"></div>
</div>
```

**Paso 2**: Agrega validación en `js/validator.js`
```javascript
validateEvidence() {
    const input = $('#incidentEvidence');
    const value = input.value;
    
    const isValid = value && value.length > 0;
    this.setFieldError('incidentEvidence', !isValid, 
        VALIDATION_MESSAGES.REQUIRED);
    return isValid;
}
```

**Paso 3**: Actualiza `validateAll()`
```javascript
validateAll() {
    const results = [
        this.validateDate(),
        this.validateTime(),
        this.validateLocation(),
        this.validateIncidentType(),
        this.validateDescription(),
        this.validateOperator(),
        this.validatePriority(),
        this.validateEvidence()  // NUEVO
    ];
    return results.every(result => result === true);
}
```

**Paso 4**: Actualiza `getFormData()`
```javascript
getFormData() {
    if (!this.validateAll()) return null;
    
    return {
        date: $('#incidentDate').value,
        // ... otros campos ...
        evidence: $('#incidentEvidence').value  // NUEVO
    };
}
```

### 3. Agregar Nuevo Campo a Incidentes

**Paso 1**: Edita `js/incidentManager.js` - Método `createIncident()`
```javascript
createIncident(data) {
    const incident = {
        // ... campos existentes ...
        evidence: data.evidence || null,     // NUEVO
        attachments: [],                     // NUEVO
        witnesses: [],                        // NUEVO
        tags: []                              // NUEVO
    };
    // ... resto del código ...
}
```

**Paso 2**: Actualiza el generador de reportes en `js/reportGenerator.js`
```javascript
generateReportHTML(incident) {
    // ... código existente ...
    
    // Agregar nueva sección
    const html = `
        <!-- ... secciones existentes ... -->
        
        ${incident.evidence ? `
        <div class="report-section">
            <div class="report-section-title">
                <i class="fas fa-image me-2"></i>Evidencia
            </div>
            <div class="report-item">
                <div class="report-label">Archivo:</div>
                <div class="report-value">${escapeHTML(incident.evidence)}</div>
            </div>
        </div>
        ` : ''}
    `;
}
```

---

## 🌐 Integración con APIs {#api}

### Estructura de API Preparada

```javascript
// En config.js
CONFIG.API = {
    BASE_URL: 'https://api.tuservidor.com/v1',
    ENDPOINTS: {
        ANALYZE_INCIDENT: '/ai/analyze',
        GENERATE_SUMMARY: '/ai/summary',
        EXTRACT_KEYWORDS: '/ai/keywords',
        RECOMMEND_ACTION: '/ai/recommend'
    }
}
```

### Ejemplo: Integración con API de IA

**Paso 1**: Crea un nuevo archivo `js/aiService.js`
```javascript
class AIService {
    constructor(baseUrl = CONFIG.API.BASE_URL) {
        this.baseUrl = baseUrl;
        this.timeout = CONFIG.API.TIMEOUT;
    }

    async analyzeIncident(incident) {
        const url = `${this.baseUrl}${CONFIG.API.ENDPOINTS.ANALYZE_INCIDENT}`;
        
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.getToken()}`
                },
                body: JSON.stringify(incident),
                timeout: this.timeout
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error en analyzeIncident:', error);
            showNotification('Error al conectar con servicio de IA', 'error');
            throw error;
        }
    }

    getToken() {
        return localStorage.getItem('api_token') || '';
    }

    setToken(token) {
        localStorage.setItem('api_token', token);
    }
}

// Instancia global
const aiService = new AIService();
```

**Paso 2**: Integra en el generador de reportes
```javascript
// En js/reportGenerator.js
async generateReport(incidentData) {
    const incident = getIncidentManager().createIncident(incidentData);
    
    try {
        // Llamar a IA
        const analysis = await aiService.analyzeIncident(incident);
        getIncidentManager().addAIAnalysis(incident.id, analysis);
    } catch (error) {
        log('IA no disponible, continuando sin análisis', 'warn');
    }
    
    this.currentReport = {
        incident: incident,
        generatedAt: new Date().toISOString(),
        htmlContent: this.generateReportHTML(incident)
    };

    return this.currentReport;
}
```

---

## 🎨 Personalización de Estilos {#estilos}

### Variables CSS Personalizables

Edita `css/styles.css` (líneas 1-20):
```css
:root {
    /* Tus colores */
    --color-primary-dark: #0d1b2a;
    --color-accent-red: #d32f2f;
    --color-success: #28a745;
    
    /* Tus tamaños */
    --font-size-base: 1rem;
    --spacing-md: 1rem;
    
    /* Tus sombras */
    --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.15);
}
```

### Agregar Tema Oscuro

```css
/* En css/responsive.css */
@media (prefers-color-scheme: dark) {
    body {
        background-color: #1a1a1a;
        color: #e0e0e0;
    }
    
    .card {
        background-color: #2d2d2d;
        color: #e0e0e0;
    }
    
    /* ... más estilos oscuros ... */
}
```

### Cambiar Tipografía

```css
/* En css/styles.css */
:root {
    --font-family-base: 'Segoe UI', 'Roboto', 'Oxygen', sans-serif;
}

body {
    font-family: var(--font-family-base);
}

/* O usar Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

:root {
    --font-family-base: 'Poppins', sans-serif;
}
```

---

## ✨ Agregar Nuevas Características {#nuevas-características}

### Ejemplo 1: Sistema de Búsqueda Avanzada

```javascript
// En js/app.js, agregar método a SecureReportAIApp
addAdvancedSearch() {
    const searchForm = document.createElement('form');
    searchForm.className = 'search-form mb-4';
    searchForm.innerHTML = `
        <div class="row g-2">
            <div class="col-md-4">
                <input type="text" class="form-control" 
                       id="searchTerm" placeholder="Buscar...">
            </div>
            <div class="col-md-3">
                <select class="form-select" id="filterType">
                    <option value="">Todos los tipos</option>
                    ${Object.values(INCIDENT_TYPES)
                        .map(t => `<option value="${t.id}">${t.name}</option>`)
                        .join('')}
                </select>
            </div>
            <div class="col-md-2">
                <button type="button" class="btn btn-primary w-100">
                    Buscar
                </button>
            </div>
        </div>
    `;

    // Agregar listeners
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.performSearch();
    });
}

performSearch() {
    const term = $('#searchTerm').value;
    const type = $('#filterType').value;
    
    let results = getIncidentManager().searchIncidents(term);
    if (type) {
        results = results.filter(i => i.type === type);
    }
    
    console.log(`${results.length} resultados encontrados`);
    // Mostrar resultados...
}
```

### Ejemplo 2: Exportación Avanzada

```javascript
// En js/reportGenerator.js
async exportToPDFAdvanced(incidents, options = {}) {
    const doc = new PDFDocument(options);
    
    incidents.forEach((incident, index) => {
        if (index > 0) doc.addPage();
        this.renderIncidentPDF(doc, incident);
    });
    
    doc.end();
}

renderIncidentPDF(doc, incident) {
    // Renderizar en PDF
    doc.fontSize(18).text('INFORME DE SEGURIDAD');
    doc.fontSize(12).text(`ID: ${incident.id}`);
    doc.text(`Fecha: ${formatDate(incident.date)}`);
    // ... más contenido ...
}
```

### Ejemplo 3: Sincronización en la Nube

```javascript
// En js/incidentManager.js
async syncToCloud() {
    try {
        const incidents = this.getAllIncidents();
        
        const response = await fetch(
            `${CONFIG.API.BASE_URL}/sync`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${getAuthToken()}`
                },
                body: JSON.stringify({ incidents })
            }
        );

        if (response.ok) {
            log('Sincronización completada', 'info');
            return true;
        }
    } catch (error) {
        console.error('Error en sincronización:', error);
    }
    return false;
}
```

---

## 📖 Best Practices {#best-practices}

### 1. Estructura de Código

```javascript
// ✅ BIEN
class MyClass {
    constructor(config) {
        this.config = config;
    }

    doSomething() {
        // Implementación
    }
}

// ❌ MAL
function myFunction() {
    // Global variables
    globalVar = 123;
}
```

### 2. Nombres de Variables

```javascript
// ✅ BIEN
const maxDescriptionLength = 500;
const incidentManager = new IncidentManager();
const isValidEmail = (email) => { /* ... */ };

// ❌ MAL
const x = 500;
const manager = new IncidentManager();
const check = (e) => { /* ... */ };
```

### 3. Comentarios y Documentación

```javascript
/**
 * Genera un informe de seguridad
 * @param {Object} incident - Objeto del incidente
 * @returns {string} HTML del informe
 * @throws {Error} Si incident es nulo
 */
generateReport(incident) {
    if (!incident) {
        throw new Error('El incidente no puede ser nulo');
    }
    // Implementación
}
```

### 4. Manejo de Errores

```javascript
// ✅ BIEN
try {
    const data = getIncidentManager().getIncidentById(id);
    if (!data) {
        throw new Error('Incidente no encontrado');
    }
} catch (error) {
    console.error('Error:', error.message);
    showNotification('No se pudo cargar el incidente', 'error');
}

// ❌ MAL
const data = getIncidentManager().getIncidentById(id);
// Sin verificación de errores
```

### 5. Performance

```javascript
// ✅ BIEN - Reutilizar referencias
const list = $('#recentIncidentsList');
list.addEventListener('click', handler);

// ❌ MAL - Queries repetidas
$('#recentIncidentsList').addEventListener('click', handler);
// Y luego llamar a $('#recentIncidentsList') de nuevo
```

### 6. Seguridad

```javascript
// ✅ BIEN - Escapar HTML
setHTML(element, escapeHTML(userInput));

// ❌ MAL - XSS vulnerability
setHTML(element, userInput);
```

---

## 🔗 Conectar Módulos Nuevos

```javascript
// 1. Crear nuevo módulo
class MyCustomFeature {
    constructor() {
        this.data = [];
    }
    
    doSomething() { /* ... */ }
}

// 2. Crear instancia global
let myFeature = null;
function getMyFeature() {
    if (!myFeature) myFeature = new MyCustomFeature();
    return myFeature;
}

// 3. Inicializar en app.js
async initialize() {
    // ... otras inicializaciones ...
    myFeature = new MyCustomFeature();
    log('MyCustomFeature inicializado', 'info');
}

// 4. Usar en otros módulos
const feature = getMyFeature();
feature.doSomething();
```

---

## 📞 Soporte para Desarrollo

### Debugging
```javascript
// En consola
window.__SECURE_REPORT_AI__              // Ver todos los módulos
app.exportAppData()                       // Exportar estado actual
getIncidentManager().getAllIncidents()   // Ver todos incidentes
performance.mark('inicio')               // Profiler
```

### Logs
```javascript
// Todos los logs tienen prefijo [SecureReport AI]
log('Mensaje', 'info')    // Información
log('Advertencia', 'warn') // Advertencia
log('Error', 'error')      // Error
```

---

**Última actualización: 2026-07-08**

*Para más información, consulta README.md e INSTALACION.md*
