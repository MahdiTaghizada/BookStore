#!/bin/sh
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
  --set=admin_username="$ADMIN_USERNAME" \
  --set=admin_password="$ADMIN_PASSWORD" \
  --set=admin_full_name="$ADMIN_FULL_NAME" <<'SQL'
CREATE EXTENSION IF NOT EXISTS pgcrypto;

INSERT INTO admins (username, password_hash, full_name)
SELECT
    :'admin_username',
    crypt(:'admin_password', gen_salt('bf')),
    :'admin_full_name'
WHERE NOT EXISTS (
    SELECT 1 FROM admins WHERE username = :'admin_username'
);
SQL