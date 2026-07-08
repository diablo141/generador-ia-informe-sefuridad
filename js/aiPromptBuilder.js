/**
 * ============================================
 * AI_PROMPT_BUILDER.JS - Constructor de Prompts IA
 * ============================================
 * Construye prompts profesionales y estructurados
 * para ser enviados a servicios de IA.
 * 
 * Características:
 * - Prompts multilengua
 * - Formatos estructurados
 * - Contexto completo del incidente
 * - Instrucciones claras para IA
 */

class AIPromptBuilder {
    /**
     * Constructor del constructor de prompts
     * @param {string} language - Idioma ('es', 'en')
     */
    constructor(language = 'es') {
        this.language = language;
        this.templates = this.getTemplates();
    }

    /**
     * Obtiene templates de prompts según idioma
     * @returns {Object} Templates de prompts
     */
    getTemplates() {
        if (this.language === 'en') {
            return this.getEnglishTemplates();
        }
        return this.getSpanishTemplates();
    }

    /**
     * Templates en español
     * @returns {Object} Templates
     */
    getSpanishTemplates() {
        return {
            systemPrompt: `Eres un experto en seguridad física y análisis de incidentes para empresas de seguridad privada. 
Tu role es analizar incidentes reportados y proporcionar recomendaciones profesionales y accionables.
Mantén un tono profesional, objetivo y basado en mejores prácticas de seguridad.
Estructura tu respuesta de forma clara y concisa.`,

            incidentAnalysisPrompt: `ANÁLISIS DE INCIDENTE DE SEGURIDAD

Por favor analiza el siguiente incidente reportado y proporciona un informe estructurado:

INFORMACIÓN DEL INCIDENTE:
- Tipo: {incidentType}
- Fecha: {date}
- Hora: {time}
- Lugar: {location}
- Operador: {operator}
- Nivel de Prioridad Original: {priority}

DESCRIPCIÓN DETALLADA:
{description}

Por favor proporciona:

1. **RESUMEN EJECUTIVO**: Un párrafo conciso que resuma el incidente y su contexto.

2. **CLASIFICACIÓN DE RIESGO**: Classifica el nivel de riesgo como BAJO, MEDIO o ALTO con una justificación clara basada en el análisis.

3. **POSIBLES CAUSAS**: Enumera 3-5 posibles causas raíz del incidente, ordenadas por probabilidad.

4. **RECOMENDACIONES DE SEGURIDAD**: Sugiere 4-6 medidas de seguridad para prevenir incidentes similares.

5. **ACCIONES INMEDIATAS**: Detalla 3-5 acciones que el operador debe tomar de forma inmediata.

6. **OBSERVACIONES FINALES**: Incluye notas adicionales, consideraciones especiales o patrones detectados.

Utiliza lenguaje profesional y específico de seguridad. Sé práctico y enfocado en soluciones implementables.`,

            keywordExtractionPrompt: `Extrae 5-8 palabras clave principales del siguiente incidente de seguridad:

{description}

Devuelve SOLO las palabras clave separadas por comas, sin explicaciones adicionales.`,

            riskAssessmentPrompt: `Realiza una evaluación de riesgo rápida para:
Tipo de Incidente: {incidentType}
Ubicación: {location}
Descripción: {description}

Clasifica como: BAJO, MEDIO o ALTO
Justifica brevemente en una línea.`
        };
    }

    /**
     * Templates en inglés
     * @returns {Object} Templates
     */
    getEnglishTemplates() {
        return {
            systemPrompt: `You are an expert in physical security and incident analysis for private security companies.
Your role is to analyze reported incidents and provide professional and actionable recommendations.
Maintain a professional, objective tone based on security best practices.
Structure your response clearly and concisely.`,

            incidentAnalysisPrompt: `SECURITY INCIDENT ANALYSIS

Please analyze the following reported incident and provide a structured report:

INCIDENT INFORMATION:
- Type: {incidentType}
- Date: {date}
- Time: {time}
- Location: {location}
- Operator: {operator}
- Original Priority Level: {priority}

DETAILED DESCRIPTION:
{description}

Please provide:

1. **EXECUTIVE SUMMARY**: A concise paragraph summarizing the incident and its context.

2. **RISK CLASSIFICATION**: Classify the risk level as LOW, MEDIUM, or HIGH with clear justification based on analysis.

3. **POSSIBLE CAUSES**: List 3-5 possible root causes of the incident, ordered by probability.

4. **SECURITY RECOMMENDATIONS**: Suggest 4-6 security measures to prevent similar incidents.

5. **IMMEDIATE ACTIONS**: Detail 3-5 actions the operator must take immediately.

6. **FINAL OBSERVATIONS**: Include additional notes, special considerations, or detected patterns.

Use professional security-specific language. Be practical and focused on implementable solutions.`,

            keywordExtractionPrompt: `Extract 5-8 main keywords from the following security incident:

{description}

Return ONLY the keywords separated by commas, no additional explanations.`,

            riskAssessmentPrompt: `Perform a quick risk assessment for:
Incident Type: {incidentType}
Location: {location}
Description: {description}

Classify as: LOW, MEDIUM, or HIGH
Briefly justify in one line.`
        };
    }

    /**
     * Construye un prompt de análisis completo
     * @param {Object} incident - Objeto del incidente
     * @returns {string} Prompt formateado
     */
    buildIncidentAnalysisPrompt(incident) {
        const incidentType = getIncidentTypeById(incident.type);
        const priorityLevel = getPriorityLevelById(incident.priority);

        let prompt = this.templates.incidentAnalysisPrompt;

        // Reemplazar variables
        prompt = prompt.replace('{incidentType}', 
            incidentType?.name || incident.type);
        prompt = prompt.replace('{date}', 
            formatDate(incident.date));
        prompt = prompt.replace('{time}', 
            incident.time);
        prompt = prompt.replace('{location}', 
            incident.location);
        prompt = prompt.replace('{operator}', 
            incident.operator);
        prompt = prompt.replace('{priority}', 
            priorityLevel?.name || incident.priority);
        prompt = prompt.replace('{description}', 
            incident.description);

        return prompt;
    }

    /**
     * Construye un prompt para extracción de keywords
     * @param {string} description - Descripción del incidente
     * @returns {string} Prompt formateado
     */
    buildKeywordExtractionPrompt(description) {
        return this.templates.keywordExtractionPrompt.replace(
            '{description}',
            description
        );
    }

    /**
     * Construye un prompt para evaluación de riesgo rápida
     * @param {Object} incident - Objeto del incidente
     * @returns {string} Prompt formateado
     */
    buildRiskAssessmentPrompt(incident) {
        const incidentType = getIncidentTypeById(incident.type);
        
        let prompt = this.templates.riskAssessmentPrompt;
        prompt = prompt.replace('{incidentType}', 
            incidentType?.name || incident.type);
        prompt = prompt.replace('{location}', 
            incident.location);
        prompt = prompt.replace('{description}', 
            incident.description);

        return prompt;
    }

    /**
     * Obtiene el prompt del sistema
     * @returns {string} System prompt
     */
    getSystemPrompt() {
        return this.templates.systemPrompt;
    }

    /**
     * Valida que el incidente tenga datos suficientes
     * @param {Object} incident - Objeto del incidente
     * @returns {boolean} Es válido
     */
    validateIncident(incident) {
        return !!(
            incident &&
            incident.type &&
            incident.description &&
            incident.description.length > 20 &&
            incident.location &&
            incident.operator
        );
    }

    /**
     * Calcula estadísticas del incidente para el prompt
     * @param {Object} incident - Objeto del incidente
     * @returns {Object} Estadísticas
     */
    getIncidentStats(incident) {
        return {
            descriptionLength: incident.description.length,
            priority: incident.priority,
            type: incident.type,
            hasLocation: !!incident.location,
            hasOperator: !!incident.operator,
            timestamp: incident.createdAt
        };
    }

    /**
     * Formatea la respuesta de IA en secciones
     * @param {string} response - Respuesta de IA
     * @returns {Object} Respuesta parseada
     */
    parseAIResponse(response) {
        try {
            // Separar por títulos de secciones
            const sections = {
                executiveSummary: this.extractSection(response, 'RESUMEN EJECUTIVO|EXECUTIVE SUMMARY'),
                riskLevel: this.extractSection(response, 'CLASIFICACIÓN DE RIESGO|RISK CLASSIFICATION'),
                possibleCauses: this.extractSection(response, 'POSIBLES CAUSAS|POSSIBLE CAUSES'),
                recommendations: this.extractSection(response, 'RECOMENDACIONES|RECOMMENDATIONS'),
                immediateActions: this.extractSection(response, 'ACCIONES INMEDIATAS|IMMEDIATE ACTIONS'),
                observations: this.extractSection(response, 'OBSERVACIONES FINALES|FINAL OBSERVATIONS')
            };

            return sections;
        } catch (error) {
            log('Error al parsear respuesta de IA:', 'error');
            return {
                raw: response,
                error: true
            };
        }
    }

    /**
     * Extrae una sección de la respuesta
     * @param {string} text - Texto completo
     * @param {string} pattern - Patrón regex para encontrar
     * @returns {string} Sección encontrada
     */
    extractSection(text, pattern) {
        try {
            const regex = new RegExp(`${pattern}:?\\n+([\\s\\S]*?)(?=\\n\\d+\\.|$)`, 'i');
            const match = text.match(regex);
            return match ? match[1].trim() : '';
        } catch (error) {
            return '';
        }
    }

    /**
     * Crea un contexto completo para IA
     * @param {Object} incident - Incidente a analizar
     * @returns {Object} Contexto estructurado
     */
    buildCompleteContext(incident) {
        const incidentType = getIncidentTypeById(incident.type);
        const priorityLevel = getPriorityLevelById(incident.priority);

        return {
            system: this.getSystemPrompt(),
            user: this.buildIncidentAnalysisPrompt(incident),
            metadata: {
                timestamp: new Date().toISOString(),
                incidentId: incident.id,
                incidentType: incident.type,
                priority: incident.priority,
                language: this.language,
                descriptionLength: incident.description.length,
                statistics: this.getIncidentStats(incident)
            },
            config: {
                temperature: CONFIG.AI.PROMPT.TEMPERATURE,
                maxTokens: CONFIG.AI.PROMPT.MAX_TOKENS,
                topP: CONFIG.AI.PROMPT.TOP_P
            }
        };
    }

    /**
     * Cambia el idioma de los prompts
     * @param {string} language - 'es' o 'en'
     */
    setLanguage(language) {
        this.language = language;
        this.templates = this.getTemplates();
    }

    /**
     * Obtiene idioma actual
     * @returns {string} Idioma actual
     */
    getLanguage() {
        return this.language;
    }

    /**
     * Generador de prompts personalizados
     * @param {Object} options - Opciones del prompt
     * @returns {string} Prompt personalizado
     */
    buildCustomPrompt(options = {}) {
        const {
            title = 'Análisis de Seguridad',
            context = '',
            question = '',
            format = 'structured'
        } = options;

        let prompt = `## ${title}\n\n`;
        
        if (context) {
            prompt += `**Contexto:**\n${context}\n\n`;
        }
        
        if (question) {
            prompt += `**Pregunta:**\n${question}\n\n`;
        }

        if (format === 'structured') {
            prompt += `Por favor proporciona una respuesta estructurada con:
1. Análisis principal
2. Puntos clave
3. Recomendaciones
4. Próximos pasos`;
        }

        return prompt;
    }
}

// ============================================
// INSTANCIA GLOBAL DEL CONSTRUCTOR DE PROMPTS
// ============================================

let promptBuilder = null;

/**
 * Obtiene la instancia del constructor de prompts
 * @returns {AIPromptBuilder}
 */
function getPromptBuilder() {
    if (!promptBuilder) {
        promptBuilder = new AIPromptBuilder('es');
    }
    return promptBuilder;
}

/**
 * Inicializa el constructor de prompts
 */
function initializePromptBuilder() {
    promptBuilder = new AIPromptBuilder('es');
    log('AIPromptBuilder inicializado', 'info');
}
