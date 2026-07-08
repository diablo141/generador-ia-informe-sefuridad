# INSTRUCCIONES DE INSTALACIÓN Y DESPLIEGUE

## 🎯 Guía Rápida de Inicio

### Requisitos Mínimos
- Navegador web moderno (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Conexión a internet (para cargar librerías CDN)
- 2 MB de espacio en disco
- 10 MB de almacenamiento local del navegador

### Instalación Local (5 minutos)

#### Opción 1: Descargar y Abrir
```bash
1. Descarga todos los archivos del proyecto
2. Asegúrate que la estructura sea correcta:
   - index.html
   - css/styles.css
   - css/responsive.css
   - js/*.js (todos los archivos JS)

3. Abre index.html en tu navegador
4. ¡Listo! La app está funcionando
```

#### Opción 2: Servidor Local (Recomendado)
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server

# Con PHP
php -S localhost:8000

# Luego abre: http://localhost:8000
```

### Verificación de Instalación
- [ ] El header con logo aparece
- [ ] El formulario carga sin errores
- [ ] Puedes escribir en los campos
- [ ] Los botones responden al click
- [ ] Abre la consola (F12) sin errores rojos

---

## 📦 Archivos y Descripciones

### HTML
**index.html** (1.2 KB)
- Estructura HTML5 semántica
- Integración con Bootstrap y Font Awesome
- Comentarios de secciones
- Accesibilidad incorporada

### CSS
**css/styles.css** (20 KB)
- Estilos profesionales
- Colores de seguridad
- Animaciones suaves
- Sistema de componentes
- Variables CSS para fácil customización

**css/responsive.css** (12 KB)
- Media queries completas
- Mobile-first responsive
- Soporte para modo oscuro
- Optimizaciones para impresión
- Accesibilidad mejorada

### JavaScript
**js/config.js** (6 KB)
- Configuración centralizada
- Tipos de incidentes
- Niveles de prioridad
- Mensajes globales
- URLs de API (preparadas para IA)

**js/utils.js** (15 KB)
- Gestión de localStorage
- Manipulación de DOM
- Validaciones
- Operaciones asincrónicas
- Utilidades de debug

**js/validator.js** (10 KB)
- Clase FormValidator
- Validaciones en tiempo real
- Gestión de errores
- Manipulación de formularios

**js/incidentManager.js** (12 KB)
- Clase IncidentManager
- CRUD completo
- Búsqueda y estadísticas
- Exportación/importación

**js/reportGenerator.js** (11 KB)
- Clase ReportGenerator
- Generación de HTML
- Exportación múltiple
- Integración con IA preparada

**js/ui.js** (10 KB)
- Gestión de interfaz
- Notificaciones
- Updates de vista previa
- Listeners de eventos

**js/app.js** (12 KB)
- Clase SecureReportAIApp
- Inicialización
- Coordinación de módulos
- Servicios globales

---

## 🔧 Configuración Personalizada

### Cambiar Paleta de Colores
Edita `css/styles.css` (líneas 1-20):
```css
:root {
    --color-primary-dark: #0d1b2a;      /* Tu color */
    --color-accent-red: #d32f2f;        /* Tu color */
    /* ... más variables */
}
```

### Agregar Nuevos Tipos de Incidente
Edita `js/config.js`:
```javascript
const INCIDENT_TYPES = {
    // ... tipos existentes ...
    NEW_TYPE: {
        id: 'nuevo_tipo',
        name: 'Nuevo Tipo',
        icon: 'fa-new-icon',
        color: '#ffffff',
        description: 'Descripción'
    }
};
```

### Cambiar Límites de Campo
Edita `js/config.js`:
```javascript
const CONFIG = {
    FORM: {
        MAX_DESCRIPTION_LENGTH: 500,    // Cambiar valor
        MAX_OPERATOR_NAME_LENGTH: 100,  // Cambiar valor
        // ...
    }
};
```

### Integrar con tu Servidor
Edita `js/config.js`:
```javascript
const CONFIG = {
    API: {
        BASE_URL: 'https://tu-servidor.com/api/v1',
        // ... endpoints
    }
};
```

---

## 🌐 Despliegue en Producción

### En Servidor Web
```bash
1. Copia todos los archivos a tu servidor web
2. Asegúrate que los permisos sean correctos (644 para archivos)
3. Usa HTTPS obligatoriamente
4. Configura headers de seguridad:
   - X-Content-Type-Options: nosniff
   - X-Frame-Options: DENY
   - X-XSS-Protection: 1; mode=block
```

### Ejemplo Nginx
```nginx
server {
    listen 443 ssl;
    server_name secure-report.example.com;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    root /var/www/securereport;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
    
    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options DENY;
    add_header X-XSS-Protection "1; mode=block";
}
```

### Ejemplo Apache
```apache
<VirtualHost *:443>
    ServerName secure-report.example.com
    DocumentRoot /var/www/securereport
    
    SSLEngine on
    SSLCertificateFile /path/to/cert.pem
    SSLCertificateKeyFile /path/to/key.pem
    
    <Directory /var/www/securereport>
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
    
    Header always set X-Content-Type-Options "nosniff"
    Header always set X-Frame-Options "DENY"
    Header always set X-XSS-Protection "1; mode=block"
</VirtualHost>
```

---

## 🔐 Medidas de Seguridad

### Para Desarrollo
✅ Prueba en localhost
✅ Revisa la consola de errores
✅ Usa DevTools (F12)

### Para Producción
✅ Usa HTTPS obligatorio
✅ Configura CSP (Content Security Policy)
✅ Implementa autenticación de usuarios
✅ Valida datos en servidor
✅ Usa HSTS headers
✅ Implementa rate limiting
✅ Audita regularmente

### Ejemplo CSP Header
```
Content-Security-Policy: 
  default-src 'self'; 
  script-src 'self' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com; 
  style-src 'self' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com; 
  font-src 'self' https://cdnjs.cloudflare.com;
```

---

## 📊 Optimizaciones de Rendimiento

### Minificación (Opcional)
```bash
# Instalar herramientas
npm install -g csso-cli terser

# Minificar CSS
csso css/styles.css --output css/styles.min.css

# Minificar JS
terser js/app.js --compress --mangle --output js/app.min.js
```

### Caché del Navegador
```nginx
# En Nginx
location ~* \.(css|js|jpg|jpeg|png|gif|ico)$ {
    expires 30d;
    add_header Cache-Control "public, immutable";
}
```

### Compresión Gzip
```nginx
gzip on;
gzip_types text/plain text/css text/javascript application/json;
gzip_min_length 1000;
```

---

## 🧪 Testing

### Testing Manual
```
1. Abre aplicación en múltiples navegadores
2. Prueba formulario con datos válidos
3. Prueba validaciones con datos inválidos
4. Genera reportes
5. Descarga archivos
6. Prueba responsive en móvil
```

### Testing Automatizado (Futuro)
```javascript
// Con Jest o Vitest
describe('FormValidator', () => {
    it('should validate required fields', () => {
        // tests aquí
    });
});
```

---

## 🐛 Debugging

### Habilitar Modo Debug
```javascript
// En consola
localStorage.setItem('debug', '1');
location.reload();
```

### Ver Logs en Consola
```javascript
// Todos los logs aparecerán con [SecureReport AI]
// Abre DevTools (F12) → Console
```

### Inspeccionar Almacenamiento
```javascript
// Ver todos los datos guardados
window.__SECURE_REPORT_AI__.incidentManager.getAllIncidents()

// Exportar como JSON
console.log(window.exportData())
```

---

## 🔄 Actualización

### Actualizar Archivos
```bash
1. Descarga archivos nuevos
2. Reemplaza en tu servidor (excepto datos en localStorage)
3. Limpia cache del navegador (Ctrl+Shift+R)
4. Verifica que funcione todo
```

### Backwards Compatibility
```javascript
// La app verifica versión
if (CONFIG.APP_VERSION !== storageGet('lastVersion')) {
    // Migración automática de datos
}
```

---

## 📞 Soporte y Ayuda

### Errores Comunes

**Error: "localStorage is not defined"**
- Solución: Usa navegador moderno, no IE11

**Error: "Bootstrap not found"**
- Solución: Verifica conexión a internet (CDN)

**Datos se pierden al recargar**
- Solución: Verifica que localStorage esté habilitado

### Logs Útiles
```
Ver qué modelos se cargan: En consola, app
Ver incidentes: window.printStats()
Exportar datos: window.downloadAppData()
```

---

## 📈 Métricas de Rendimiento

### Targets
- First Paint: < 500ms
- First Contentful Paint: < 800ms
- Time to Interactive: < 1500ms
- Lighthouse Score: > 90

### Medir
```javascript
// En consola
window.performance.timing
performance.mark('inicio')
// ... código ...
performance.mark('fin')
performance.measure('duracion', 'inicio', 'fin')
performance.getEntriesByType('measure')
```

---

## 🎓 Recursos de Aprendizaje

- MDN Web Docs: https://developer.mozilla.org
- Bootstrap Docs: https://getbootstrap.com/docs
- Font Awesome: https://fontawesome.com/docs
- JavaScript ES6: https://exploringjs.com/es6/

---

**Última actualización: 2026-07-08**
