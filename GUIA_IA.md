# 🤖 Guía del Módulo de Inteligencia Artificial

## Resumen

El módulo de Inteligencia Artificial de SecureReport AI permite generar análisis automáticos de incidentes utilizando diferentes proveedores de IA (OpenAI, Azure, Google Gemini o Mock para pruebas).

## ✨ Características Principales

### 6 Secciones de Análisis Automático
1. **📋 Resumen Ejecutivo** - Análisis general del incidente
2. **⚠️ Clasificación de Riesgo** - Nivel de riesgo (Bajo/Medio/Alto)
3. **🔍 Posibles Causas** - Identificación de causas raíz
4. **🛡️ Recomendaciones** - Sugerencias de seguridad
5. **⚡ Acciones Inmediatas** - Pasos inmediatos a tomar
6. **📝 Observaciones** - Notas finales y consideraciones

### Múltiples Formatos de Exportación
- 📄 **PDF** - Informe profesional de 3 páginas
- 📋 **JSON** - Datos estructurados para integración
- 📊 **CSV** - Formato tabular para análisis

### Historial de Reportes
- Guardar análisis en el navegador
- Búsqueda y filtrado de reportes
- Estadísticas de uso
- Exportación/importación de historial

## 🚀 Comenzar

### 1. Acceder a la Configuración de IA

**Opción 1: Desde el menú de navegación**
- Haz clic en "IA" en la barra de navegación superior

**Opción 2: Al generar un informe**
- Haz clic en el botón "Generar Informe IA"
- Si no hay proveedor configurado, se abrirá el modal de configuración

### 2. Seleccionar Proveedor

Hay 4 proveedores disponibles:

#### 🧪 **Mock (Proveedor de Prueba)**
- **Perfecto para:** Probar sin API
- **Ventajas:**
  - No requiere clave API
  - Respuestas simuladas realistas
  - Ideal para desarrollo y demostración
- **Desventajas:**
  - Las respuestas no son reales
  - No analiza el contenido actual

#### 🤖 **OpenAI GPT**
- **Modelos:** GPT-4, GPT-3.5-turbo
- **Obtener clave API:**
  1. Visita [platform.openai.com](https://platform.openai.com)
  2. Crea una cuenta o inicia sesión
  3. Ve a "API keys"
  4. Haz clic en "Create new secret key"
  5. Copia la clave (no se mostrará nuevamente)

#### ☁️ **Azure OpenAI**
- **Modelos:** GPT-4, GPT-3.5-turbo (vía Azure)
- **Obtener clave API:**
  1. Ve a [portal.azure.com](https://portal.azure.com)
  2. Crea un recurso "OpenAI"
  3. Obtén la clave API y el endpoint
  4. Configura en SecureReport AI

#### 🔍 **Google Gemini**
- **Modelos:** Gemini Pro
- **Obtener clave API:**
  1. Visita [makersuite.google.com](https://makersuite.google.com/app/apikey)
  2. Haz clic en "Create API Key"
  3. Selecciona el proyecto
  4. Copia la clave

### 3. Configurar la Clave API

1. Selecciona el proveedor
2. Ingresa tu clave API
3. **Importante:** Marca "Recordar clave en este dispositivo" si deseas guardarla
4. Haz clic en "Probar Conexión" (recomendado)
5. Haz clic en "Guardar"

## 📊 Generar Análisis

### Pasos:

1. **Completa el formulario de incidente**
   - Fecha y hora
   - Ubicación
   - Tipo de incidente
   - Descripción detallada
   - Operador
   - Nivel de prioridad

2. **Haz clic en "Generar Informe IA"**
   - Se mostrará un indicador de carga
   - El análisis tardará unos segundos (depende del proveedor)

3. **Verás 6 tarjetas con los resultados:**
   - Cada sección tiene su propio color
   - Puedes desplazarte dentro de cada tarjeta
   - Los textos son seleccionables

## 💾 Guardar y Descargar

### Opciones de Descarga

**PDF**
- Abre un diálogo de impresión
- Puedes imprimir o guardar como PDF
- Incluye información profesional en 3 páginas

**JSON**
- Descarga los datos estructurados
- Útil para integración con otros sistemas
- Incluye metadatos del análisis

**CSV**
- Formato tabular
- Compatible con Excel y Google Sheets
- Perfecto para análisis posterior

### Guardar en Historial

- Haz clic en "Guardar" para guardar en el navegador
- Se almacena en localStorage (no en servidores)
- Puedes guardar múltiples análisis

## 🔒 Seguridad y Privacidad

### Almacenamiento de Claves API
- **Las claves se guardan SOLO en el navegador**
- NO se envían a servidores externos (excepto a los proveedores de IA)
- Desmarca "Recordar clave" si usas un dispositivo compartido

### Datos de Análisis
- Los incidentes se envían a los proveedores de IA configurados
- Lee las políticas de privacidad de cada proveedor
- El historial se guarda en localStorage del navegador

### Mejor Práctica
- Usa "Mock" para datos sensibles
- Configura claves API con permisos limitados
- Limpia el historial regularmente

## 📈 Estadísticas y Reportes

### Ver Estadísticas
```javascript
// En la consola del navegador
getReportHistory().getStatistics()
```

Verás información como:
- Total de reportes generados
- Reportes por proveedor
- Reportes por tipo de incidente
- Uso de almacenamiento

### Limpiar Almacenamiento
```javascript
// Elimina reportes más antiguos de 30 días
getReportHistory().cleanupOldReports(30)

// Elimina todos los reportes
getReportHistory().clearAll()
```

## 🐛 Solución de Problemas

### Error: "Clave API no válida"
- Verifica que la clave sea correcta
- No debe haber espacios antes/después
- Para OpenAI: debe comenzar con "sk-"

### Error: "No se puede conectar"
- Verifica tu conexión a internet
- Comprueba que el proveedor esté disponible
- Intenta con el proveedor "Mock"
- Revisa la consola del navegador (F12)

### Los resultados son iguales siempre
- Estás usando el proveedor "Mock"
- Cambia a OpenAI, Azure o Google para análisis reales

### El análisis tarda mucho
- Es normal (puede ser 10-30 segundos)
- Depende de la carga del proveedor
- Verifica tu conexión a internet

### No puedo guardar el historial
- Verifica que localStorage esté habilitado
- Navega a Configuración > Privacidad > Cookies
- Asegúrate de que el sitio pueda usar almacenamiento local

## 💡 Consejos y Buenas Prácticas

### Para Mejores Resultados
1. **Sé específico en la descripción**
   - Incluye detalles relevantes
   - Evita información irrelevante
   - Sé claro en tu lenguaje

2. **Completa todos los campos**
   - Cuanta más información, mejor análisis
   - El tipo de incidente es importante
   - La ubicación y hora ayudan al contexto

3. **Revisa los resultados**
   - Valida que el análisis tiene sentido
   - Cuestiona resultados inesperados
   - La IA no es 100% precisa

### Costo
- **Mock:** Gratis
- **OpenAI:** ~$0.01-0.05 por análisis
- **Azure:** Según plan de precios de Azure
- **Google:** Gratis en plan de prueba

## 🔗 Recursos Útiles

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Azure OpenAI Service](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [Google Gemini API](https://ai.google.dev/)
- [SecureReport AI Documentation](./README.md)

## 🎓 Ejemplos de Uso

### Ejemplo 1: Análisis Rápido con Mock
```
1. Abre SecureReport AI
2. Rellena el formulario (puedes usar datos de ejemplo)
3. Haz clic en "Generar Informe IA"
4. Los resultados aparecen inmediatamente
5. Descarga como PDF/JSON/CSV
```

### Ejemplo 2: Configurar OpenAI
```
1. Obtén clave API desde https://platform.openai.com
2. Navega a "IA" en el menú
3. Selecciona "OpenAI GPT"
4. Ingresa tu clave
5. Haz clic en "Probar Conexión"
6. Haz clic en "Guardar"
7. Ahora puedes generar análisis reales
```

### Ejemplo 3: Exportar Historial
```javascript
// En la consola
const history = getReportHistory();
history.downloadAsJSON();     // Descargar como JSON
history.downloadAsCSV();      // Descargar como CSV
```

## 🤝 Soporte

Si encuentras problemas:
1. Revisa la consola (F12 > Console)
2. Verifica los logs: `log('tu mensaje', 'info')`
3. Prueba con el proveedor "Mock"
4. Limpia caché del navegador
5. Contacta al soporte técnico

---

**Última actualización:** 2024
**Versión:** 2.0 (Con módulo de IA)
