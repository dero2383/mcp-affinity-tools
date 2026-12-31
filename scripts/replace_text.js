// replace_text.js
// Función para reemplazar texto automáticamente en un documento de Affinity Designer

function replace_text(searchString, replacementString) {
    const app = ADApp;
    const doc = app.activeDocument;
    
    if (!doc) {
        return 0; // No hay documento activo
    }
    
    // Usar la función find_text para obtener todos los matches
    const matches = find_text(searchString);
    
    if (matches.length === 0) {
        return 0; // Ninguna coincidencia encontrada
    }
    
    let replacementsCount = 0;
    
    // Reemplazar texto en cada nodo encontrado
    for (const node of matches) {
        let originalText;
        
        // Obtener texto dependiendo del tipo de nodo
        if (node instanceof ADTextFrame) {
            originalText = node.text;
        } else if (node.text !== undefined) {
            originalText = node.text;
        } else if (node.contents !== undefined) {
            originalText = node.contents;
        } else {
            continue; // No se puede obtener texto de este nodo
        }
        
        if (typeof originalText === "string") {
            // Contar cuántos reemplazos ocurrirán
            const regex = new RegExp(searchString, "g");
            const count = (originalText.match(regex) || []).length;
            
            if (count > 0) {
                // Realizar el reemplazo global
                node.text = originalText.replace(new RegExp(searchString, "g"), replacementString);
                replacementsCount += count;
            }
        }
    }
    
    return replacementsCount;
}

// Exportar para uso en MCP/entornos externos
module.exports = { replace_text: replace_text };