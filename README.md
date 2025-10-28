# Blogs

Proyecto simple de ejemplo para servir contenido de blogs con Node.js y Express.

## Qué hace

Este proyecto contiene un servidor Node que entrega una página web (HTML/CSS/JS) simple para un blog. El servidor principal es `server.js` y la entrada principal del paquete es `app.js`.

## Requisitos

Para ejecutar el proyecto en tu máquina necesitas:

- Node.js (recomendado: v16 o superior). Descarga e instala desde https://nodejs.org/.
- npm (viene con Node) o pnpm/yarn si prefieres otro gestor de paquetes.

El proyecto usa Express (ya está listado en `package.json`).

## Instalación

1. Clona o descarga el repositorio.
2. Abre una terminal en la carpeta del proyecto (`blogs`).
3. Instala las dependencias:

```powershell
npm install
```

(Si usas yarn: `yarn` / pnpm: `pnpm install`).

## Ejecución

Para arrancar el servidor en desarrollo:

```powershell
npm start
```

Esto ejecuta `node server.js` (según `package.json`). Por defecto el servidor suele escuchar en el puerto que defina `server.js` (comúnmente 3000). Revisa `server.js` si necesitas cambiar el puerto.

Luego abre en tu navegador:

http://localhost:3000

(altera el número de puerto según la configuración real si es diferente).

## Archivos importantes

- `server.js` — archivo que inicia el servidor Express.
- `app.js` — punto de entrada configurado en `package.json`.
- `index.html`, `style.css` — recursos estáticos del frontend.
- `.gitignore` — contiene ignores comunes (node_modules, lockfiles, .env, etc.).
