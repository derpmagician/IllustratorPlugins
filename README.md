# Scripts de Copiar y Pegar Propiedades para Adobe Illustrator

Este conjunto de scripts permite copiar y pegar propiedades de posición, tamaño y formato de texto entre grupos en Adobe Illustrator, facilitando la estandarización de elementos entre diferentes mesas de trabajo.

## 📋 Características

- ✅ **Copia posición** (X, Y) de grupos
- ✅ **Copia tamaño** (anchura, altura) de grupos  
- ✅ **Copia formato de texto** (tamaño de fuente e interlineado)
- ✅ **Funciona entre mesas de trabajo** diferentes
- ✅ **Funciona entre documentos** diferentes
- ✅ **Almacenamiento persistente** (las propiedades se guardan hasta que cierres Illustrator)
- ✅ **Búsqueda recursiva** de texto en subgrupos
- ✅ **Escalado inteligente** de grupos

## 📁 Archivos incluidos

- `copiar_propiedades.jsx` - Script para copiar propiedades de un grupo
- `pegar_propiedades.jsx` - Script para aplicar propiedades a un grupo
- `README.md` - Este archivo de documentación

## 🔧 Instalación

### Opción 1: Instalación automática
1. Copia los archivos `.jsx` a la carpeta de scripts de Illustrator:
   - **Windows:** `C:\Program Files\Adobe\Adobe Illustrator [Versión]\Presets\[Idioma]\Scripts\`
   - **Mac:** `/Applications/Adobe Illustrator [Versión]/Presets/[Idioma]/Scripts/`

### Opción 2: Ejecución directa
1. Abre Adobe Illustrator
2. Ve a `Archivo > Secuencias de comandos > Otra secuencia de comandos...`
3. Navega hasta la ubicación de los archivos `.jsx` y selecciona el que desees ejecutar

## 🚀 Cómo usar

### Paso 1: Copiar propiedades
1. **Selecciona un grupo** en tu mesa de trabajo que tenga las propiedades que deseas copiar
2. Ve a `Archivo > Secuencias de comandos > copiar_propiedades`
3. El script te mostrará un mensaje confirmando qué propiedades se copiaron:
   ```
   Propiedades copiadas exitosamente:
   
   Posición: X=100, Y=200
   Tamaño: Anchura=150, Altura=75
   
   Propiedades de texto encontradas:
   Tamaño de fuente: 12pt
   Interlineado: 14.4pt
   ```

### Paso 2: Pegar propiedades
1. **Ve a otra mesa de trabajo** (o documento)
2. **Selecciona el grupo** al que quieres aplicar las propiedades
3. Ve a `Archivo > Secuencias de comandos > pegar_propiedades`
4. El script aplicará automáticamente todas las propiedades y te mostrará una confirmación

## 📝 Requisitos

- Adobe Illustrator CS6 o superior
- El elemento seleccionado debe ser un **grupo** (no objetos individuales)
- Para copiar propiedades de texto, debe haber al menos un elemento de texto dentro del grupo

## ⚠️ Importante

- **Solo funciona con grupos:** Los scripts están diseñados específicamente para trabajar con grupos, no con objetos individuales
- **Primer texto encontrado:** Si hay múltiples elementos de texto con diferentes formatos, el script copiará las propiedades del primer texto encontrado
- **Aplicación masiva:** Al pegar, se aplicará el formato a TODOS los elementos de texto dentro del grupo
- **Persistencia:** Las propiedades copiadas se mantienen hasta que cierres Illustrator

## 🔧 Solución de problemas

### Error: "No hay documentos abiertos"
- Asegúrate de tener un documento abierto en Illustrator antes de ejecutar los scripts

### Error: "Por favor selecciona un grupo"
- Verifica que has seleccionado exactamente un grupo antes de ejecutar el script
- Si tienes múltiples objetos seleccionados, agrúpalos primero (`Ctrl+G` / `Cmd+G`)

### Error: "No hay propiedades copiadas"
- Ejecuta primero el script `copiar_propiedades.jsx` en un grupo antes de usar `pegar_propiedades.jsx`

### "No se encontraron elementos de texto"
- Esto es normal si el grupo no contiene texto. Las propiedades de posición y tamaño se copiarán igualmente

## 💡 Consejos de uso

1. **Flujo de trabajo recomendado:**
   - Crea un grupo "maestro" con el formato deseado
   - Copia sus propiedades
   - Aplica a otros grupos en diferentes mesas de trabajo

2. **Para mejores resultados:**
   - Asegúrate de que tus elementos estén correctamente agrupados
   - Mantén una estructura consistente en tus grupos

3. **Organización:**
   - Puedes crear acciones de Illustrator que ejecuten estos scripts para acceso más rápido

## 📄 Licencia

Scripts desarrollados para uso educativo y profesional. Libre para usar y modificar.

## 🐛 Reportar problemas

Si encuentras algún error o tienes sugerencias de mejora, documenta:
- Versión de Adobe Illustrator
- Sistema operativo
- Descripción detallada del problema
- Pasos para reproducir el error

---

*Desarrollado para Adobe Illustrator 2024 - Compatible con versiones anteriores*