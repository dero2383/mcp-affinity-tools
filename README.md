# MCP Affinity Designer Tools

**Herramientas de automatización de texto para Affinity Designer, conectadas a un agente de código (OpenCode) para maquetar documentos extensos de forma programática.**

## Origen del proyecto

Al no existir un MCP oficial para Affinity Designer, tomé como base las capacidades de scripting de la aplicación y desarrollé las funciones que faltaban para completar un flujo de maquetación asistida por IA.

El caso real de uso fue la **maquetación de una revista digital de 115 páginas**: se conectó **OpenCode + Affinity Designer** sobre una **MacBook Neo** para localizar marcos de texto, verificar contenido y reemplazar o corregir textos a lo largo de todo el documento sin intervención manual página por página.

> **Nota de plataforma:** el flujo funcionó de forma estable en macOS (MacBook Neo). En **Windows no se logró hacer funcionar** debido a limitaciones del sistema operativo en la integración con el entorno de scripting de Affinity, por lo que la automatización se ejecutó en macOS.

## Herramientas implementadas

| Función | Archivo | Propósito |
| --- | --- | --- |
| `get_selected_text()` | `scripts/get_selected_text.js` | Lee el texto del marco seleccionado en el documento activo |
| `find_text(cadena)` | `scripts/find_text.js` | Recorre los nodos del documento y localiza coincidencias |
| `replace_text(buscar, reemplazar)` | `scripts/replace_text.js` | Reemplaza texto de forma automática en el documento |
| Colección completa | `scripts/mcp_affinity_tools.js` | Conjunto unificado de las tres funciones para integración MCP |
| Flujo de demostración | `scripts/demo_workflow.js` | Ejemplo de ejecución encadenada sobre el documento |
| Revisión de página | `scripts/revisar_pagina2.js` | Validación puntual de contenido por página |

## Cómo funciona

Las funciones se apoyan en el objeto `ADApp` del entorno de scripting nativo de Affinity Designer:

```javascript
const app = ADApp;
const doc = app.activeDocument;
// Recorrido recursivo de nodos, lectura de ADTextFrame y reemplazo controlado
```

Al exponer estas funciones como herramientas del agente, el modelo puede inspeccionar el documento, detectar inconsistencias (por ejemplo, tildes en mayúsculas o textos repetidos) y aplicar correcciones de forma trazable.

## Requisitos

- Affinity Designer (versión desktop con soporte de scripting JavaScript / `ADApp`)
- Un cliente MCP o entorno que pueda cargar los scripts y llamar las funciones
- Probado en **macOS**; en Windows la integración no fue viable

## Instalación

Copiar los archivos de `scripts/` a la carpeta de scripts de Affinity Designer o cargarlos desde el puente MCP:

- macOS: `~/Documents/Affinity/Designer/Scripts/`
- Windows: `%USERPROFILE%\Documents\Affinity\Designer\Scripts\` *(integración no verificada / sin éxito en este flujo)*

## Aplicación real

- **Revista digital de 115 páginas** maquetada con OpenCode + Affinity Designer.
- Automatización de búsqueda, lectura y corrección de texto a escala de documento completo.

---

**Deriz Gutiérrez** · [github.com/dero2383](https://github.com/dero2383) · [dero2383@gmail.com](mailto:dero2383@gmail.com)
