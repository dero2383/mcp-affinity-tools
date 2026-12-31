// mcp_affinity_tools.js
// Colección de herramientas MCP para Affinity Designer
// Estas funciones completan la automatización 100%

// ==========================================
// 1. get_selected_text() - Leer texto seleccionado
// ==========================================

function get_selected_text() {
    const app = ADApp;
    const selection = app.selection;
    
    if (!selection || selection.length === 0) {
        return null;
    }
    
    const selectedNode = selection[0];
    
    if (selectedNode instanceof ADTextFrame) {
        return selectedNode.text;
    }
    
    if (selectedNode.text !== undefined) {
        return String(selectedNode.text);
    }
    
    return null;
}

// ==========================================
// 2. find_text(cadena) - Buscar cadena en documento
// ==========================================

function find_text(searchString) {
    const app = ADApp;
    const doc = app.activeDocument;
    
    if (!doc) {
        return [];
    }
    
    const results = [];
    
    function searchNodes(nodes) {
        for (const node of nodes) {
            if (node.type === "text" || node instanceof ADTextFrame) {
                const text = node.text || (node.contents ? node.contents : "");
                if (typeof text === "string" && text.includes(searchString)) {
                    results.push(node);
                }
            }
            
            if (node.children && node.children.length) {
                searchNodes(node.children);
            }
            
            if (node.text && typeof node.text === "string" && node.text.includes(searchString)) {
                results.push(node);
            }
        }
    }
    
    searchNodes(doc.children);
    return results;
}

// ==========================================
// 3. replace_text(buscar, reemplazar) - Reemplazar texto
// ==========================================

function replace_text(searchString, replacementString) {
    const app = ADApp;
    const doc = app.activeDocument;
    
    if (!doc) {
        return 0;
    }
    
    const matches = find_text(searchString);
    
    if (matches.length === 0) {
        return 0;
    }
    
    let replacementsCount = 0;
    
    for (const node of matches) {
        let originalText;
        
        if (node instanceof ADTextFrame) {
            originalText = node.text;
        } else if (node.text !== undefined) {
            originalText = node.text;
        } else if (node.contents !== undefined) {
            originalText = node.contents;
        } else {
            continue;
        }
        
        if (typeof originalText === "string") {
            const regex = new RegExp(searchString, "g");
            const count = (originalText.match(regex) || []).length;
            
            if (count > 0) {
                node.text = originalText.replace(new RegExp(searchString, "g"), replacementString);
                replacementsCount += count;
            }
        }
    }
    
    return replacementsCount;
}

// ==========================================
// Ejemplos de uso
// ==========================================

// Ejemplo 1: Obtener texto seleccionado
const selected = get_selected_text();
if (selected) {
    console.log("Texto seleccionado:", selected);
} else {
    console.log("No hay texto seleccionado");
}

// Ejemplo 2: Buscar "Hello" en todo el documento
const found = find_text("Hello");
console.log("Coincidencias encontradas:", found.length);

// Ejemplo 3: Reemplazar "Hello" por "Hi" en todo el documento
const replaced = replace_text("Hello", "Hi");
console.log("Reemplazos realizados:", replaced);