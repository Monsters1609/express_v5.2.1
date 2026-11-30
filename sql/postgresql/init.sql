SELECT 'CREATE DATABASE auth_db'
WHERE NOT EXISTS (
    SELECT 1 FROM pg_database WHERE datname = 'auth_db'
)\gexec

SELECT 'CREATE DATABASE management_db'
WHERE NOT EXISTS (
    SELECT 1 FROM pg_database WHERE datname = 'management_db'
)\gexec