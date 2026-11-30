ALTER TABLE profile
ADD CONSTRAINT fk_profile_account
FOREIGN KEY (account_id)
REFERENCES account(account_id)
ON DELETE CASCADE;
