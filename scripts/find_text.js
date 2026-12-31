// find_text.js
// Función para buscar una cadena en todo el documento de Affinity Designer

function find_text(searchString) {
    const app = ADApp;
    const doc = app.activeDocument;
    
    if (!doc) {
        return []; // No hay documento activo
    }
    
    const results = [];
    
    // Función recursiva para buscar en nodos
    function searchNodes(nodes) {
        for (const node of nodes) {
            // Verificar si el nodo es un frame de texto y contiene la cadena
            if (node.type === "text" || node instanceof ADTextFrame) {
                const text = node.text || (node.contents ? node.contents : "");
                if (typeof text === "string" && text.includes(searchString)) {
                    results.push(node);
                }
            }
            
            // Recursively search children
            if (node.children && node.children.length) {
                searchNodes(node.children);
            }
            
            // También buscar en la propiedad text si existe
            if (node.text && typeof node.text === "string" && node.text.includes(searchString)) {
                results.push(node);
            }
        }
    }
    
    searchNodes(doc.children);
    return results;
}

// Exportar para uso en MCP/entornos externos
module.exports = { find_text: find_text };