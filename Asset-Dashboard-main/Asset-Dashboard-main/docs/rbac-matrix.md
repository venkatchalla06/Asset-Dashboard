# RBAC Matrix

## Role normalisation (raw → internal)

| UI Role | Internal alias | Nessus API role | Auth middleware key |
|---------|----------------|-----------------|---------------------|
| System Admin | `admin` | Full access | `admin` |
| DEE/IT | `admin` | Full access | `admin` |
| AEE/IT | `security_analyst` | Initiate scans | `security_analyst` |
| Security Analyst | `security_analyst` | Initiate scans | `security_analyst` |
| Team Lead | `soc_analyst` | View only | `soc_analyst` |
| CISO | `ciso` | View + approve | `ciso` |
| Auditor | `auditor` | Read-only | `auditor` |
| Initiator | `initiator` | None | `initiator` |

## Permission matrix

| Action | admin | security_analyst | soc_analyst | ciso | auditor | initiator |
|--------|:-----:|:----------------:|:-----------:|:----:|:-------:|:---------:|
| View all vulnerabilities | ✓ | ✓ | ✓ | ✓ | ✓ | — |
| View own-asset vulns only | — | — | — | — | — | ✓ |
| Initiate scan | ✓ | ✓ | — | — | — | — |
| Update vulnerability status | ✓ | ✓ | ✓ | — | — | — |
| Bulk actions | ✓ | ✓ | ✓ | — | — | — |
| Accept risk (Critical/High) | ✓ | ✓ (needs approval) | — | — | — | — |
| Suppress finding (asset scope) | ✓ | ✓ | — | — | — | — |
| Suppress finding (global) | ✓ (needs approval) | — | — | — | — | — |
| Extend SLA | ✓ (needs approval) | — | — | — | — | — |
| Approve workflow items | ✓ | — | — | ✓ | — | — |
| Manage maintenance windows | ✓ | — | — | — | — | — |
| Manage scan blocklist | ✓ | — | — | — | — | — |
| View compliance panel | ✓ | ✓ | — | ✓ | ✓ | — |
| Export CSV | ✓ | ✓ | ✓ | ✓ | ✓ | — |
| User management | ✓ | — | — | — | — | — |

## Maker-checker (four-eyes) requirements

| Action | Initiator role | Approver required |
|--------|---------------|-------------------|
| Accept risk on Critical/High | `security_analyst` | `admin` or `ciso` |
| Global plugin suppression | `admin` | Second `admin` |
| SLA deadline extension | `admin` | Second `admin` |
| False positive on Critical | `security_analyst` | `admin` |
