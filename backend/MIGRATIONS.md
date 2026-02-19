# Migraciones (BD como codigo)

Todas las migraciones viven en:

- `src/prisma/migrations`

Migracion inicial creada:

- `src/prisma/migrations/0001_init/migration.sql`

## Requisitos

- Variable `DATABASE_URL` valida en `backend/.env`
- PostgreSQL accesible desde esa URL

## Aplicar migraciones en una BD (recomendado para dev/prod)

```bash
npm run prisma:migrate:deploy
```

## Crear una nueva migracion versionada (cuando cambie schema.prisma)

```bash
npx prisma migrate dev --schema src/prisma/schema.prisma --name <nombre_cambio>
```

Ejemplo:

```bash
npx prisma migrate dev --schema src/prisma/schema.prisma --name add_sync_tables
```

## Regenerar cliente Prisma

```bash
npm run prisma:generate
```
