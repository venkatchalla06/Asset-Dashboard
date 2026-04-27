# Nessus API Key Rotation Runbook

## Rotation cadence
Rotate Nessus API keys every **90 days**. The platform alerts the security team 14 days before expiry via the `checkKeyExpiry` cron job.

## Steps

### 1. Generate new keys in Nessus
1. Log in to Nessus as an administrator.
2. Navigate to **Settings → My Account → API Keys**.
3. Click **Generate** to create new access/secret key pair.
4. Copy both keys — you will not be able to retrieve the secret key again.

### 2. Update secrets in the secrets manager (production)
```bash
# Example: AWS Secrets Manager
aws secretsmanager update-secret --secret-id apepdcl/nessus-api-keys \
  --secret-string '{"accessKey":"NEW_ACCESS_KEY","secretKey":"NEW_SECRET_KEY"}'

# Example: HashiCorp Vault
vault kv put secret/nessus access_key=NEW_ACCESS_KEY secret_key=NEW_SECRET_KEY
```

### 3. Restart the backend service to pick up new secrets
```bash
docker-compose restart backend backend-worker
```

### 4. Verify connectivity
```bash
curl -H "X-ApiKeys: accessKey=NEW_ACCESS_KEY; secretKey=NEW_SECRET_KEY" \
  https://your-nessus-host:8834/server/status
```

Or use the platform health check: `GET /api/scans/health`

### 5. Update NESSUS_KEY_CREATED_DATE in .env
Set this to today's date so the 90-day rotation counter resets:
```
NESSUS_KEY_CREATED_DATE=YYYY-MM-DD
```

### 6. Log the rotation
The rotation is automatically logged to `audit_log` by the `checkKeyExpiry` cron job.
Manually add a record if doing an emergency rotation:
```sql
INSERT INTO audit_logs (action, entity_type, entity_id, username, user_role, description)
VALUES ('KEY_ROTATED','SystemConfig','nessus-api-key','admin','System Admin','Manual emergency key rotation — reason: ...');
```

## Revoke old keys
Immediately revoke the previous keys from the Nessus console after verifying new keys work.
