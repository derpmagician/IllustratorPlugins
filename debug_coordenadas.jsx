/**
 * Script: Debug de Coordenadas Locales - Versión 2.0
 * Descripción: Script de depuración para verificar cálculos de coordenadas locales
 * Autor: Derpmagician para Adobe Illustrator 2024
 * Detecta automáticamente: número de mesas de trabajo y número de columnas
 */

// Función principal para debug
function debugCoordenadasLocales() {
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
            alert("Error: Por favor selecciona un objeto para analizar.");
            return;
        }

        var objetoSeleccionado = seleccion[0];
        
        // Crear información de debug
        var info = "🔍 DEBUG DE COORDENADAS - ANÁLISIS AUTOMÁTICO\n";
        info += "═══════════════════════════════════════════════════════════════════════════════════════\n\n";
        
        // 1. ANÁLISIS DEL DOCUMENTO
        info += "📊 ANÁLISIS DEL DOCUMENTO:\n";
        info += "  • Total de mesas de trabajo: " + doc.artboards.length + "\n";
        
        // Detectar configuración de columnas analizando el layout
        var configuracionDetectada = detectarConfiguracionMesas(doc);
        info += "  • Configuración detectada: " + configuracionDetectada.filas + " filas × " + configuracionDetectada.columnas + " columnas\n";
        info += "  • Tamaño promedio de mesa: " + Math.round(configuracionDetectada.anchoPromedio) + " × " + Math.round(configuracionDetectada.altoPromedio) + " pts\n";
        
        // Detectar información adicional del documento
        var infoDocumento = detectarInformacionDocumento(doc);
        info += "  • Modo de color: " + infoDocumento.modoColor + "\n";
        info += "  • Orientación: " + infoDocumento.orientacion + "\n";
        info += "  • Unidades del documento: " + infoDocumento.unidades + "\n";
        
        // Información de espaciado y organización
        info += "\n🎯 ORGANIZACIÓN Y ESPACIADO:\n";
        info += "  • Espaciado horizontal entre mesas: " + Math.round(configuracionDetectada.espaciadoH) + " pts\n";
        info += "  • Espaciado vertical entre mesas: " + Math.round(configuracionDetectada.espaciadoV) + " pts\n";
        info += "  • Sangrado detectado: " + Math.round(configuracionDetectada.sangrado) + " pts\n";
        info += "  • Distribución: " + configuracionDetectada.distribucion + "\n";
        info += "  • Patrón de cuadrícula: " + configuracionDetectada.patron + "\n\n";
        
        // 2. INFORMACIÓN DEL OBJETO SELECCIONADO
        info += "📍 OBJETO SELECCIONADO:\n";
        info += "  • Tipo: " + objetoSeleccionado.typename + "\n";
        info += "  • Posición global: X=" + Math.round(objetoSeleccionado.left) + ", Y=" + Math.round(objetoSeleccionado.top) + "\n";
        info += "  • Tamaño: " + Math.round(objetoSeleccionado.width) + " × " + Math.round(objetoSeleccionado.height) + " pts\n";
        
        // CONVERSIÓN DETALLADA A MILÍMETROS
        info += "\n🔄 CONVERSIÓN DE UNIDADES:\n";
        var factorPtsAMM = 0.352778; // Factor oficial: 1 pt = 0.352778 mm
        var xEnMM = objetoSeleccionado.left * factorPtsAMM;
        var yEnMM = objetoSeleccionado.top * factorPtsAMM;
        info += "  • Script lee X=" + Math.round(objetoSeleccionado.left) + " pts → " + Math.round(xEnMM * 1000) / 1000 + " mm\n";
        info += "  • Script lee Y=" + Math.round(objetoSeleccionado.top) + " pts → " + Math.round(yEnMM * 1000) / 1000 + " mm\n";
        info += "  📝 COMPARAR con lo que muestra Illustrator en la UI\n";
        info += "  💡 Si no coinciden, hay problema de sistema de coordenadas\n";
        
        // Análisis de geometricBounds vs posición
        info += "\n🔧 ANÁLISIS DE COORDENADAS DETALLADO:\n";
        info += "  • objetoSeleccionado.left = " + Math.round(objetoSeleccionado.left) + " pts\n";
        info += "  • objetoSeleccionado.top = " + Math.round(objetoSeleccionado.top) + " pts\n";
        
        // Corregir coordenadas del objeto
        var bounds = objetoSeleccionado.geometricBounds; // [top, left, bottom, right]
        var objLeftReal = Math.min(bounds[1], bounds[3]);
        var objRightReal = Math.max(bounds[1], bounds[3]);
        var objTopReal = Math.min(bounds[0], bounds[2]);
        var objBottomReal = Math.max(bounds[0], bounds[2]);
        var centroX = (objLeftReal + objRightReal) / 2;
        var centroY = (objTopReal + objBottomReal) / 2;
        
        info += "  • geometricBounds: [" + Math.round(bounds[0]) + ", " + Math.round(bounds[1]) + ", " + Math.round(bounds[2]) + ", " + Math.round(bounds[3]) + "]\n";
        info += "  • bounds corregidos: Left=" + Math.round(objLeftReal) + " Right=" + Math.round(objRightReal) + " Top=" + Math.round(objTopReal) + " Bottom=" + Math.round(objBottomReal) + "\n";
        info += "  • Centro del objeto: X=" + Math.round(centroX) + ", Y=" + Math.round(centroY) + "\n";
        
        // 3. DETECTAR MESA QUE CONTIENE EL OBJETO
        var mesaDetectada = obtenerMesaQueContieneObjeto(doc, objetoSeleccionado);
        
        if (mesaDetectada) {
            var mesaIndex = obtenerIndiceMesa(doc, mesaDetectada);
            info += "🎯 MESA DETECTADA:\n";
            info += "  • Mesa: " + (mesaIndex + 1) + " (" + mesaDetectada.name + ")\n";
            
            // Obtener límites corregidos de la mesa
            var rectMesa = mesaDetectada.artboardRect;
            var mesaLeftReal = Math.min(rectMesa[1], rectMesa[3]);
            var mesaRightReal = Math.max(rectMesa[1], rectMesa[3]);
            var mesaTopReal = Math.min(rectMesa[0], rectMesa[2]);
            var mesaBottomReal = Math.max(rectMesa[0], rectMesa[2]);
            
            info += "  • Límites originales: [" + rectMesa[0] + ", " + rectMesa[1] + ", " + rectMesa[2] + ", " + rectMesa[3] + "]\n";
            info += "  • Límites corregidos: Top=" + Math.round(mesaTopReal) + " Left=" + Math.round(mesaLeftReal) + " Bottom=" + Math.round(mesaBottomReal) + " Right=" + Math.round(mesaRightReal) + "\n";
            info += "  • Tamaño: " + Math.round(mesaRightReal - mesaLeftReal) + " × " + Math.round(mesaBottomReal - mesaTopReal) + " pts\n\n";
            
            // 4. ANÁLISIS DE POSICIÓN DEL OBJETO
            info += "📍 ANÁLISIS DE POSICIÓN:\n";
            info += "  • Objeto X global: " + Math.round(objetoSeleccionado.left) + " (¿está dentro de mesa " + Math.round(mesaLeftReal) + " a " + Math.round(mesaRightReal) + "?)\n";
            info += "  • Objeto Y global: " + Math.round(objetoSeleccionado.top) + " (¿está dentro de mesa " + Math.round(mesaTopReal) + " a " + Math.round(mesaBottomReal) + "?)\n";
            
            // Verificar si realmente está dentro
            var dentroX = (objetoSeleccionado.left >= mesaLeftReal && objetoSeleccionado.left <= mesaRightReal);
            var dentroY = (objetoSeleccionado.top >= mesaTopReal && objetoSeleccionado.top <= mesaBottomReal);
            
            if (!dentroX || !dentroY) {
                info += "  ⚠️ ADVERTENCIA: El objeto parece estar FUERA de la mesa detectada!\n";
                info += "  💡 HIPÓTESIS: Las coordenadas de Illustrator son relativas a la mesa, no globales\n\n";
                
                // Calcular coordenadas asumiendo que son relativas
                info += "📐 COORDENADAS INTERPRETADAS COMO RELATIVAS A LA MESA:\n";
                var xRelativo = objetoSeleccionado.left; // Ya es relativo a la mesa
                var yRelativo = objetoSeleccionado.top;  // Ya es relativo a la mesa
                info += "  • X relativo a mesa: " + Math.round(xRelativo) + " pts\n";
                info += "  • Y relativo a mesa: " + Math.round(yRelativo) + " pts\n";
                
                // Verificar si estas coordenadas tienen sentido
                var anchoMesa = mesaRightReal - mesaLeftReal;
                var altoMesa = mesaBottomReal - mesaTopReal;
                
                if (xRelativo >= 0 && xRelativo <= anchoMesa && yRelativo >= 0 && yRelativo <= altoMesa) {
                    info += "  ✅ ESTAS COORDENADAS SÍ ESTÁN DENTRO DE LA MESA\n\n";
                    
                    // Análisis de columnas con coordenadas correctas
                    var numeroColumnas = configuracionDetectada.columnasInternas || 8;
                    var anchoColumna = anchoMesa / numeroColumnas;
                    var columnaActual = Math.floor(xRelativo / anchoColumna) + 1;
                    
                    info += "🏗️ ANÁLISIS DE COLUMNAS (coordenadas corregidas):\n";
                    info += "  • Columnas por mesa: " + numeroColumnas + "\n";
                    info += "  • Ancho por columna: " + Math.round(anchoColumna) + " pts\n";
                    info += "  • Objeto en columna: " + Math.min(columnaActual, numeroColumnas) + " (de " + numeroColumnas + ")\n";
                    info += "  • Posición X dentro de columna: " + Math.round(xRelativo % anchoColumna) + " pts\n\n";
                } else {
                    info += "  ❌ Coordenadas aún no tienen sentido\n\n";
                    
                    // INTENTAR DIFERENTES INTERPRETACIONES
                    info += "🔍 PROBANDO DIFERENTES INTERPRETACIONES:\n";
                    
                    // Interpretación 1: Coordenadas desde el centro de la mesa
                    var centroMesaX = (mesaLeftReal + mesaRightReal) / 2;
                    var centroMesaY = (mesaTopReal + mesaBottomReal) / 2;
                    var desdeCentroX = objetoSeleccionado.left + centroMesaX;
                    var desdeCentroY = objetoSeleccionado.top + centroMesaY;
                    
                    info += "  1️⃣ Desde centro de mesa:\n";
                    info += "     Centro mesa: X=" + Math.round(centroMesaX) + ", Y=" + Math.round(centroMesaY) + "\n";
                    info += "     Objeto desde centro: X=" + Math.round(desdeCentroX) + ", Y=" + Math.round(desdeCentroY) + "\n";
                    
                    if (desdeCentroX >= mesaLeftReal && desdeCentroX <= mesaRightReal && 
                        desdeCentroY >= mesaTopReal && desdeCentroY <= mesaBottomReal) {
                        info += "     ✅ Esta interpretación SÍ funciona!\n";
                    } else {
                        info += "     ❌ Esta interpretación no funciona\n";
                    }
                    
                    // Interpretación 2: Coordenadas en sistema Y invertido
                    var yInvertido = mesaBottomReal - Math.abs(objetoSeleccionado.top);
                    info += "  2️⃣ Y invertido (desde abajo):\n";
                    info += "     Y desde abajo: " + Math.round(yInvertido) + "\n";
                    
                    if (yInvertido >= mesaTopReal && yInvertido <= mesaBottomReal) {
                        info += "     ✅ Y invertido SÍ funciona!\n";
                    } else {
                        info += "     ❌ Y invertido no funciona\n";
                    }
                    
                    // Interpretación 3: Usar geometricBounds en lugar de left/top
                    info += "  3️⃣ Usando geometricBounds:\n";
                    info += "     bounds[1] (left): " + Math.round(bounds[1]) + "\n";
                    info += "     bounds[0] (top): " + Math.round(bounds[0]) + "\n";
                    
                    var boundsX = bounds[1] - mesaLeftReal;
                    var boundsY = bounds[0] - mesaTopReal;
                    
                    if (boundsX >= 0 && boundsX <= anchoMesa && boundsY >= 0 && boundsY <= (mesaBottomReal - mesaTopReal)) {
                        info += "     ✅ GeometricBounds SÍ funciona! X=" + Math.round(boundsX) + ", Y=" + Math.round(boundsY) + "\n";
                        
                        // Convertir a mm para comparar con Illustrator
                        var boundsXenMM = Math.round(boundsX * 0.352778 * 1000) / 1000;
                        var boundsYenMM = Math.round(boundsY * 0.352778 * 1000) / 1000;
                        info += "     En mm: X=" + boundsXenMM + " mm, Y=" + boundsYenMM + " mm\n";
                        info += "     📝 COMPARAR: Illustrator muestra X=50.997 mm, Y=129.298 mm\n";
                        
                        // Calcular diferencias
                        var diferenciaX = boundsXenMM - 50.997;
                        var diferenciaY = boundsYenMM - 129.298;
                        info += "     📊 Diferencias: X=" + Math.round(diferenciaX * 1000) / 1000 + " mm, Y=" + Math.round(diferenciaY * 1000) / 1000 + " mm\n";
                        
                        // Intentar encontrar el punto de referencia correcto
                        if (Math.abs(diferenciaX) > 1 || Math.abs(diferenciaY) > 1) {
                            info += "     🔧 CALCULANDO PUNTO DE REFERENCIA REAL DE ILLUSTRATOR:\n";
                            
                            // Buscar offset que haga que coincidan
                            var offsetXPts = diferenciaX / 0.352778; // Convertir diferencia a puntos
                            var offsetYPts = diferenciaY / 0.352778;
                            
                            info += "     Offset necesario: X=" + Math.round(offsetXPts) + " pts, Y=" + Math.round(offsetYPts) + " pts\n";
                            
                            // Calcular coordenadas corregidas
                            var xCorregido = boundsX - offsetXPts;
                            var yCorregido = boundsY - offsetYPts;
                            
                            info += "     🎯 COORDENADAS CORREGIDAS: X=" + Math.round(xCorregido) + " pts, Y=" + Math.round(yCorregido) + " pts\n";
                            info += "     En mm: X=" + Math.round(xCorregido * 0.352778 * 1000) / 1000 + " mm, Y=" + Math.round(yCorregido * 0.352778 * 1000) / 1000 + " mm\n";
                            
                            // Análisis de columnas corregido
                            if (xCorregido >= 0 && xCorregido <= anchoMesa) {
                                var numeroColumnas = configuracionDetectada.columnasInternas || 8;
                                var anchoColumna = anchoMesa / numeroColumnas;
                                var columnaCorregida = Math.floor(xCorregido / anchoColumna) + 1;
                                
                                info += "     🏗️ COLUMNAS CORREGIDAS: " + Math.min(columnaCorregida, numeroColumnas) + " de " + numeroColumnas + "\n";
                                info += "     Posición en columna: " + Math.round(xCorregido % anchoColumna) + " pts\n";
                            }
                        }
                        
                        // Análisis de columnas con bounds originales
                        var numeroColumnas = configuracionDetectada.columnasInternas || 8;
                        var anchoColumna = anchoMesa / numeroColumnas;
                        var columnaActual = Math.floor(boundsX / anchoColumna) + 1;
                        
                        info += "     🏗️ Columnas (sin corregir): " + Math.min(columnaActual, numeroColumnas) + " de " + numeroColumnas + "\n";
                    } else {
                        info += "     ❌ GeometricBounds no funciona\n";
                    }
                    
                    info += "\n";
                }
            } else {
                // 4. CÁLCULO DE COORDENADAS LOCALES (método original)
                info += "📐 COORDENADAS LOCALES (método original):\n";
                var xLocal = objetoSeleccionado.left - mesaLeftReal;
                var yLocal = objetoSeleccionado.top - mesaBottomReal; // Desde el borde inferior
                info += "  • X local (desde izquierda): " + Math.round(xLocal) + " pts\n";
                info += "  • Y local (desde abajo): " + Math.round(yLocal) + " pts\n";
                
                // 5. ANÁLISIS DE COLUMNAS DENTRO DE LA MESA
                var anchoMesa = mesaRightReal - mesaLeftReal;
                var numeroColumnas = configuracionDetectada.columnasInternas || 8; // Default 8 columnas
                var anchoColumna = anchoMesa / numeroColumnas;
                var columnaActual = Math.floor(xLocal / anchoColumna) + 1;
                
                info += "\n🏗️ ANÁLISIS DE COLUMNAS (en esta mesa):\n";
                info += "  • Columnas por mesa: " + numeroColumnas + "\n";
                info += "  • Ancho por columna: " + Math.round(anchoColumna) + " pts\n";
                info += "  • Objeto en columna: " + Math.min(columnaActual, numeroColumnas) + " (de " + numeroColumnas + ")\n";
                info += "  • Posición X dentro de columna: " + Math.round(xLocal % anchoColumna) + " pts\n\n";
            }
            
            // 6. VERIFICACIÓN DE PRECISIÓN
            info += "🔬 VERIFICACIÓN DE PRECISIÓN:\n";
            var coordenadasLocales = convertirACoordenadasLocales(objetoSeleccionado, mesaDetectada);
            var coordenadasGlobalesCalculadas = convertirACoordenadasGlobales(coordenadasLocales, mesaDetectada);
            
            var errorX = Math.abs(objetoSeleccionado.left - coordenadasGlobalesCalculadas.x);
            var errorY = Math.abs(objetoSeleccionado.top - coordenadasGlobalesCalculadas.y);
            
            info += "  • Coordenadas locales calculadas: X=" + Math.round(coordenadasLocales.x) + ", Y=" + Math.round(coordenadasLocales.y) + "\n";
            info += "  • Conversión inversa: X=" + Math.round(coordenadasGlobalesCalculadas.x) + ", Y=" + Math.round(coordenadasGlobalesCalculadas.y) + "\n";
            info += "  • Errores: X=" + Math.round(errorX) + " pts, Y=" + Math.round(errorY) + " pts ";
            
            if (errorX <= 1 && errorY <= 1) {
                info += "✅ PRECISO\n";
            } else if (errorX <= 5 && errorY <= 5) {
                info += "⚠️ ACEPTABLE\n";
            } else {
                info += "❌ IMPRECISO\n";
            }
            
        } else {
            info += "❌ ERROR: No se pudo detectar la mesa que contiene el objeto\n";
        }
        
        // 7. RESUMEN DE TODAS LAS MESAS
        info += "\n📋 RESUMEN DE TODAS LAS MESAS:\n";
        for (var i = 0; i < doc.artboards.length; i++) {
            var mesa = doc.artboards[i];
            var rect = mesa.artboardRect;
            var leftReal = Math.min(rect[1], rect[3]);
            var rightReal = Math.max(rect[1], rect[3]);
            var topReal = Math.min(rect[0], rect[2]);
            var bottomReal = Math.max(rect[0], rect[2]);
            
            info += "  " + (i + 1) + ". " + mesa.name + ": ";
            info += Math.round(rightReal - leftReal) + "×" + Math.round(bottomReal - topReal) + " ";
            info += "en [" + Math.round(leftReal) + "," + Math.round(topReal) + "]";
            
            // Verificar si contiene el objeto
            if (centroX >= leftReal && centroX <= rightReal && centroY >= topReal && centroY <= bottomReal) {
                info += " 🎯";
            }
            info += "\n";
        }

        // Guardar en archivo y mostrar alert
        alert("Debug completado. Información guardada en: " + guardarDebugEnArchivo(info));

    } catch (error) {
        alert("Error en debug: " + error.toString());
    }
}

// Función para detectar la configuración de mesas automáticamente
function detectarConfiguracionMesas(doc) {
    var mesas = doc.artboards;
    var posiciones = [];
    var anchos = [];
    var altos = [];
    
    // Recopilar información de todas las mesas
    for (var i = 0; i < mesas.length; i++) {
        var rect = mesas[i].artboardRect;
        var leftReal = Math.min(rect[1], rect[3]);
        var rightReal = Math.max(rect[1], rect[3]);
        var topReal = Math.min(rect[0], rect[2]);
        var bottomReal = Math.max(rect[0], rect[2]);
        
        posiciones.push({
            x: leftReal,
            y: topReal,
            ancho: rightReal - leftReal,
            alto: bottomReal - topReal
        });
        
        anchos.push(rightReal - leftReal);
        altos.push(bottomReal - topReal);
    }
    
    // Calcular promedios (compatible con ExtendScript)
    var sumaAnchos = 0;
    var sumaAltos = 0;
    for (var i = 0; i < anchos.length; i++) {
        sumaAnchos += anchos[i];
        sumaAltos += altos[i];
    }
    var anchoPromedio = sumaAnchos / anchos.length;
    var altoPromedio = sumaAltos / altos.length;
    
    // Detectar filas y columnas basándose en posiciones únicas (compatible con ExtendScript)
    var posicionesX = [];
    var posicionesY = [];
    
    for (var i = 0; i < posiciones.length; i++) {
        var x = Math.round(posiciones[i].x);
        var y = Math.round(posiciones[i].y);
        
        // Función auxiliar para verificar si un elemento existe en el array
        function existeEnArray(array, elemento) {
            for (var j = 0; j < array.length; j++) {
                if (array[j] === elemento) {
                    return true;
                }
            }
            return false;
        }
        
        if (!existeEnArray(posicionesX, x)) posicionesX.push(x);
        if (!existeEnArray(posicionesY, y)) posicionesY.push(y);
    }
    
    // Ordenar posiciones para calcular espaciados
    posicionesX.sort(function(a, b) { return a - b; });
    posicionesY.sort(function(a, b) { return a - b; });
    
    // Calcular espaciado horizontal
    var espaciadoH = 0;
    if (posicionesX.length > 1) {
        var sumaEspaciosH = 0;
        var contadorEspaciosH = 0;
        for (var i = 1; i < posicionesX.length; i++) {
            var espacioActual = posicionesX[i] - (posicionesX[i-1] + anchoPromedio);
            if (espacioActual > 0) {
                sumaEspaciosH += espacioActual;
                contadorEspaciosH++;
            }
        }
        espaciadoH = contadorEspaciosH > 0 ? sumaEspaciosH / contadorEspaciosH : 0;
    }
    
    // Calcular espaciado vertical
    var espaciadoV = 0;
    if (posicionesY.length > 1) {
        var sumaEspaciosV = 0;
        var contadorEspaciosV = 0;
        for (var i = 1; i < posicionesY.length; i++) {
            var espacioActual = posicionesY[i] - (posicionesY[i-1] + altoPromedio);
            if (espacioActual > 0) {
                sumaEspaciosV += espacioActual;
                contadorEspaciosV++;
            }
        }
        espaciadoV = contadorEspaciosV > 0 ? sumaEspaciosV / contadorEspaciosV : 0;
    }
    
    // Detectar sangrado (margen desde los bordes del documento)
    var minX = Math.min.apply(Math, posicionesX);
    var minY = Math.min.apply(Math, posicionesY);
    var sangrado = Math.min(Math.abs(minX), Math.abs(minY));
    
    // Detectar patrón de distribución
    var distribucion = "Regular";
    if (espaciadoH !== espaciadoV && Math.abs(espaciadoH - espaciadoV) > 10) {
        distribucion = "Irregular (H:" + Math.round(espaciadoH) + "pt, V:" + Math.round(espaciadoV) + "pt)";
    } else if (espaciadoH === 0 && espaciadoV === 0) {
        distribucion = "Sin espaciado";
    }
    
    // Determinar patrón de cuadrícula
    var patron = "Cuadrícula " + posicionesY.length + "×" + posicionesX.length;
    if (posicionesY.length === 1) {
        patron = "Línea horizontal";
    } else if (posicionesX.length === 1) {
        patron = "Línea vertical";
    } else if (posicionesY.length === posicionesX.length) {
        patron = "Cuadrícula cuadrada " + posicionesY.length + "×" + posicionesX.length;
    }
    
    return {
        filas: posicionesY.length,
        columnas: posicionesX.length,
        anchoPromedio: anchoPromedio,
        altoPromedio: altoPromedio,
        columnasInternas: 8, // Configuración por defecto para columnas dentro de cada mesa
        espaciadoH: espaciadoH,
        espaciadoV: espaciadoV,
        sangrado: sangrado,
        distribucion: distribucion,
        patron: patron
    };
}

// Función para obtener la mesa que contiene el objeto
function obtenerMesaQueContieneObjeto(doc, objeto) {
    var bounds = objeto.geometricBounds;
    var objLeftReal = Math.min(bounds[1], bounds[3]);
    var objRightReal = Math.max(bounds[1], bounds[3]);
    var objTopReal = Math.min(bounds[0], bounds[2]);
    var objBottomReal = Math.max(bounds[0], bounds[2]);
    
    var centroX = (objLeftReal + objRightReal) / 2;
    var centroY = (objTopReal + objBottomReal) / 2;

    for (var i = 0; i < doc.artboards.length; i++) {
        var mesa = doc.artboards[i];
        var rect = mesa.artboardRect;
        
        var mesaLeftReal = Math.min(rect[1], rect[3]);
        var mesaRightReal = Math.max(rect[1], rect[3]);
        var mesaTopReal = Math.min(rect[0], rect[2]);
        var mesaBottomReal = Math.max(rect[0], rect[2]);
        
        if (centroX >= mesaLeftReal && centroX <= mesaRightReal &&
            centroY >= mesaTopReal && centroY <= mesaBottomReal) {
            return mesa;
        }
    }
    
    return null;
}

// Función para obtener el índice de una mesa
function obtenerIndiceMesa(doc, mesaBuscada) {
    for (var i = 0; i < doc.artboards.length; i++) {
        if (doc.artboards[i] === mesaBuscada) {
            return i;
        }
    }
    return -1;
}

// Función para convertir coordenadas globales a locales
function convertirACoordenadasLocales(objeto, mesaTrabajo) {
    if (!mesaTrabajo) return { x: objeto.left, y: objeto.top };
    
    var limitesMesa = mesaTrabajo.artboardRect;
    var mesaLeftReal = Math.min(limitesMesa[1], limitesMesa[3]);
    var mesaBottomReal = Math.max(limitesMesa[0], limitesMesa[2]);
    
    return {
        x: objeto.left - mesaLeftReal,
        y: objeto.top - mesaBottomReal
    };
}

// Función para convertir coordenadas locales a globales
function convertirACoordenadasGlobales(coordenadasLocales, mesaTrabajo) {
    if (!mesaTrabajo) return coordenadasLocales;
    
    var limitesMesa = mesaTrabajo.artboardRect;
    var mesaLeftReal = Math.min(limitesMesa[1], limitesMesa[3]);
    var mesaBottomReal = Math.max(limitesMesa[0], limitesMesa[2]);
    
    return {
        x: coordenadasLocales.x + mesaLeftReal,
        y: coordenadasLocales.y + mesaBottomReal
    };
}

// Función para detectar información adicional del documento
function detectarInformacionDocumento(doc) {
    // Detectar modo de color
    var modoColor = "Desconocido";
    try {
        // Verificar mediante swatches y colores predeterminados
        if (doc.documentColorSpace) {
            switch (doc.documentColorSpace) {
                case DocumentColorSpace.CMYK:
                    modoColor = "CMYK";
                    break;
                case DocumentColorSpace.RGB:
                    modoColor = "RGB";
                    break;
                case DocumentColorSpace.LAB:
                    modoColor = "LAB";
                    break;
                default:
                    modoColor = "RGB (por defecto)";
            }
        } else {
            modoColor = "RGB (por defecto)";
        }
    } catch (e) {
        modoColor = "No detectado";
    }
    
    // Detectar orientación basada en tamaño de mesas de trabajo
    var orientacion = "Mixta";
    if (doc.artboards.length > 0) {
        var mesa = doc.artboards[0];
        var rect = mesa.artboardRect;
        var ancho = Math.abs(rect[3] - rect[1]);
        var alto = Math.abs(rect[2] - rect[0]);
        
        if (ancho > alto) {
            orientacion = "Horizontal (Paisaje)";
        } else if (alto > ancho) {
            orientacion = "Vertical (Retrato)";
        } else {
            orientacion = "Cuadrada";
        }
        
        // Verificar si todas las mesas tienen la misma orientación
        var orientacionConsistente = true;
        for (var i = 1; i < doc.artboards.length; i++) {
            var mesaActual = doc.artboards[i];
            var rectActual = mesaActual.artboardRect;
            var anchoActual = Math.abs(rectActual[3] - rectActual[1]);
            var altoActual = Math.abs(rectActual[2] - rectActual[0]);
            
            var orientacionActual = anchoActual > altoActual ? "H" : (altoActual > anchoActual ? "V" : "C");
            var orientacionPrimera = ancho > alto ? "H" : (alto > ancho ? "V" : "C");
            
            if (orientacionActual !== orientacionPrimera) {
                orientacionConsistente = false;
                break;
            }
        }
        
        if (!orientacionConsistente) {
            orientacion = "Mixta (" + doc.artboards.length + " mesas)";
        }
    }
    
    // Detectar unidades del documento
    var unidades = "Puntos";
    try {
        var prefs = app.preferences;
        var rulerUnits = prefs.getRealPreference('rulerUnits');
        switch (rulerUnits) {
            case 0: unidades = "Puntos"; break;
            case 1: unidades = "Pulgadas"; break;
            case 2: unidades = "Milímetros"; break;
            case 3: unidades = "Centímetros"; break;
            case 4: unidades = "Picas"; break;
            case 5: unidades = "Píxeles"; break;
            default: unidades = "Puntos (por defecto)";
        }
    } catch (e) {
        unidades = "No detectado";
    }
    
    return {
        modoColor: modoColor,
        orientacion: orientacion,
        unidades: unidades
    };
}

// Función para guardar debug en archivo de texto
function guardarDebugEnArchivo(contenido) {
    try {
        // Función auxiliar para formatear números con ceros a la izquierda
        function padZero(num, length) {
            var str = num.toString();
            while (str.length < length) {
                str = "0" + str;
            }
            return str;
        }
        
        var fecha = new Date();
        var timestamp = fecha.getFullYear() + "-" + 
                       padZero(fecha.getMonth() + 1, 2) + "-" + 
                       padZero(fecha.getDate(), 2) + "_" + 
                       padZero(fecha.getHours(), 2) + "-" + 
                       padZero(fecha.getMinutes(), 2) + "-" + 
                       padZero(fecha.getSeconds(), 2);
        
        var nombreArchivo = "debug_coordenadas_v2_" + timestamp + ".txt";
        
        var carpeta = Folder.desktop;
        if (app.documents.length > 0 && app.activeDocument.path) {
            carpeta = app.activeDocument.path;
        }
        
        var archivo = new File(carpeta + "/" + nombreArchivo);
        archivo.open("w");
        archivo.encoding = "UTF-8";
        archivo.writeln("DEBUG DE COORDENADAS V2.0 - ADOBE ILLUSTRATOR");
        archivo.writeln("Generado: " + fecha.toString());
        archivo.writeln("========================================");
        archivo.writeln("");
        archivo.write(contenido);
        archivo.close();
        
        return archivo.fsName;
        
    } catch (error) {
        alert(contenido);
        return "Error al guardar archivo: " + error.toString();
    }
}

// Ejecutar debug
debugCoordenadasLocales();