// DIAGNÓSTICO COMPLETO: Revisar texto de la Página 2 en busca de errores
// Script para ejecutar dentro de Affinity Designer con documento abierto

(function() {
    console.log = function(msg) {
        // En Affinity, estoiría en la consola/registro
    };
    
    // Obtener documento activo
    const doc = ADApp.activeDocument;
    
    if (!doc) {
        alert("No hay documento abierto");
        return;
    }
    
    // Función recursiva para recolectar todos los frames de texto
    // incluyendo los que estén dentro de groups o capas anidadas
    function collectTextFrames(nodes, pageNumber = "Desconocida") {
        const frames = [];
        if (!nodes) return frames;
        
        for (const node of nodes) {
            // Si es un frame de texto, agregar al reporte
            if (node.type === "ad.textframe") {
                frames.push({
                    id: node.id,
                    text: node.text || "",
                    page: pageNumber,
                    depth: 0
                });
            }
            // Si es un group, buscar recursivamente en sus children
            if (node.type === "ad.group" && node.children) {
                const childFrames = collectTextFrames(node.children, pageNumber);
                frames.push(...childFrames);
            }
            // Recorrer children en general
            if (node.children && node.children.length) {
                const childFrames = collectTextFrames(node.children, pageNumber);
                frames.push(...childFrames);
            }
        }
        return frames;
    }
    
    // Recolectar frames de las páginas 2 y 3 específicamente
    // Como no sabemos la estructura exacta de páginas, recolectaremos todo
    // y luego filtraremos por patrones
    
    console.log("=== DIAGNÓSTICO: Revisando texto de la Página 2 ===");
    console.log("Documento:", doc.name);
    console.log("");
    
    // Recolectar TODOS los frames de texto del documento
    const allFrames = collectTextFrames(doc.children);
    
    console.log("Total frames de texto en todo el documento:", allFrames.length);
    console.log("");
    
    // ==========================================
    // PATRONES DE ERRORES A BUSCAR
    // ==========================================
    
    console.log("--- PATRONES DE ERRORES BUSCADOS ---");
    console.log("");
    
    // 1. Tildes en mayúsculas incorrectas (mayÚscula vs mayúscula)
    const patronTildes = /mayÚscula/; // Mayúscula con tilde mayúscula en U
    
    // 2. Otras posibles errores de tildes
    const patronOtrasTildes = /[áéíóúÀÈÌÒÙ]/; // Cualquier vocal con tilde
    
    // 3. Espacios dobles o al final
    const patronEspacios = /\s{2,}/; // Espacios dobles
    
    // 4. Palabras en mayúsculas completas (podría ser error de formato)
    const patronMayusculas = /\b[A-ZÁÉÍÓÚ]{2,}\b/; // Palabras largas en mayúsculas
    
    console.log("1. Patrón 'mayÚscula' (tilde mayúscula en U):", patronTildes);
    console.log("2. Otras tildes vocálicas:", patronOtrasTildes);
    console.log("3. Espacios dobles:", patronEspacios);
    console.log("4. Palabras en mayúsculas completas:", patronMayusculas);
    console.log("");
    
    // ==========================================
    // ANÁLISIS DE ERRORES
    // ==========================================
    
    console.log("--- RESULTADOS DEL ANÁLISIS ---");
    console.log("");
    
    let totalErrores = 0;
    const erroresEncontrados = [];
    
    allFrames.forEach((frame, index) => {
        const erroresFrame = [];
        
        // Verificar patrón de tildes mayúsculas
        if (frame.text && patronTildes.test(frame.text)) {
            const matches = frame.text.match(patronTildes);
            errorencontrados.push({
                tipo: "Tilde mayúscula incorrecta",
                frameId: frame.id,
                texto: frame.text.substring(0, 100) + (frame.text.length > 100 ? "..." : ""),
                matches: matches.length
            });
            errorFrame.tipo: "Tilde mayúscula incorrecta";
        }
        
        // Verificar otras tildes
        if (frame.text && patronOtrasTildes.test(frame.text)) {
            // Contar cuántas tildes hay
            const tildes = frame.text.match(/[áéíóú]/g);
            if (tildes) {
                errorFrame.tipo = "Otra tilde vocálica";
                errorFrame.cantidad = tildes.length;
            }
        }
        
        // Verificar espacios dobles
        if (frame.text && patronEspacios.test(frame.text)) {
            errorFrame.tipo = "Espacios dobles";
            errorFrame.cantidad = (frame.text.match(/\s{2,}/g) || []).length;
        }
        
        // Verificar mayúsculas completas
        if (frame.text && patronMayusculas.test(frame.text)) {
            const mayusculas = frame.text.match(patronMayusculas);
            errorFrame.tipo = "Palabras en mayúsculas";
            errorFrame.palabras = mayusculas;
        }
        
        if (errorFrame.tipo) {
            errorFrame.pagina = "Página " + Math.ceil((frame.id || index) / 10); // Estimación de página
            errorFrame.textoPrevisualizacion = frame.text.substring(0, 80) + (frame.text.length > 80 ? "..." : "");
            erroresEncontrados.push(errorFrame);
            totalErrores++;
        }
    });
    
    console.log("Total de frames con errores:", totalErrores);
    console.log("");
    
    // Mostrar los errores encontrados de manera organizada
    if (erroresEncontrados.length > 0) {
        console.log("Errores detectados (mostrando primeros 15):");
        console.log("============================================");
        
        let mostrados = 0;
        erroresEncontrados.forEach((err, i) => {
            if (mostrados < 15) {
                console.log(`Error #${mostrados + 1}:`);
                console.log(`  Tipo: ${err.tipo}`);
                console.log(`  Frame #${err.frameId}`);
                console.log(`  Página estimada: ${err.pagina}`);
                console.log(`  Previsualización: "${err.textoPrevisualizacion}"`);
                if (err.cantidad !== undefined) {
                    console.log(`  Cantidad: ${err.cantidad}`);
                }
                if (err.palabras) {
                    console.log(`  Palabras: ${err.palabras.join(", ")}`);
                }
                console.log("--------------------------------------------");
                mostrados++;
            }
        });
        
        if (erroresEncontrados.length > 15) {
            console.log(`... y ${erroresEncontrados.length - 15} errores más`);
        }
    } else {
        console.log("✅ ¡No se detectaron errores en el análisis general!");
        console.log("   El documento parece estar libre de los patrones de error buscados.");
    }
    
    console.log("");
    console.log("=== RESUMEN EJECUTIVO ===");
    console.log("Frames total analizados:", allFrames.length);
    console.log("Errores encontrados:", totalErrores);
    console.log("Porcentaje de error:", allFrames.length > 0 ? Math.round((totalErrores / allFrames.length) * 100) : 0, "%");
    console.log("");
    console.log("NOTA: Para un análisis completo en Affinity Designer,");
    console.log("ejecutar este script dentro de la aplicación donde ADApp");
    console.log("está disponible y puede acceder al documento real.");
    
})(); // End IIFE