CREATE TABLE IF NOT EXISTS account (
    account_id UUID NOT NULL DEFAULT gen_random_uuid(),
    phone_number VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    presence_status VARCHAR(20) NOT NULL DEFAULT 'inactive',
    approval_status VARCHAR(20) NOT NULL DEFAULT 'pending_profile',
    two_factor_secret VARCHAR(255) NULL,
    two_factor_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    last_login_at TIMESTAMP WITH TIME ZONE NULL DEFAULT NULL,
    deleted_at TIMESTAMP WITH TIME ZONE NULL DEFAULT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_account PRIMARY KEY (account_id),
    CONSTRAINT uq_account_phone_number UNIQUE (phone_number),
    CONSTRAINT chk_account_presence_status CHECK (
        presence_status IN ('active', 'inactive', 'away')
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