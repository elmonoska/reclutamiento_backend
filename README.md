# Backend

## Instalación

Instala las dependencias:

```bash
npm install
```

## Variables de entorno

Crea un archivo `.env` tomando como base `.env.example` y configura los valores necesarios (servidor/puerto, `DB_URL`, `FRONTEND_URL`, JWT, correo SMTP, Supabase, etc.).

## Seeders (catálogos)

Para cargar los seeders de las tablas catálogo:

```bash
npx sequelize-cli db:seed:all
```

## Desarrollo

Inicia el proyecto con:

```bash
npm run dev
```
