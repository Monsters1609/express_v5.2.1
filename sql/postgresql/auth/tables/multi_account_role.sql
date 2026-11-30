CREATE TABLE IF NOT EXISTS multi_account_role (
    account_id UUID NOT NULL,
    role_id UUID NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_multi_account_role
        PRIMARY KEY (account_id, role_id)
);
