CREATE TABLE IF NOT EXISTS session_token (
    session_token_id UUID NOT NULL,
    account_id UUID NOT NULL,
    refresh_token VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    ip_address VARCHAR(45) NULL,
    device_info VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_session_token
        PRIMARY KEY (session_token_id)
);

CREATE INDEX IF NOT EXISTS idx_session_token_expires_at
ON session_token (expires_at);
