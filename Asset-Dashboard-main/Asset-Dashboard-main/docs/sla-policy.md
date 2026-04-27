# SLA Policy Reference

## SLA Matrix (days from scan completion)

| Severity | Public-facing | Internal |
|----------|-------------:|--------:|
| Critical | 7 days | 14 days |
| High | 10 days | 30 days |
| Medium | 20 days | 60 days |
| Low | 45 days | 90 days |
| Informational | No SLA | No SLA |

## SLA Status States

| Status | Meaning |
|--------|---------|
| `on_track` | More than 5 days until deadline |
| `due_soon` | 1–5 days until deadline |
| `overdue` | Deadline passed, not yet resolved |
| `closed` | Vulnerability resolved or risk accepted |

## Public-facing multiplier
Assets with `is_public_facing = true` receive stricter SLA deadlines (roughly half of internal deadlines for Critical and High). This flag is set on the `assets` table and can be updated by admins from the Asset Management dashboard.

## SLA Extension Process
Extensions require approval from a second admin:
1. Security analyst or admin requests extension via `POST /api/vulnerabilities/:id/extend-sla`
2. A `pending_approval` record is created
3. A second admin approves via `PUT /api/approvals/:id/approve`
4. The `sla_due_date` is updated; the original deadline is preserved in `sla_original_due_date`

## Notification timeline
- **T-3 days**: Due-soon warning to asset owner + analyst + manager
- **Day of breach**: Breach notification to owner + analyst + manager + CISO DL
- **Daily thereafter**: Breach reminder continues until resolved
