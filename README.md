# Agenda de contactos

Aplicación CRUD de contactos con Node.js, Express, MongoDB (Mongoose), EJS y Tailwind CSS. Los avatares se generan con Gravatar a partir del MD5 del email.

## Tecnologías
- Node.js + Express
- MongoDB Atlas + Mongoose
- EJS
- Tailwind CSS (PostCSS + Autoprefixer)

## Requisitos previos
- Node.js 18+
- Una base de datos MongoDB (Atlas o local)

## Variables de entorno
Crea un archivo `.env` en la raíz con:
```
MONGODB_URI=mongodb+srv://USUARIO:PASS@CLUSTER/dbname?retryWrites=true&w=majority
PORT=3000
```
También se incluye `.env.example` como referencia.

## Instalación y ejecución local
```bash
npm install
npm run dev
```
La app estará en `http://localhost:3000`.

## Scripts disponibles
- `npm run dev`: servidor con nodemon + watch de Tailwind
- `npm start`: servidor en producción
- `npm run build:css`: genera `public/styles.css`
- `npm run watch:css`: vigila cambios en `src/input.css`

## Seed de datos
Asegura `MONGODB_URI` configurado y ejecuta:
```bash
node scripts/seed.js
```

## Despliegue en Render
1. Crea un Web Service en Render apuntando a este repo.
2. Variables de entorno: `MONGODB_URI` y `PORT` (Render define `PORT`).
3. Render ejecuta `npm install` y el `postinstall` generará `public/styles.css`.
4. Comando de inicio: `npm start`.

## Estructura
```
agenda-contactos/
├─ index.js
├─ package.json
├─ .env (no se versiona)
├─ public/
│  └─ styles.css (generado)
├─ src/
│  └─ input.css
├─ models/
│  └─ contact.js
├─ routes/
│  └─ contacts.js
├─ views/
│  ├─ partials/
│  │  ├─ header.ejs
│  │  └─ footer.ejs
│  └─ contacts/
│     ├─ index.ejs
│     ├─ new.ejs
│     ├─ edit.ejs
│     └─ show.ejs
└─ scripts/
   └─ seed.js
```
