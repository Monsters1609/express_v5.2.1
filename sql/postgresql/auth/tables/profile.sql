CREATE TABLE IF NOT EXISTS profile (
    account_id UUID NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    gender VARCHAR(10) NOT NULL,
    date_of_birth DATE NOT NULL,
    address VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    avatar_url VARCHAR(255) NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_profile PRIMARY KEY (account_id),
    CONSTRAINT chk_profile_gender CHECK (
        gender IN ('man', 'woman', 'other')
    )
);
