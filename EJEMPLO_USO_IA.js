/**
 * ============================================
 * EJEMPLO_USO_IA.js
 * ============================================
 * Ejemplos de uso del módulo de IA
 * Ejecuta estos comandos en la consola (F12)
 */

// ============================================
// 1. ACCEDER A LOS MÓDULOS DE IA
// ============================================

// Obtener instancias de los módulos
const promptBuilder = getPromptBuilder();
const aiIntegration = getAIIntegration();
const pdfGenerator = getPDFGenerator();
const reportHistory = getReportHistory();

// ============================================
// 2. TRABAJAR CON PROMPT BUILDER
// ============================================

// Crear un incidente de ejemplo
const incidentEjemplo = {
    id: 'INC-001',
    type: 'acceso_no_autorizado',
    date: '2024-01-15',
    time: '14:30',
    location: 'Oficina Principal - Piso 3',
    operator: 'Juan García',
    priority: 'alta',
    description: 'Se detectó un intento de acceso no autorizado a la base de datos principal. Un usuario externo intentó acceder con credenciales robadas. El intento fue bloqueado por el sistema de seguridad.'
};

// Construir prompt de análisis
const prompt = promptBuilder.buildIncidentAnalysisPrompt(incidentEjemplo);
console.log('Prompt construido:', prompt);

// Construir prompt de extracción de palabras clave
const promptKeywords = promptBuilder.buildKeywordExtractionPrompt(incidentEjemplo.description);
console.log('Prompt de keywords:', promptKeywords);

// Construir prompt de evaluación rápida de riesgo
const promptRisk = promptBuilder.buildRiskAssessmentPrompt(incidentEjemplo);
console.log('Prompt de riesgo:', promptRisk);

// ============================================
// 3. TRABAJAR CON INTEGRACIÓN DE IA
// ============================================

// Ver configuración actual
console.log('Proveedor actual:', CONFIG.AI.PROVIDER);
console.log('Configuración de IA:', CONFIG.AI);

// Comprobar si el proveedor está configurado
console.log('¿Está configurado?', aiIntegration.isConfigured());

// Ver estadísticas de uso
console.log('Estadísticas:', aiIntegration.getStats());

// Cambiar de proveedor (necesita API key)
// aiIntegration.switchProvider('openai', 'sk-tu-api-key-aqui');

// Analizar incidente (asíncrono)
async function analizarIncidente() {
    try {
        const analysis = await aiIntegration.analyzeIncident(incidentEjemplo);
        console.log('Análisis:', analysis);
        return analysis;
    } catch (error) {
        console.error('Error:', error);
    }
}

// Ejecutar análisis
// await analizarIncidente();

// ============================================
// 4. TRABAJAR CON GENERADOR DE PDF
// ============================================

// Crear análisis de ejemplo (mock)
const analysisEjemplo = {
    executiveSummary: 'Se detectó un intento de acceso no autorizado a la base de datos. El sistema de seguridad bloqueó exitosamente el intento.',
    riskLevel: 'MEDIO - Intento bloqueado, pero indica vulnerabilidad en credenciales',
    possibleCauses: 'Posibles causas:\n1. Credenciales comprometidas\n2. Fuerza bruta\n3. Phishing previo',
    recommendations: 'Recomendaciones:\n1. Cambiar contraseñas\n2. Auditoría de permisos\n3. Implementar MFA',
    immediateActions: 'Acciones inmediatas:\n1. Notificar al equipo de seguridad\n2. Revisar logs\n3. Aislar cuenta comprometida',
    observations: 'Se recomienda implementar alertas en tiempo real para intentos similares.'
};

// Generar PDF (abre diálogo de impresión)
// pdfGenerator.generateCompletePDF(incidentEjemplo, analysisEjemplo);

// Exportar como JSON
// pdfGenerator.exportJSON(incidentEjemplo, analysisEjemplo);

// Exportar como CSV
// pdfGenerator.exportCSV(incidentEjemplo, analysisEjemplo);

// ============================================
// 5. TRABAJAR CON HISTORIAL DE REPORTES
// ============================================

// Agregar un nuevo reporte
const newReport = reportHistory.addReport(
    incidentEjemplo,
    analysisEjemplo,
    { aiProvider: 'mock' }
);
console.log('Reporte agregado:', newReport);

// Obtener todos los reportes
const allReports = reportHistory.getAllReports();
console.log('Total de reportes:', allReports.length);

// Obtener reportes recientes
const recentReports = reportHistory.getRecentReports(5);
console.log('Reportes recientes:', recentReports);

// Buscar reportes
const searchResults = reportHistory.searchReports('acceso');
console.log('Resultados de búsqueda:', searchResults);

// Filtrar por rango de fechas
const filteredByDate = reportHistory.filterByDateRange('2024-01-01', '2024-01-31');
console.log('Reportes por fecha:', filteredByDate);

// Filtrar por tipo
const filteredByType = reportHistory.filterByType('acceso_no_autorizado');
console.log('Reportes por tipo:', filteredByType);

// Ver estadísticas
const stats = reportHistory.getStatistics();
console.log('Estadísticas:', stats);

// Descargar historial como JSON
// reportHistory.downloadAsJSON();

// Descargar historial como CSV
// reportHistory.downloadAsCSV();

// ============================================
// 6. FLUJO COMPLETO DE EJEMPLO
// ============================================

async function flujoCompleto() {
    console.log('Iniciando flujo completo...');
    
    try {
        // 1. Crear incidente
        const incident = {
            id: `INC-${Date.now()}`,
            type: 'intento_robo',
            date: new Date().toISOString().split('T')[0],
            time: new Date().toLocaleTimeString('es-ES'),
            location: 'Almacén Central',
            operator: 'María López',
            priority: 'media',
            description: 'Se intentó robar equipo de cómputo. Personal de seguridad intervino.'
        };
        
        console.log('1. Incidente creado:', incident);
        
        // 2. Generar análisis (usando Mock)
        const analysis = await aiIntegration.analyzeIncident(incident);
        console.log('2. Análisis generado:', analysis);
        
        // 3. Guardar en historial
        const report = reportHistory.addReport(incident, analysis);
        console.log('3. Reporte guardado:', report.id);
        
        // 4. Ver estadísticas
        const statistics = reportHistory.getStatistics();
        console.log('4. Estadísticas:', statistics);
        
        // 5. Exportar datos
        const jsonData = reportHistory.exportAsJSON();
        console.log('5. Datos JSON:', jsonData);
        
        return {
            incident,
            analysis,
            report,
            statistics
        };
        
    } catch (error) {
        console.error('Error en flujo completo:', error);
    }
}

// Ejecutar flujo completo
// const resultado = await flujoCompleto();

// ============================================
// 7. UTILIDADES Y DEBUGGING
// ============================================

// Ver toda la configuración
console.log('Configuración completa:', window.__SECURE_REPORT_AI__);

// Exportar todos los datos de la aplicación
function exportarTodosDatos() {
    const data = {
        incidents: getIncidentManager().getAllIncidents(),
        reports: reportHistory.getAllReports(),
        statistics: reportHistory.getStatistics(),
        aiStats: aiIntegration.getStats()
    };
    
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// Limpiar historial
function limpiarHistorialAntiguos() {
    const deletedCount = reportHistory.cleanupOldReports(30);
    console.log(`${deletedCount} reportes antiguos eliminados`);
}

// Validar integridad del historial
function validarIntegridad() {
    const result = reportHistory.validateIntegrity();
    console.log('Validación:', result);
    if (result.issues.length > 0) {
        console.warn('Problemas encontrados:', result.issues);
    }
}

// ============================================
// 8. CONFIGURAR PROVEEDORES (Ejemplos)
// ============================================

// Para OpenAI:
// 1. Obtén tu clave en https://platform.openai.com/api-keys
// 2. Ejecuta:
function configurarOpenAI(apiKey) {
    const storage = window.localStorage;
    storage.setItem('ai_provider', 'openai');
    storage.setItem('ai_api_key', apiKey);
    aiIntegration.switchProvider('openai', apiKey);
    console.log('OpenAI configurado');
}

// Para Azure:
// 1. Crea un recurso en https://portal.azure.com
// 2. Ejecuta:
function configurarAzure(apiKey, endpoint) {
    const storage = window.localStorage;
    storage.setItem('ai_provider', 'azure');
    storage.setItem('ai_api_key', apiKey);
    storage.setItem('ai_endpoint', endpoint);
    aiIntegration.switchProvider('azure', apiKey);
    console.log('Azure OpenAI configurado');
}

// Para Google Gemini:
// 1. Obtén tu clave en https://makersuite.google.com/app/apikey
// 2. Ejecuta:
function configurarGoogle(apiKey) {
    const storage = window.localStorage;
    storage.setItem('ai_provider', 'google');
    storage.setItem('ai_api_key', apiKey);
    aiIntegration.switchProvider('google', apiKey);
    console.log('Google Gemini configurado');
}

// ============================================
// 9. SCRIPTS ÚTILES PARA LA CONSOLA
// ============================================

// Script 1: Mostrar resumen de estado
window.statusReport = function() {
    console.log('=== STATUS REPORT ===');
    console.log('Incidentes totales:', getIncidentManager().statistics.total);
    console.log('Reportes IA:', reportHistory.getAllReports().length);
    console.log('Llamadas IA exitosas:', aiIntegration.getStats().successful);
    console.log('Llamadas IA fallidas:', aiIntegration.getStats().failed);
    console.log('Provider actual:', localStorage.getItem('ai_provider') || 'mock');
    console.log('Almacenamiento usado:', reportHistory.getStorageInfo().megabytes + ' MB');
};

// Script 2: Limpiar todo
window.resetApp = function() {
    if (confirm('¿Estás seguro? Se eliminarán todos los datos.')) {
        localStorage.clear();
        reportHistory.clearAll();
        getIncidentManager().clearAllIncidents();
        location.reload();
    }
};

// Script 3: Generar incidentes de prueba
window.generateTestData = function(count = 5) {
    for (let i = 0; i < count; i++) {
        const incident = {
            id: `TEST-${Date.now()}-${i}`,
            type: 'acceso_no_autorizado',
            date: new Date().toISOString().split('T')[0],
            time: new Date().toLocaleTimeString('es-ES'),
            location: `Ubicación ${i + 1}`,
            operator: `Operador ${i + 1}`,
            priority: ['baja', 'media', 'alta', 'critica'][Math.floor(Math.random() * 4)],
            description: `Incidente de prueba #${i + 1}`
        };
        
        reportHistory.addReport(incident, {
            executiveSummary: 'Resumen de prueba',
            riskLevel: 'MEDIO',
            possibleCauses: 'Causas de prueba',
            recommendations: 'Recomendaciones de prueba',
            immediateActions: 'Acciones de prueba',
            observations: 'Observaciones de prueba'
        });
    }
    console.log(`${count} incidentes de prueba generados`);
};

// ============================================
// 10. LLAMAR FUNCIONES DE EJEMPLO
// ============================================

// Descomenta las líneas que quieras ejecutar:
// 
// console.log('=== Módulos Cargados ===');
// statusReport();
// 
// console.log('=== Generar Datos de Prueba ===');
// generateTestData(3);
// 
// console.log('=== Ejecutar Flujo Completo ===');
// await flujoCompleto();
// 
// console.log('=== Ver Status ===');
// statusReport();

console.log('✅ Ejemplos de IA cargados. Abre la consola (F12) para ver más.');
console.log('💡 Tip: Ejecuta statusReport() para ver el estado actual');
console.log('💡 Tip: Ejecuta generateTestData(5) para crear datos de prueba');
console.log('💡 Tip: Ejecuta await flujoCompleto() para ver todo en acción');
