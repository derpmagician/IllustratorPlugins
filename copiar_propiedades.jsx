/**
 * Script: Copiar Propiedades de Grupo
 * Descripción: Copia las propiedades de posición, tamaño y formato de texto de un grupo seleccionado
 * Versión: 1.0
 * Autor: Derpmagician para Adobe Illustrator 2024
 */

// Función principal para copiar propiedades
function copiarPropiedadesGrupo() {
    try {
        // Verificar que hay un documento activo
        if (!app.documents.length) {
            alert("Error: No hay documentos abiertos en Illustrator.");
            return;
        }

        var doc = app.activeDocument;
        var seleccion = doc.selection;

        // Verificar que hay algo seleccionado
        if (!seleccion.length) {
            alert("Error: Por favor selecciona un grupo antes de ejecutar este script.");
            return;
        }

        // Verificar que el primer elemento seleccionado es un grupo
        var grupoSeleccionado = seleccion[0];
        if (grupoSeleccionado.typename !== "GroupItem") {
            alert("Error: El elemento seleccionado no es un grupo. Por favor selecciona un grupo.");
            return;
        }

        // Calcular el centro del grupo (como lo muestra Illustrator en la interfaz)
        var centroX = grupoSeleccionado.left + (grupoSeleccionado.width / 2);
        var centroY = grupoSeleccionado.top - (grupoSeleccionado.height / 2);
        
        // Crear objeto con las propiedades del grupo
        var propiedades = {
            // Propiedades de posición y tamaño
            posicion: {
                x: centroX,  // Centro X del grupo
                y: centroY,  // Centro Y del grupo
                left: grupoSeleccionado.left,    // Esquina superior izquierda (para cálculos)
                top: grupoSeleccionado.top       // Esquina superior izquierda (para cálculos)
            },
            tamaño: {
                anchura: grupoSeleccionado.width,
                altura: grupoSeleccionado.height
            },
            // Propiedades de texto (buscaremos el primer texto en el grupo)
            texto: extraerPropiedadesTexto(grupoSeleccionado)
        };

        // Guardar propiedades en un archivo temporal usando las preferencias de Illustrator
        guardarPropiedades(propiedades);

        // Mostrar mensaje de confirmación
        var mensaje = "Propiedades copiadas exitosamente:\n\n" +
                     "Posición (centro): X=" + Math.round(propiedades.posicion.x) + ", Y=" + Math.round(propiedades.posicion.y) + "\n" +
                     "Tamaño: Anchura=" + Math.round(propiedades.tamaño.anchura) + ", Altura=" + Math.round(propiedades.tamaño.altura);

        if (propiedades.texto.encontrado) {
            mensaje += "\n\nPropiedades de texto encontradas:\n" +
                      "Tamaño de fuente: " + propiedades.texto.tamañoFuente + "pt\n" +
                      "Interlineado: " + propiedades.texto.interlineado + "pt";
        } else {
            mensaje += "\n\nNo se encontraron elementos de texto en el grupo.";
        }

        alert(mensaje);

    } catch (error) {
        alert("Error al copiar propiedades: " + error.toString());
    }
}

// Función para extraer propiedades de texto del grupo
function extraerPropiedadesTexto(grupo) {
    var propiedadesTexto = {
        encontrado: false,
        tamañoFuente: 12,
        interlineado: 14.4
    };

    try {
        // Buscar elementos de texto en el grupo
        if (grupo.textFrames && grupo.textFrames.length > 0) {
            var primerTexto = grupo.textFrames[0];
            var caracterTexto = primerTexto.textRange.characterAttributes;

            propiedadesTexto.encontrado = true;
            propiedadesTexto.tamañoFuente = caracterTexto.size || 12;
            propiedadesTexto.interlineado = caracterTexto.leading || caracterTexto.size * 1.2;
        } else {
            // Buscar recursivamente en subgrupos
            buscarTextoEnSubgrupos(grupo, propiedadesTexto);
        }
    } catch (error) {
        // Si hay error al acceder a propiedades de texto, usar valores por defecto
        propiedadesTexto.encontrado = false;
    }

    return propiedadesTexto;
}

// Función para buscar texto en subgrupos recursivamente
function buscarTextoEnSubgrupos(grupo, propiedadesTexto) {
    try {
        // Buscar en elementos del grupo
        for (var i = 0; i < grupo.pageItems.length && !propiedadesTexto.encontrado; i++) {
            var elemento = grupo.pageItems[i];
            
            if (elemento.typename === "TextFrame") {
                var caracterTexto = elemento.textRange.characterAttributes;
                propiedadesTexto.encontrado = true;
                propiedadesTexto.tamañoFuente = caracterTexto.size || 12;
                propiedadesTexto.interlineado = caracterTexto.leading || caracterTexto.size * 1.2;
                break;
            } else if (elemento.typename === "GroupItem") {
                // Buscar recursivamente en subgrupos
                buscarTextoEnSubgrupos(elemento, propiedadesTexto);
            }
        }
    } catch (error) {
        // Continuar si hay error
    }
}

// Función para guardar propiedades usando las preferencias de Illustrator
function guardarPropiedades(propiedades) {
    try {
        // Convertir objeto a string JSON
        var datosJSON = JSON.stringify(propiedades);
        
        // Guardar en las preferencias de Illustrator (persistente entre sesiones)
        app.preferences.setStringPreference("CopiarPegar_PropiedadesGrupo", datosJSON);
        
    } catch (error) {
        throw new Error("No se pudieron guardar las propiedades: " + error.toString());
    }
}

// Función JSON.stringify para compatibilidad con versiones antiguas de ExtendScript
if (typeof JSON === 'undefined') {
    var JSON = {
        stringify: function(obj) {
            if (obj === null) return 'null';
            if (typeof obj === 'undefined') return 'undefined';
            if (typeof obj === 'string') return '"' + obj.replace(/"/g, '\\"') + '"';
            if (typeof obj === 'number' || typeof obj === 'boolean') return obj.toString();
            if (obj instanceof Array) {
                var arr = [];
                for (var i = 0; i < obj.length; i++) {
                    arr.push(JSON.stringify(obj[i]));
                }
                return '[' + arr.join(',') + ']';
            }
            if (typeof obj === 'object') {
                var pairs = [];
                for (var key in obj) {
                    if (obj.hasOwnProperty(key)) {
                        pairs.push(JSON.stringify(key) + ':' + JSON.stringify(obj[key]));
                    }
                }
                return '{' + pairs.join(',') + '}';
            }
            return '{}';
        },
        
        parse: function(str) {
            return eval('(' + str + ')');
        }
    };
}

// Ejecutar la función principal
copiarPropiedadesGrupo();
