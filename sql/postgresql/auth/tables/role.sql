CREATE TABLE IF NOT EXISTS role (
    role_id UUID NOT NULL,
    role_name VARCHAR(255) NOT NULL,
    role_description VARCHAR(255) NULL,
    role_code VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_role PRIMARY KEY (role_id),
    CONSTRAINT uq_role_role_code UNIQUE (role_code)
);
