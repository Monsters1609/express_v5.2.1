CREATE TABLE IF NOT EXISTS account (
    account_id UUID NOT NULL DEFAULT gen_random_uuid(), -- Postgres 13+ có sẵn hàm này
    phone_number VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'inactive',
    approval_status VARCHAR(20) NOT NULL DEFAULT 'pending_profile',
    two_factor_secret VARCHAR(255) NULL,
    two_factor_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP, -- Nên dùng TIMESTAMPTZ
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_account PRIMARY KEY (account_id),
    CONSTRAINT uq_account_phone_number UNIQUE (phone_number),
    CONSTRAINT chk_account_status CHECK (
        status IN ('active', 'inactive', 'suspended', 'busy')
    ),
    CONSTRAINT chk_account_approval_status CHECK (
        approval_status IN ('pending_profile', 'pending_approval', 'active', 'rejected')
    )
);

CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';
DROP TRIGGER IF EXISTS trg_account_updated_at ON account;
CREATE TRIGGER trg_account_updated_at
    BEFORE UPDATE ON account
    FOR EACH ROW
    EXECUTE FUNCTION update_modified_column();