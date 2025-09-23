/**
 * Script: Pegar Propiedades de Grupo
 * Descripción: Aplica las propiedades copiadas previamente a un grupo seleccionado
 * Versión: 1.0
 * Autor: Derpmagician para Adobe Illustrator 2024
 */

// Función principal para pegar propiedades
function pegarPropiedadesGrupo() {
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
        var grupoDestino = seleccion[0];
        if (grupoDestino.typename !== "GroupItem") {
            alert("Error: El elemento seleccionado no es un grupo. Por favor selecciona un grupo.");
            return;
        }

        // Cargar propiedades guardadas
        var propiedades = cargarPropiedades();
        if (!propiedades) {
            alert("Error: No hay propiedades copiadas. Ejecuta primero el script 'copiar_propiedades.jsx' en un grupo.");
            return;
        }

        // Aplicar propiedades de posición y tamaño
        aplicarPropiedadesPosicionTamaño(grupoDestino, propiedades);

        // Aplicar propiedades de texto si se encontraron
        if (propiedades.texto && propiedades.texto.encontrado) {
            aplicarPropiedadesTexto(grupoDestino, propiedades.texto);
        }

        // Mostrar mensaje de confirmación
        var centroX = grupoDestino.left + (grupoDestino.width / 2);
        var centroY = grupoDestino.top - (grupoDestino.height / 2);
        
        var mensaje = "Propiedades aplicadas exitosamente:\n\n" +
                     "Nueva posición (centro): X=" + Math.round(centroX) + ", Y=" + Math.round(centroY) + "\n" +
                     "Nuevo tamaño: Anchura=" + Math.round(grupoDestino.width) + ", Altura=" + Math.round(grupoDestino.height);

        if (propiedades.texto && propiedades.texto.encontrado) {
            mensaje += "\n\nPropiedades de texto aplicadas:\n" +
                      "Tamaño de fuente: " + propiedades.texto.tamañoFuente + "pt\n" +
                      "Interlineado: " + propiedades.texto.interlineado + "pt";
        }

        alert(mensaje);

        // Actualizar la vista
        app.redraw();

    } catch (error) {
        alert("Error al pegar propiedades: " + error.toString());
    }
}

// Función para cargar propiedades guardadas
function cargarPropiedades() {
    try {
        // Recuperar datos de las preferencias de Illustrator
        var datosJSON = app.preferences.getStringPreference("CopiarPegar_PropiedadesGrupo");
        
        if (!datosJSON || datosJSON === "") {
            return null;
        }

        // Convertir de JSON a objeto
        var propiedades = JSON.parse(datosJSON);
        return propiedades;
        
    } catch (error) {
        return null;
    }
}

// Función para aplicar propiedades de posición y tamaño
function aplicarPropiedadesPosicionTamaño(grupo, propiedades) {
    try {
        // Calcular la diferencia de tamaño para escalar si es necesario
        var escalaX = propiedades.tamaño.anchura / grupo.width;
        var escalaY = propiedades.tamaño.altura / grupo.height;

        // Aplicar escala si hay diferencia significativa (mayor al 1%)
        if (Math.abs(escalaX - 1) > 0.01 || Math.abs(escalaY - 1) > 0.01) {
            grupo.resize(escalaX * 100, escalaY * 100, true, true, true, true, 100, Transformation.TOPLEFT);
        }

        // Calcular la nueva posición basada en el centro del grupo
        // Si las propiedades tienen coordenadas del centro (nueva versión)
        if (propiedades.posicion.left !== undefined && propiedades.posicion.top !== undefined) {
            // Calcular la posición left/top basada en las coordenadas del centro
            var nuevoLeft = propiedades.posicion.x - (grupo.width / 2);
            var nuevoTop = propiedades.posicion.y + (grupo.height / 2);
            
            grupo.left = nuevoLeft;
            grupo.top = nuevoTop;
        } else {
            // Compatibilidad con versión anterior (coordenadas eran left/top)
            grupo.left = propiedades.posicion.x;
            grupo.top = propiedades.posicion.y;
        }

    } catch (error) {
        throw new Error("Error aplicando posición y tamaño: " + error.toString());
    }
}

// Función para aplicar propiedades de texto
function aplicarPropiedadesTexto(grupo, propiedadesTexto) {
    try {
        // Buscar y aplicar propiedades a todos los elementos de texto en el grupo
        aplicarTextoRecursivo(grupo, propiedadesTexto);
    } catch (error) {
        // Continuar si hay error con el texto
    }
}

// Función para aplicar propiedades de texto recursivamente
function aplicarTextoRecursivo(grupo, propiedadesTexto) {
    try {
        // Aplicar a elementos de texto directos del grupo
        if (grupo.textFrames && grupo.textFrames.length > 0) {
            for (var i = 0; i < grupo.textFrames.length; i++) {
                var texto = grupo.textFrames[i];
                aplicarFormatoTexto(texto, propiedadesTexto);
            }
        }

        // Buscar recursivamente en elementos del grupo
        for (var j = 0; j < grupo.pageItems.length; j++) {
            var elemento = grupo.pageItems[j];
            
            if (elemento.typename === "TextFrame") {
                aplicarFormatoTexto(elemento, propiedadesTexto);
            } else if (elemento.typename === "GroupItem") {
                // Aplicar recursivamente en subgrupos
                aplicarTextoRecursivo(elemento, propiedadesTexto);
            }
        }
    } catch (error) {
        // Continuar si hay error
    }
}

// Función para aplicar formato específico a un elemento de texto
function aplicarFormatoTexto(textoFrame, propiedadesTexto) {
    try {
        // Aplicar propiedades a todo el rango de texto
        var caracterAtributos = textoFrame.textRange.characterAttributes;
        
        // Aplicar tamaño de fuente
        if (propiedadesTexto.tamañoFuente) {
            caracterAtributos.size = propiedadesTexto.tamañoFuente;
        }
        
        // Aplicar interlineado
        if (propiedadesTexto.interlineado) {
            caracterAtributos.leading = propiedadesTexto.interlineado;
        }

    } catch (error) {
        // Continuar si hay error aplicando formato
    }
}

// Función JSON.parse para compatibilidad con versiones antiguas de ExtendScript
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
pegarPropiedadesGrupo();
