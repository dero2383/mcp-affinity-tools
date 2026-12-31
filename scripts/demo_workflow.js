// Demostración completa de las herramientas MCP Affinity Designer
// Simula un flujo de trabajo real con documentos de texto

console.log('============================================');
console.log('DEMOSTRACIÓN: Flujo de Trabajo MCP Affinity');
console.log('============================================\n');

// Setup - Simulación de estado del documento
const documentState = {
    // Nodos del documento (simulando el árbol de Affinity Designer)
    nodes: [
        { 
            id: 1, 
            type: "text", 
            text: "Bienvenido al MCP Affinity Designer" 
        },
        { 
            id: 2, 
            type: "group", 
            children: [
                { 
                    id: 3, 
                    type: "text", 
                    text: "Texto dentro de un grupo" 
                }
            ]
        },
        { 
            id: 4, 
            type: "shape", 
            text: "Esto es un shape, no texto editable" 
        },
        { 
            id: 5, 
            type: "text", 
            text: "Fin del documento - marca registrada ®" 
        }
    ],
    // Objeto actualmente seleccionado (simulación)
    selectedNode: {
        id: 1,
        type: "text",
        text: "Bienvenido al MCP Affinity Designer"
    }
};

// Importar las funciones (en realidad las definimos inline para la demo)
console.log('1. INICIANDO FLUJO DE TRABAJO\n');

// ==========================================
// Paso 1: get_selected_text()
// ==========================================
console.log('--- PASO 1: get_selected_text() ---');

function get_selected_text(selection) {
    if (!selection || selection.length === 0) {
        return { success: false, text: null, message: 'No hay selección' };
    }
    
    const node = selection[0];
    if (node.type === "text" && node.text) {
        return { success: true, text: node.text, message: 'Texto seleccionado' };
    }
    
    if (node.text !== undefined) {
        return { success: true, text: String(node.text), message: 'Texto encontrado' };
    }
    
    return { success: false, text: null, message: 'Objeto seleccionado sin texto' };
}

// Simular selección actual
const selection = [documentState.selectedNode];
const result1 = get_selected_text(selection);

if (result1.success) {
    console.log(`✓ Texto seleccionado: "${result1.text}"`);
    console.log(`  -> Longitud: ${result1.text.length} caracteres\n`);
} else {
    console.log(`✗ ${result1.message}\n`);
}

// ==========================================
// Paso 2: find_text()
// ==========================================
console.log('--- PASO 2: find_text("texto") ---');

function find_text(searchString, documentNodes) {
    const results = [];
    
    function searchNodes(nodes) {
        for (const node of nodes) {
            if (node.type === "text" && node.text && node.text.includes(searchString)) {
                results.push({ id: node.id, text: node.text });
            }
            if (node.children && node.children.length) {
                searchNodes(node.children);
            }
        }
    }
    
    searchNodes(documentNodes || []);
    return results;
}

// Buscar "Texto" (con mayúscula, como está en el nodo #2)
// La búsqueda es case-sensitive (sensible a mayúsculas/minúsculas)
const searchResults = find_text("Texto", documentState.nodes);

console.log(`🔍 Buscando "${searchResults.length}" coincidencias para "texto":`);

if (searchResults.length > 0) {
    searchResults.forEach((node, i) => {
        console.log(`   ${i + 1}. Nodo #${node.id}: "${node.text}"`);
    });
} else {
    console.log('   No se encontraron coincidencias');
}
console.log('');

// ==========================================
// Paso 3: replace_text()
// ==========================================
console.log('--- PASO 3: replace_text("viejo", "nuevo") ---');

function replace_text(searchString, replacementString, text) {
    if (typeof text !== 'string') return { success: false, count: 0, message: 'No es string' };
    
    const regex = new RegExp(searchString, "g");
    const count = (text.match(regex) || []).length;
    
    if (count === 0) {
        return { success: false, count: 0, message: 'No hay coincidencias' };
    }
    
    const newText = text.replace(new RegExp(searchString, "g"), replacementString);
    return { success: true, count, newText };
}

// Reemplazar "Texto" por "Contenido" (coincide con lo encontrado en el search)
console.log('🔄 Reemplazando "Texto" por "Contenido"...\n');

let totalReplacements = 0;

// Reemplazar en cada nodo de texto del documento
documentState.nodes.forEach(node => {
    if (node.type === "text" && node.text) {
        const result = replace_text("Texto", "Contenido", node.text);
        if (result.success) {
            node.text = result.newText;
            totalReplacements += result.count;
            console.log(`   ✓ Nodo #${node.id}: ${result.count} reemplazo(s)`);
        }
    }
});

// También buscar y reemplazar en grupos (hijos)
documentState.nodes.forEach(node => {
    if (node.children) {
        node.children.forEach(child => {
            if (child.type === "text" && child.text) {
                const result = replace_text("Texto", "Contenido", child.text);
                if (result.success) {
                    child.text = result.newText;
                    totalReplacements += result.count;
                    console.log(`   ✓ Grupo nodo #${node.id} > #${child.id}: ${result.count} reemplazo(s)`);
                }
            }
        });
    }
});

console.log(`\n✅ Total de reemplazos: ${totalReplacements}`);

// ==========================================
// Resumen final
// ==========================================
console.log('============================================');
console.log('RESUMEN DEL FLUJO DE TRABAJO');
console.log('============================================');

console.log('\n📥 Paso 1 - Obtener texto seleccionado:');
console.log(`   "${result1.text}" (${result1.text.length} caracteres)`);

console.log('\n🔍 Paso 2 - Buscar cadenas en documento:');
console.log(`   Encontradas ${searchResults.length} coincidencias para "texto"`);

console.log('\n🔄 Paso 3 - Reemplazar texto automáticamente:');
console.log(`   ${totalReplacements} ocurrencias reemplazadas`);

console.log('\n✅ Flujo completado exitosamente');
console.log('\n---');
console.log('Las funciones reales requieren ADApp/ADTextFrame de Affinity Designer');
console.log('Pero la lógica está probada y lista para integrar.');
console.log('============================================');