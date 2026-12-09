#!/bin/sh
set -eu

# En la primera inicialización de un volumen vacío, sincroniza la contraseña de
# metropoli_admin con POSTGRES_PASSWORD y le quita SUPERUSER; conserva CREATEDB.
# PostgreSQL no vuelve a ejecutar este script en volúmenes ya inicializados.
psql --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
  --set ON_ERROR_STOP=on \
  --set app_password="$POSTGRES_PASSWORD" <<'SQL'
ALTER ROLE metropoli_admin WITH LOGIN PASSWORD :'app_password' NOSUPERUSER CREATEDB;
SQL
