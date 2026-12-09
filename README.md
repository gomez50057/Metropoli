This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Levantar frontend y backend en desarrollo con Docker

Este entorno inicia PostgreSQL, Django y Next.js directamente, sin Nginx. Conserva esta estructura y copia también los `.env.development` existentes (no se incluyen en Git por contener configuración local):

```text
Metropoli/
├── backend/
│   └── .env.development
├── metropoli_full_backup_2026-12-08_11-01.sql
└── frontend/
    └── .env.development
```

Desde `frontend`, levanta los servicios en una terminal:

```bash
docker compose --env-file .env.development -f compose.development.yaml up -d --build
```

En una segunda terminal, desde el mismo directorio, inicia la sincronización del frontend y deja ese comando abierto:

```bash
docker compose --env-file .env.development -f compose.development.yaml watch --no-up frontend
```

Ahora los cambios que guardes en `frontend/` se sincronizan al contenedor sin reconstruirlo; Next aplica Fast Refresh. Abre el frontend en `http://localhost:3000`. El backend queda disponible en `http://localhost:8000` y la configuración de desarrollo del frontend ya apunta ahí para las solicitudes de API. La base inicia desde `metropoli_full_backup_2026-12-08_11-01.sql` la primera vez que se crea su volumen. El backend conserva su configuración de desarrollo; Compose adapta la conexión de base a `db_metropoli` y al rol propietario del respaldo.

Para revisar los servicios y sus registros:

```bash
docker compose --env-file .env.development -f compose.development.yaml ps
docker compose --env-file .env.development -f compose.development.yaml logs -f db backend frontend
```

Para detenerlos conservando la base y los archivos:

```bash
docker compose --env-file .env.development -f compose.development.yaml down
```

El respaldo SQL se importa solo al inicializar un volumen vacío. `down` conserva el volumen; no uses `down -v` si quieres conservar los datos.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
