# Gradle Perfect Formatter

Extensión ligera y ultrarrápida para **Visual Studio Code** diseñada para formatear archivos `.gradle` (Groovy DSL) sin dependencias externas pesadas ni fallos de indentación.

## Características

- **Indentación exacta a 4 espacios:** Calcula automáticamente los niveles de bloques `{ }`, `[ ]` y `( )` ignorando cadenas de texto.
- **Limpieza de líneas en blanco:** Colapsa múltiples líneas vacías consecutivas a máximo una y elimina espacios sobrantes al abrir o cerrar bloques.
- **Cero dependencias externas:** No requiere servidores de lenguaje pesados, linters de Java ni plugins adicionales en tu `build.gradle`.

## Configuración en VS Code

Agrega las siguientes líneas a tu archivo `settings.json` de usuario para asociar los archivos `.gradle` y activar el formateo automático al guardar:

```json
{
    "files.associations": {
        "*.gradle": "gradle"
    },
    "[gradle]": {
        "editor.formatOnSave": true,
        "editor.defaultFormatter": "nicolasruiz.gradle-perfect-formatter"
    }
}
```

## Instalación desde código fuente

1. Clona este repositorio e instala las dependencias:
   ```bash
   git clone https://github.com/NICORUIZ93/gradle-perfect-formatter.git
   cd gradle-perfect-formatter
   npm install
   ```
2. Compila y empaqueta la extensión:
   ```bash
   npm run compile
   npx @vscode/vsce package --allow-missing-repository
   ```
3. Instala el paquete generado en VS Code:
   ```bash
   code --install-extension gradle-perfect-formatter-0.0.1.vsix
   ```
