# newEbooks

Proyecto con tres apps locales:

- `backend` (Node + Express + Prisma + PostgreSQL)
- `mobile-app` (React Native + Expo)
- `web-app` (React + Vite + Bootstrap)

## Levantar backend

```bash
cd backend
npm run boot:run
```

Primera vez (BD limpia):

```bash
cd backend
npm run boot:fresh
```

## Levantar frontend web (Bootstrap)

```bash
cd web-app
npm run dev
```

Abrir: `http://localhost:5173`

## Levantar frontend movil/web Expo

```bash
cd mobile-app
npm run web
```

Abrir: `http://localhost:8081` (o el puerto que asigne Expo)
