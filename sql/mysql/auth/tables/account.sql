CREATE TABLE IF NOT EXISTS account (
    account_id CHAR(36) NOT NULL,
    phone_number VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    presence_status ENUM(
        'active',
        'inactive',
        'away'
    ) NOT NULL DEFAULT 'inactive',
    approval_status ENUM(
        'pending_profile',
        'pending_approval',
        'active',
        'rejected'
    ) NOT NULL DEFAULT 'pending_profile',
    two_factor_secret VARCHAR(255) NULL,
    two_factor_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    last_login_at TIMESTAMP NULL DEFAULT NULL,
    deleted_at TIMESTAMP NULL DEFAULT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT pk_account PRIMARY KEY (account_id),
    CONSTRAINT uq_account_phone_number UNIQUE (phone_number)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;