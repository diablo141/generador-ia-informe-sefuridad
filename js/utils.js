/**
 * ============================================
 * UTILS.JS - Funciones Utilitarias
 * ============================================
 * Funciones de propósito general para la aplicación:
 * - Almacenamiento local
 * - Manipulación de DOM
 * - Conversiones de datos
 * - Funciones de debugging
 */

// ============================================
// ALMACENAMIENTO LOCAL (LocalStorage)
// ============================================

/**
 * Guarda datos en localStorage
 * @param {string} key - Clave única
 * @param {*} data - Datos a guardar (será convertido a JSON)
 * @returns {boolean} true si fue exitoso
 */
function storageSet(key, data) {
    try {
        const jsonData = JSON.stringify(data);
        localStorage.setItem(CONFIG.STORAGE.PREFIX + key, jsonData);
        return true;
    } catch (error) {
        console.error('Error al guardar en storage:', error);
        showNotification(NOTIFICATION_MESSAGES.ERROR.BROWSER_STORAGE_FULL, 'error');
        return false;
    }
}

/**
 * Obtiene datos de localStorage
 * @param {string} key - Clave única
 * @param {*} defaultValue - Valor por defecto si no existe
 * @returns {*} Datos recuperados o valor por defecto
 */
function storageGet(key, defaultValue = null) {
    try {
        const data = localStorage.getItem(CONFIG.STORAGE.PREFIX + key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error('Error al leer storage:', error);
        return defaultValue;
    }
}

/**
 * Elimina datos de localStorage
 * @param {string} key - Clave única
 * @returns {boolean} true si fue exitoso
 */
function storageRemove(key) {
    try {
        localStorage.removeItem(CONFIG.STORAGE.PREFIX + key);
        return true;
    } catch (error) {
        console.error('Error al eliminar storage:', error);
        return false;
    }
}

/**
 * Limpia todo el almacenamiento de la app
 * @returns {boolean} true si fue exitoso
 */
function storageClear() {
    try {
        const prefix = CONFIG.STORAGE.PREFIX;
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
            if (key.startsWith(prefix)) {
                localStorage.removeItem(key);
            }
        });
        return true;
    } catch (error) {
        console.error('Error al limpiar storage:', error);
        return false;
    }
}

// ============================================
// MANIPULACIÓN DE DOM
// ============================================

/**
 * Selecciona un elemento del DOM
 * @param {string} selector - Selector CSS
 * @returns {Element|null} Elemento encontrado o null
 */
function $(selector) {
    return document.querySelector(selector);
}

/**
 * Selecciona múltiples elementos del DOM
 * @param {string} selector - Selector CSS
 * @returns {NodeList} Lista de elementos
 */
function $$(selector) {
    return document.querySelectorAll(selector);
}

/**
 * Verifica si un elemento tiene una clase
 * @param {Element} element - Elemento HTML
 * @param {string} className - Nombre de la clase
 * @returns {boolean}
 */
function hasClass(element, className) {
    return element && element.classList.contains(className);
}

/**
 * Agrega una clase a un elemento
 * @param {Element} element - Elemento HTML
 * @param {string} className - Nombre de la clase
 */
function addClass(element, className) {
    element && element.classList.add(className);
}

/**
 * Remueve una clase de un elemento
 * @param {Element} element - Elemento HTML
 * @param {string} className - Nombre de la clase
 */
function removeClass(element, className) {
    element && element.classList.remove(className);
}

/**
 * Alterna una clase en un elemento
 * @param {Element} element - Elemento HTML
 * @param {string} className - Nombre de la clase
 */
function toggleClass(element, className) {
    element && element.classList.toggle(className);
}

/**
 * Establece atributos en un elemento
 * @param {Element} element - Elemento HTML
 * @param {Object} attributes - Objeto con atributos clave-valor
 */
function setAttributes(element, attributes) {
    if (!element) return;
    Object.entries(attributes).forEach(([key, value]) => {
        element.setAttribute(key, value);
    });
}

/**
 * Habilita un elemento (remueve disabled)
 * @param {Element} element - Elemento HTML
 */
function enable(element) {
    element && element.removeAttribute('disabled');
}

/**
 * Deshabilita un elemento (agrega disabled)
 * @param {Element} element - Elemento HTML
 */
function disable(element) {
    element && element.setAttribute('disabled', 'disabled');
}

/**
 * Muestra un elemento (remueve display: none)
 * @param {Element} element - Elemento HTML
 */
function show(element) {
    if (element) element.style.display = '';
}

/**
 * Oculta un elemento (agrega display: none)
 * @param {Element} element - Elemento HTML
 */
function hide(element) {
    if (element) element.style.display = 'none';
}

/**
 * Establece el texto de un elemento
 * @param {Element} element - Elemento HTML
 * @param {string} text - Texto a establecer
 */
function setText(element, text) {
    if (element) element.textContent = text;
}

/**
 * Obtiene el texto de un elemento
 * @param {Element} element - Elemento HTML
 * @returns {string} Texto del elemento
 */
function getText(element) {
    return element ? element.textContent : '';
}

/**
 * Establece el HTML de un elemento
 * @param {Element} element - Elemento HTML
 * @param {string} html - HTML a establecer
 */
function setHTML(element, html) {
    if (element) element.innerHTML = html;
}

/**
 * Obtiene el HTML de un elemento
 * @param {Element} element - Elemento HTML
 * @returns {string} HTML del elemento
 */
function getHTML(element) {
    return element ? element.innerHTML : '';
}

/**
 * Limpia el contenido de un elemento
 * @param {Element} element - Elemento HTML
 */
function clearElement(element) {
    if (element) element.innerHTML = '';
}

// ============================================
// VALIDACIONES Y CONVERSIONES
// ============================================

/**
 * Valida que un email sea correcto
 * @param {string} email - Email a validar
 * @returns {boolean}
 */
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Valida que una cadena no esté vacía
 * @param {string} text - Texto a validar
 * @returns {boolean}
 */
function isNotEmpty(text) {
    return text && text.trim().length > 0;
}

/**
 * Valida una fecha
 * @param {string} dateStr - Fecha en formato YYYY-MM-DD
 * @returns {boolean}
 */
function isValidDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    return date instanceof Date && !isNaN(date.getTime());
}

/**
 * Valida una hora
 * @param {string} timeStr - Hora en formato HH:MM
 * @returns {boolean}
 */
function isValidTime(timeStr) {
    const regex = /^([01]\d|2[0-3]):[0-5]\d$/;
    return regex.test(timeStr);
}

/**
 * Valida que la fecha no sea futura
 * @param {string} dateStr - Fecha en formato YYYY-MM-DD
 * @returns {boolean}
 */
function isNotFutureDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date <= today;
}

/**
 * Convierte un objeto a parámetros de URL
 * @param {Object} obj - Objeto a convertir
 * @returns {string} Parámetros URL codificados
 */
function objectToQueryString(obj) {
    return Object.entries(obj)
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
        .join('&');
}

/**
 * Convierte parámetros URL a objeto
 * @param {string} queryString - Parámetros URL
 * @returns {Object} Objeto con los parámetros
 */
function queryStringToObject(queryString) {
    const obj = {};
    queryString.split('&').forEach(param => {
        const [key, value] = param.split('=');
        obj[decodeURIComponent(key)] = decodeURIComponent(value);
    });
    return obj;
}

/**
 * Escapa caracteres especiales HTML
 * @param {string} text - Texto a escapar
 * @returns {string} Texto escapado
 */
function escapeHTML(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Capitaliza la primera letra de una cadena
 * @param {string} text - Texto a capitalizar
 * @returns {string} Texto capitalizado
 */
function capitalize(text) {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Convierte camelCase a palabras separadas
 * @param {string} camelCase - Texto en camelCase
 * @returns {string} Texto con palabras separadas
 */
function camelCaseToWords(camelCase) {
    return camelCase
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase())
        .trim();
}

// ============================================
// OPERACIONES ASINCRÓNICAS
// ============================================

/**
 * Realiza una pausa (delay)
 * @param {number} ms - Milisegundos a esperar
 * @returns {Promise}
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Realiza una solicitud fetch con manejo de errores
 * @param {string} url - URL a llamar
 * @param {Object} options - Opciones de fetch
 * @returns {Promise<*>} Respuesta JSON
 */
async function fetchAPI(url, options = {}) {
    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error en fetchAPI:', error);
        throw error;
    }
}

/**
 * Realiza una solicitud GET
 * @param {string} url - URL a llamar
 * @returns {Promise<*>} Respuesta JSON
 */
async function get(url) {
    return fetchAPI(url, { method: 'GET' });
}

/**
 * Realiza una solicitud POST
 * @param {string} url - URL a llamar
 * @param {Object} data - Datos a enviar
 * @returns {Promise<*>} Respuesta JSON
 */
async function post(url, data) {
    return fetchAPI(url, {
        method: 'POST',
        body: JSON.stringify(data)
    });
}

// ============================================
// UTILIDADES DE DEBUG
// ============================================

/**
 * Registra información en consola con prefijo
 * @param {*} message - Mensaje a mostrar
 * @param {string} type - Tipo (log, warn, error, info)
 */
function log(message, type = 'log') {
    const prefix = `[${CONFIG.APP_NAME}]`;
    console[type](prefix, message);
}

/**
 * Muestra información de depuración
 * @param {*} message - Mensaje a mostrar
 */
function debug(message) {
    if (process.env.DEBUG || localStorage.getItem('debug')) {
        log(message, 'info');
    }
}

/**
 * Mide el tiempo de ejecución de una función
 * @param {string} label - Etiqueta para el timer
 * @param {Function} fn - Función a ejecutar
 * @returns {*} Resultado de la función
 */
function measureTime(label, fn) {
    const start = performance.now();
    const result = fn();
    const end = performance.now();
    log(`${label}: ${(end - start).toFixed(2)}ms`, 'info');
    return result;
}

/**
 * Muestra información del navegador
 */
function showBrowserInfo() {
    log(`Navegador: ${navigator.userAgent}`, 'info');
    log(`Storage disponible: ${navigator.storage.estimate() ? 'Sí' : 'No'}`, 'info');
}

// ============================================
// COOKIES
// ============================================

/**
 * Establece una cookie
 * @param {string} name - Nombre de la cookie
 * @param {string} value - Valor de la cookie
 * @param {number} days - Días de expiración
 */
function setCookie(name, value, days = 7) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/`;
}

/**
 * Obtiene una cookie
 * @param {string} name - Nombre de la cookie
 * @returns {string} Valor de la cookie o vacío
 */
function getCookie(name) {
    const nameEQ = `${name}=`;
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
        cookie = cookie.trim();
        if (cookie.indexOf(nameEQ) === 0) {
            return cookie.substring(nameEQ.length);
        }
    }
    return '';
}

/**
 * Elimina una cookie
 * @param {string} name - Nombre de la cookie
 */
function deleteCookie(name) {
    setCookie(name, '', -1);
}

// ============================================
// EVENTO LISTENERS
// ============================================

/**
 * Agrega un listener a múltiples elementos
 * @param {string} selector - Selector CSS
 * @param {string} event - Nombre del evento
 * @param {Function} callback - Función a ejecutar
 */
function onAll(selector, event, callback) {
    $$(selector).forEach(element => {
        element.addEventListener(event, callback);
    });
}

/**
 * Agrega un listener que se ejecuta una sola vez
 * @param {Element} element - Elemento HTML
 * @param {string} event - Nombre del evento
 * @param {Function} callback - Función a ejecutar
 */
function once(element, event, callback) {
    element.addEventListener(event, callback, { once: true });
}

/**
 * Delega un evento a un elemento padre
 * @param {string} parentSelector - Selector del elemento padre
 * @param {string} childSelector - Selector del elemento hijo
 * @param {string} event - Nombre del evento
 * @param {Function} callback - Función a ejecutar
 */
function delegate(parentSelector, childSelector, event, callback) {
    const parent = $(parentSelector);
    if (!parent) return;
    
    parent.addEventListener(event, (e) => {
        if (e.target.closest(childSelector)) {
            callback.call(e.target.closest(childSelector), e);
        }
    });
}

// ============================================
// ANIMACIONES Y TRANSICIONES
// ============================================

/**
 * Anima un valor de un número a otro
 * @param {number} from - Valor inicial
 * @param {number} to - Valor final
 * @param {number} duration - Duración en ms
 * @param {Function} update - Función que se ejecuta en cada frame
 * @returns {Promise} Promesa que se resuelve al terminar
 */
function animateValue(from, to, duration, update) {
    return new Promise(resolve => {
        const start = performance.now();
        
        const frame = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const value = from + (to - from) * progress;
            update(value);
            
            if (progress < 1) {
                requestAnimationFrame(frame);
            } else {
                resolve();
            }
        };
        
        requestAnimationFrame(frame);
    });
}

/**
 * Hace scroll suave a un elemento
 * @param {Element} element - Elemento a cual hacer scroll
 * @param {number} duration - Duración en ms
 */
function smoothScroll(element, duration = 1000) {
    if (!element) return;
    
    const target = element.getBoundingClientRect().top + window.scrollY;
    const start = window.scrollY;
    const distance = target - start;
    
    animateValue(0, distance, duration, (value) => {
        window.scrollTo(0, start + value);
    });
}

// Exportar funciones utilitarias (Compatible con módulos)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // Storage
        storageSet, storageGet, storageRemove, storageClear,
        // DOM
        $, $$, hasClass, addClass, removeClass, toggleClass,
        setAttributes, enable, disable, show, hide,
        setText, getText, setHTML, getHTML, clearElement,
        // Validaciones
        isValidEmail, isNotEmpty, isValidDate, isValidTime, isNotFutureDate,
        // Conversiones
        objectToQueryString, queryStringToObject, escapeHTML, capitalize,
        camelCaseToWords,
        // Async
        delay, fetchAPI, get, post,
        // Debug
        log, debug, measureTime, showBrowserInfo,
        // Cookies
        setCookie, getCookie, deleteCookie,
        // Eventos
        onAll, once, delegate,
        // Animaciones
        animateValue, smoothScroll
    };
}
