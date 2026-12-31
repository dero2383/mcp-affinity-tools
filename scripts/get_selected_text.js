// get_selected_text.js
// Función para leer el texto de lo que está seleccionado en Affinity Designer
// Ejecutar desde el Script Editor de Affinity Designer o entorno MCP

function get_selected_text() {
    const app = ADApp; // Afinity Designer Application object
    const selection = app.selection;
    
    // Verificar si hay algo seleccionado
    if (!selection || selection.length === 0) {
        return null; // No hay selección
    }
    
    const selectedNode = selection[0];
    
    // Verificar si el objeto seleccionado es un frame de texto
    if (selectedNode instanceof ADTextFrame) {
        return selectedNode.text; // Retorna el texto completo del frame
    }
    
    // Si es otro tipo de objeto, intentar obtener texto si tiene propiedades de texto
    if (selectedNode.text) {
        return String(selectedNode.text);
    }
    
    return null; // El objeto seleccionado no tiene texto
}

// Exportar para uso en MCP/entornos externos
module.exports = { get_selected_text: get_selected_text };