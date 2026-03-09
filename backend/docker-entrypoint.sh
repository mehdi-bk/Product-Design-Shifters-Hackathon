#!/bin/sh
set -e

PG_HOST=${POSTGRES_HOST:-postgres}
PG_PORT=${POSTGRES_PORT:-5432}
PG_USER=${POSTGRES_USER:-postgres}

echo "Waiting for Postgres at $PG_HOST:$PG_PORT..."
until pg_isready -h "$PG_HOST" -p "$PG_PORT" -U "$PG_USER" >/dev/null 2>&1; do
  echo "Postgres is unavailable - sleeping"
  sleep 1
done

echo "Postgres reachable. Running Prisma generate and db push..."
# Ensure Prisma client exists
npx prisma generate
# Push schema to database (creates tables when migrations not used)
npx prisma db push --accept-data-loss || true

echo "Starting app"
exec "$@"
