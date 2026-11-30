ALTER TABLE session_token
ADD CONSTRAINT fk_session_token_account
FOREIGN KEY (account_id)
REFERENCES account(account_id)
ON DELETE CASCADE;
