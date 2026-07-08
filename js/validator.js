/**
 * ============================================
 * VALIDATOR.JS - Validación de Formularios
 * ============================================
 * Sistema de validación de formularios robusto
 * con mensajes de error contextuales y
 * validación en tiempo real.
 */

// ============================================
// CLASE VALIDADOR
// ============================================

class FormValidator {
    /**
     * Constructor del validador
     * @param {string} formSelector - Selector del formulario
     */
    constructor(formSelector) {
        this.form = $(formSelector);
        this.errors = {};
        this.isDirty = false;
        
        if (!this.form) {
            console.error(`Formulario no encontrado: ${formSelector}`);
            return;
        }
        
        this.initializeValidators();
    }

    /**
     * Inicializa validadores en tiempo real
     */
    initializeValidators() {
        // Validar fecha
        const dateInput = $('#incidentDate');
        if (dateInput) {
            dateInput.addEventListener('change', () => this.validateDate());
            // Establecer fecha máxima como hoy
            dateInput.setAttribute('max', getTodayDate());
        }

        // Validar hora
        const timeInput = $('#incidentTime');
        if (timeInput) {
            timeInput.addEventListener('change', () => this.validateTime());
        }

        // Validar lugar
        const locationInput = $('#incidentLocation');
        if (locationInput) {
            locationInput.addEventListener('blur', () => this.validateLocation());
            locationInput.addEventListener('input', () => { this.isDirty = true; });
        }

        // Validar tipo de incidente
        const typeSelect = $('#incidentType');
        if (typeSelect) {
            typeSelect.addEventListener('change', () => this.validateIncidentType());
        }

        // Validar descripción
        const descriptionInput = $('#incidentDescription');
        if (descriptionInput) {
            descriptionInput.addEventListener('input', () => {
                this.validateDescription();
                this.updateCharCount();
            });
            descriptionInput.addEventListener('blur', () => this.validateDescription());
        }

        // Validar operador
        const operatorInput = $('#operatorName');
        if (operatorInput) {
            operatorInput.addEventListener('blur', () => this.validateOperator());
            operatorInput.addEventListener('input', () => { this.isDirty = true; });
        }

        // Validar prioridad
        const priorityInputs = $$('input[name="priorityLevel"]');
        priorityInputs.forEach(input => {
            input.addEventListener('change', () => this.validatePriority());
        });

        // Escuchar cambios en el formulario
        this.form.addEventListener('change', () => { this.isDirty = true; });
    }

    /**
     * Valida el campo de fecha
     * @returns {boolean} Es válido
     */
    validateDate() {
        const input = $('#incidentDate');
        const errorElement = $('#errorDate');
        const value = input.value;

        let isValid = true;
        let errorMessage = '';

        if (!value) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.REQUIRED;
        } else if (!isValidDate(value)) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.INVALID_DATE;
        } else if (!isNotFutureDate(value)) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.FUTURE_DATE;
        }

        this.setFieldError('incidentDate', !isValid, errorMessage);
        return isValid;
    }

    /**
     * Valida el campo de hora
     * @returns {boolean} Es válido
     */
    validateTime() {
        const input = $('#incidentTime');
        const errorElement = $('#errorTime');
        const value = input.value;

        let isValid = true;
        let errorMessage = '';

        if (!value) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.REQUIRED;
        } else if (!isValidTime(value)) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.INVALID_TIME;
        }

        this.setFieldError('incidentTime', !isValid, errorMessage);
        return isValid;
    }

    /**
     * Valida el campo de ubicación
     * @returns {boolean} Es válido
     */
    validateLocation() {
        const input = $('#incidentLocation');
        const value = input.value;

        let isValid = true;
        let errorMessage = '';

        if (!value || !isNotEmpty(value)) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.REQUIRED;
        } else if (value.length > CONFIG.FORM.MAX_LOCATION_LENGTH) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.MAX_LENGTH
                .replace('{0}', CONFIG.FORM.MAX_LOCATION_LENGTH);
        }

        this.setFieldError('incidentLocation', !isValid, errorMessage);
        return isValid;
    }

    /**
     * Valida el tipo de incidente
     * @returns {boolean} Es válido
     */
    validateIncidentType() {
        const select = $('#incidentType');
        const value = select.value;

        const isValid = value && isNotEmpty(value);
        this.setFieldError('incidentType', !isValid, VALIDATION_MESSAGES.NO_SELECTION);
        
        return isValid;
    }

    /**
     * Valida la descripción
     * @returns {boolean} Es válido
     */
    validateDescription() {
        const input = $('#incidentDescription');
        const value = input.value;

        let isValid = true;
        let errorMessage = '';

        if (!value || !isNotEmpty(value)) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.REQUIRED;
        } else if (value.length < 10) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.MIN_LENGTH.replace('{0}', '10');
        } else if (value.length > CONFIG.FORM.MAX_DESCRIPTION_LENGTH) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.MAX_LENGTH
                .replace('{0}', CONFIG.FORM.MAX_DESCRIPTION_LENGTH);
        }

        this.setFieldError('incidentDescription', !isValid, errorMessage);
        return isValid;
    }

    /**
     * Valida el nombre del operador
     * @returns {boolean} Es válido
     */
    validateOperator() {
        const input = $('#operatorName');
        const value = input.value;

        let isValid = true;
        let errorMessage = '';

        if (!value || !isNotEmpty(value)) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.REQUIRED;
        } else if (value.length < 3) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.MIN_LENGTH.replace('{0}', '3');
        } else if (value.length > CONFIG.FORM.MAX_OPERATOR_NAME_LENGTH) {
            isValid = false;
            errorMessage = VALIDATION_MESSAGES.MAX_LENGTH
                .replace('{0}', CONFIG.FORM.MAX_OPERATOR_NAME_LENGTH);
        }

        this.setFieldError('operatorName', !isValid, errorMessage);
        return isValid;
    }

    /**
     * Valida el nivel de prioridad
     * @returns {boolean} Es válido
     */
    validatePriority() {
        const selected = $('input[name="priorityLevel"]:checked');
        const isValid = selected !== null;

        const errorElement = $('#errorPriority');
        if (!isValid && errorElement) {
            setText(errorElement, VALIDATION_MESSAGES.NO_SELECTION);
            addClass(errorElement, 'show');
        } else if (errorElement) {
            removeClass(errorElement, 'show');
        }

        return isValid;
    }

    /**
     * Establece el estado de error de un campo
     * @param {string} fieldName - Nombre del campo
     * @param {boolean} hasError - ¿Tiene error?
     * @param {string} errorMessage - Mensaje de error
     */
    setFieldError(fieldName, hasError, errorMessage = '') {
        const input = $(`#${fieldName}`);
        const errorElement = $(`#error${capitalize(this.camelToSnake(fieldName))}`);

        if (!input) return;

        if (hasError) {
            addClass(input, 'is-invalid');
            if (errorElement) {
                setText(errorElement, errorMessage);
                addClass(errorElement, 'show');
            }
            this.errors[fieldName] = errorMessage;
        } else {
            removeClass(input, 'is-invalid');
            if (errorElement) {
                removeClass(errorElement, 'show');
            }
            delete this.errors[fieldName];
        }
    }

    /**
     * Convierte camelCase a snake_case
     * @param {string} str - Cadena a convertir
     * @returns {string}
     */
    camelToSnake(str) {
        return str.replace(/([A-Z])/g, (match) => capitalize(match.toLowerCase()));
    }

    /**
     * Actualiza el contador de caracteres
     */
    updateCharCount() {
        const textarea = $('#incidentDescription');
        const counter = $('#charCount');
        
        if (textarea && counter) {
            setText(counter, textarea.value.length.toString());
        }
    }

    /**
     * Valida todo el formulario
     * @returns {boolean} Es válido el formulario completo
     */
    validateAll() {
        const results = [
            this.validateDate(),
            this.validateTime(),
            this.validateLocation(),
            this.validateIncidentType(),
            this.validateDescription(),
            this.validateOperator(),
            this.validatePriority()
        ];

        return results.every(result => result === true);
    }

    /**
     * Obtiene todos los errores
     * @returns {Object} Objeto con errores
     */
    getErrors() {
        return { ...this.errors };
    }

    /**
     * Verifica si hay errores
     * @returns {boolean}
     */
    hasErrors() {
        return Object.keys(this.errors).length > 0;
    }

    /**
     * Limpia los errores
     */
    clearErrors() {
        this.errors = {};
        $$('.is-invalid').forEach(element => {
            removeClass(element, 'is-invalid');
        });
        $$('.invalid-feedback.show').forEach(element => {
            removeClass(element, 'show');
        });
    }

    /**
     * Obtiene los datos del formulario validados
     * @returns {Object|null} Datos validados o null si hay errores
     */
    getFormData() {
        if (!this.validateAll()) {
            return null;
        }

        return {
            date: $('#incidentDate').value,
            time: $('#incidentTime').value,
            location: $('#incidentLocation').value,
            type: $('#incidentType').value,
            description: $('#incidentDescription').value,
            operator: $('#operatorName').value,
            priority: $('input[name="priorityLevel"]:checked').value
        };
    }

    /**
     * Limpia el formulario y los errores
     */
    clearForm() {
        this.form.reset();
        this.clearErrors();
        this.isDirty = false;
        this.updateCharCount();
        // Resaltar fecha y hora actual
        $('#incidentDate').value = getTodayDate();
        $('#incidentTime').value = getCurrentTime();
    }

    /**
     * Rellena el formulario con datos
     * @param {Object} data - Datos a establecer
     */
    populateForm(data) {
        if (data.date) $('#incidentDate').value = data.date;
        if (data.time) $('#incidentTime').value = data.time;
        if (data.location) $('#incidentLocation').value = data.location;
        if (data.type) $('#incidentType').value = data.type;
        if (data.description) $('#incidentDescription').value = data.description;
        if (data.operator) $('#operatorName').value = data.operator;
        if (data.priority) {
            const priorityInput = $(`input[value="${data.priority}"]`);
            if (priorityInput) priorityInput.checked = true;
        }
        this.updateCharCount();
    }

    /**
     * Marca todos los campos como visitados
     */
    markAllTouched() {
        $$('.form-control-security, .form-select.form-control-security').forEach(input => {
            input.addEventListener('blur', function() {
                addClass(this, 'was-validated');
            }, { once: true });
        });
    }
}

// ============================================
// INSTANCIA GLOBAL DEL VALIDADOR
// ============================================

let formValidator = null;

/**
 * Inicializa el validador de formulario
 */
function initializeFormValidator() {
    formValidator = new FormValidator('#incidentForm');
    
    // Llenar campos con valores actuales
    formValidator.clearForm();
}

/**
 * Obtiene la instancia del validador
 * @returns {FormValidator}
 */
function getFormValidator() {
    if (!formValidator) {
        initializeFormValidator();
    }
    return formValidator;
}
