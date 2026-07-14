# Conexión JavaScript a Supabase

Este proyecto muestra cómo conectar JavaScript a Supabase usando Node.js.

## Archivos

- `db.js`: configura el cliente de Supabase usando variables de entorno.
- `index.js`: ejemplo de consulta a una tabla de Supabase.
- `.env.example`: variables de entorno de ejemplo.

## Cómo usar

1. Copia `.env.example` a `.env`.
2. Agrega tus valores de `SUPABASE_URL` y `SUPABASE_KEY`.
3. Ejecuta:

```bash
npm install
npm start
```

## Nota

En `index.js`, cambia `your_table` por el nombre de la tabla que quieras consultar.
