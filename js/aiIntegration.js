/**
 * ============================================
 * AI_INTEGRATION.JS - Integración con APIs de IA
 * ============================================
 * Conecta con servicios de IA:
 * - OpenAI GPT-4 / GPT-3.5
 * - Azure OpenAI
 * - Google Gemini
 * - Mock (para testing)
 * 
 * Manejo de errores y reintentos automáticos.
 */

class AIIntegration {
    /**
     * Constructor
     * @param {string} provider - Proveedor ('openai', 'azure', 'google', 'mock')
     * @param {string} apiKey - API Key (opcional para testing)
     */
    constructor(provider = CONFIG.AI.PROVIDER, apiKey = null) {
        this.provider = provider;
        this.apiKey = apiKey || this.getAPIKey();
        this.timeout = CONFIG.AI.TIMEOUT;
        this.maxRetries = CONFIG.API.RETRY_ATTEMPTS;
        this.retryDelay = CONFIG.API.RETRY_DELAY;
        this.requestCount = 0;
        this.errorCount = 0;
        
        log(`AIIntegration inicializado con provider: ${provider}`, 'info');
    }

    /**
     * Obtiene la API Key según el proveedor
     * @returns {string} API Key
     */
    getAPIKey() {
        const config = CONFIG.AI[this.provider.toUpperCase()];
        return config?.API_KEY || '';
    }

    /**
     * Valida que la configuración sea correcta
     * @returns {boolean} Es válida
     */
    isConfigured() {
        if (this.provider === 'mock') return true;
        
        if (!this.apiKey || this.apiKey.trim() === '') {
            log(`${this.provider}: API Key no configurada`, 'warn');
            return false;
        }
        return true;
    }

    /**
     * Analiza un incidente completo
     * @param {Object} incident - Incidente a analizar
     * @returns {Promise<Object>} Análisis generado
     */
    async analyzeIncident(incident) {
        try {
            if (!this.isConfigured()) {
                throw new Error(AI_MESSAGES.CONFIG_MISSING);
            }

            const promptBuilder = getPromptBuilder();
            if (!promptBuilder.validateIncident(incident)) {
                throw new Error('Incidente inválido o incompleto');
            }

            const context = promptBuilder.buildCompleteContext(incident);
            const response = await this.callAI(context);
            
            const analysis = promptBuilder.parseAIResponse(response);
            
            return {
                success: true,
                analysis: analysis,
                metadata: {
                    provider: this.provider,
                    timestamp: new Date().toISOString(),
                    incidentId: incident.id,
                    tokensUsed: this.estimateTokens(response)
                }
            };

        } catch (error) {
            console.error('Error en analyzeIncident:', error);
            this.errorCount++;
            throw error;
        }
    }

    /**
     * Llama a la API de IA con reintentos
     * @param {Object} context - Contexto del prompt
     * @returns {Promise<string>} Respuesta de IA
     */
    async callAI(context) {
        let lastError = null;

        for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
            try {
                log(`Intento ${attempt}/${this.maxRetries} de llamada a IA`, 'info');
                
                const response = await this.callProvider(context);
                this.requestCount++;
                return response;

            } catch (error) {
                lastError = error;
                
                if (attempt < this.maxRetries) {
                    const delay = this.retryDelay * Math.pow(2, attempt - 1);
                    log(`Reintentando en ${delay}ms...`, 'warn');
                    await delay(delay);
                } else {
                    this.errorCount++;
                }
            }
        }

        throw lastError || new Error('Error desconocido en callAI');
    }

    /**
     * Llama al proveedor específico
     * @param {Object} context - Contexto del prompt
     * @returns {Promise<string>} Respuesta
     */
    async callProvider(context) {
        switch (this.provider) {
            case 'openai':
                return this.callOpenAI(context);
            case 'azure':
                return this.callAzure(context);
            case 'google':
                return this.callGoogle(context);
            case 'mock':
                return this.callMock(context);
            default:
                throw new Error(`Proveedor no soportado: ${this.provider}`);
        }
    }

    /**
     * Llama a OpenAI API
     * @param {Object} context - Contexto
     * @returns {Promise<string>} Respuesta
     */
    async callOpenAI(context) {
        const config = CONFIG.AI.OPENAI;
        const url = `${config.BASE_URL}/chat/completions`;

        const payload = {
            model: config.MODEL,
            messages: [
                {
                    role: 'system',
                    content: context.system
                },
                {
                    role: 'user',
                    content: context.user
                }
            ],
            temperature: context.config.temperature,
            max_tokens: context.config.maxTokens,
            top_p: context.config.topP
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify(payload),
            timeout: this.timeout
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(`OpenAI Error: ${error.error?.message || response.statusText}`);
        }

        const data = await response.json();
        return data.choices[0]?.message?.content || '';
    }

    /**
     * Llama a Azure OpenAI API
     * @param {Object} context - Contexto
     * @returns {Promise<string>} Respuesta
     */
    async callAzure(context) {
        const config = CONFIG.AI.AZURE;
        const url = `${config.BASE_URL}/deployments/${config.DEPLOYMENT_ID}/chat/completions?api-version=2024-02-15-preview`;

        const payload = {
            messages: [
                {
                    role: 'system',
                    content: context.system
                },
                {
                    role: 'user',
                    content: context.user
                }
            ],
            temperature: context.config.temperature,
            max_tokens: context.config.maxTokens
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'api-key': this.apiKey
            },
            body: JSON.stringify(payload),
            timeout: this.timeout
        });

        if (!response.ok) {
            throw new Error(`Azure Error: ${response.statusText}`);
        }

        const data = await response.json();
        return data.choices[0]?.message?.content || '';
    }

    /**
     * Llama a Google Gemini API
     * @param {Object} context - Contexto
     * @returns {Promise<string>} Respuesta
     */
    async callGoogle(context) {
        const config = CONFIG.AI.GOOGLE;
        const url = `${config.BASE_URL}/${config.MODEL}:generateContent?key=${this.apiKey}`;

        const payload = {
            contents: [{
                parts: [{
                    text: `${context.system}\n\n${context.user}`
                }]
            }],
            generationConfig: {
                temperature: context.config.temperature,
                maxOutputTokens: context.config.maxTokens,
                topP: context.config.topP
            }
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload),
            timeout: this.timeout
        });

        if (!response.ok) {
            throw new Error(`Google Error: ${response.statusText}`);
        }

        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    }

    /**
     * Mock para testing (simula respuesta de IA)
     * @param {Object} context - Contexto
     * @returns {Promise<string>} Respuesta simulada
     */
    async callMock(context) {
        // Simular delay de red
        await delay(1000);

        return `RESUMEN EJECUTIVO:
Se reportó un incidente de tipo ${context.metadata.incidentType} con nivel de prioridad ${context.metadata.priority}. 
El análisis preliminar indica una situación controlada.

CLASIFICACIÓN DE RIESGO:
MEDIO - Justificación: Aunque el incidente se reportó con prontitud, se recomienda seguimiento adicional.

POSIBLES CAUSAS:
1. Falta de procedimientos establecidos
2. Error humano durante el procedimiento
3. Falla en el sistema de control

RECOMENDACIONES DE SEGURIDAD:
1. Implementar capacitación adicional
2. Revisar y mejorar protocolos
3. Instalar sistemas de monitoreo mejorados
4. Realizar auditorías regulares

ACCIONES INMEDIATAS:
1. Documentar completamente el incidente
2. Notificar a supervisores
3. Revisar grabaciones de seguridad
4. Entrevistar a testigos

OBSERVACIONES FINALES:
Este incidente proporciona una oportunidad para mejorar los procedimientos de seguridad.
Se recomienda análisis más profundo en los próximos días.`;
    }

    /**
     * Estima tokens utilizados (aproximado)
     * @param {string} text - Texto a contar
     * @returns {number} Tokens estimados
     */
    estimateTokens(text) {
        // Estimación rápida: aproximadamente 1 token cada 4 caracteres
        return Math.ceil(text.length / 4);
    }

    /**
     * Obtiene estadísticas de uso
     * @returns {Object} Estadísticas
     */
    getStats() {
        return {
            provider: this.provider,
            requestCount: this.requestCount,
            errorCount: this.errorCount,
            successCount: this.requestCount - this.errorCount,
            successRate: this.requestCount > 0 
                ? ((this.requestCount - this.errorCount) / this.requestCount * 100).toFixed(2) + '%'
                : 'N/A'
        };
    }

    /**
     * Resetea estadísticas
     */
    resetStats() {
        this.requestCount = 0;
        this.errorCount = 0;
    }

    /**
     * Cambia el proveedor
     * @param {string} provider - Nuevo proveedor
     * @param {string} apiKey - Nueva API Key (opcional)
     */
    switchProvider(provider, apiKey = null) {
        this.provider = provider;
        this.apiKey = apiKey || this.getAPIKey();
        log(`Proveedor cambiado a: ${provider}`, 'info');
    }

    /**
     * Valida la conexión con el proveedor
     * @returns {Promise<boolean>} Es válida la conexión
     */
    async validateConnection() {
        try {
            if (!this.isConfigured()) {
                return false;
            }

            // Para testing, hacer una llamada mínima
            const testContext = {
                system: 'Responde con "OK"',
                user: 'Prueba de conexión',
                config: {
                    temperature: 0.1,
                    maxTokens: 10,
                    topP: 0.9
                },
                metadata: {}
            };

            const response = await this.callProvider(testContext);
            return response && response.length > 0;

        } catch (error) {
            log(`Error validando conexión: ${error.message}`, 'error');
            return false;
        }
    }

    /**
     * Extrae información estructurada del incidente
     * @param {Object} incident - Incidente
     * @returns {Promise<Object>} Información extraída
     */
    async extractInfo(incident) {
        try {
            const promptBuilder = getPromptBuilder();
            const keywords = await this.callProvider({
                system: 'Eres un asistente de extracción de información.',
                user: promptBuilder.buildKeywordExtractionPrompt(incident.description),
                config: CONFIG.AI.PROMPT,
                metadata: {}
            });

            return {
                keywords: keywords.split(',').map(k => k.trim()),
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            log('Error extrayendo información:', 'error');
            return { keywords: [], error: true };
        }
    }

    /**
     * Obtiene la configuración actual
     * @returns {Object} Configuración
     */
    getCurrentConfig() {
        return {
            provider: this.provider,
            apiKeySet: !!this.apiKey,
            timeout: this.timeout,
            maxRetries: this.maxRetries,
            retryDelay: this.retryDelay,
            configured: this.isConfigured()
        };
    }
}

// ============================================
// INSTANCIA GLOBAL DE INTEGRACIÓN IA
// ============================================

let aiIntegration = null;

/**
 * Obtiene la instancia de integración de IA
 * @returns {AIIntegration}
 */
function getAIIntegration() {
    if (!aiIntegration) {
        aiIntegration = new AIIntegration();
    }
    return aiIntegration;
}

/**
 * Inicializa integración de IA
 */
function initializeAIIntegration() {
    aiIntegration = new AIIntegration();
    log('AIIntegration inicializado', 'info');
}

/**
 * Cambia el proveedor de IA
 * @param {string} provider - Nuevo proveedor
 * @param {string} apiKey - API Key (opcional)
 */
function switchAIProvider(provider, apiKey = null) {
    if (aiIntegration) {
        aiIntegration.switchProvider(provider, apiKey);
    } else {
        aiIntegration = new AIIntegration(provider, apiKey);
    }
    log(`Proveedor de IA cambiado a: ${provider}`, 'info');
}
