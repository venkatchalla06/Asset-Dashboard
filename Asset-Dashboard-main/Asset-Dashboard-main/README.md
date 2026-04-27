# APEPDCL SOC Asset Inventory & Change Management System

Enterprise-grade full-stack application for managing DC-DR Asset Inventory and Change Management, aligned with cybersecurity and audit requirements.

## 🏗️ Architecture

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT-based RBAC

## 📦 Project Structure

```
inventory/
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/   # API controllers
│   │   ├── middleware/    # Auth & audit middleware
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   └── server.js     # Entry point
│   ├── package.json
│   └── .env
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB 6+

### Backend Setup

```bash
cd inventory/backend
npm install
```

### Frontend Setup

```bash
cd inventory/frontend
npm install
```

### Seed Database (Optional)

```bash
cd inventory/backend
node src/seed.js
```

### Start Development Servers

**Terminal 1 - Backend:**
```bash
cd inventory/backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd inventory/frontend
npm run dev
```

## 🔐 Default Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | Admin@123 |
| Security | security | Security@123 |
| Infra | infra | Infra@123 |
| Auditor | auditor | Auditor@123 |
| Approver | approver | Approver@123 |

## 📱 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/register` - Register user (Admin only)

### Assets
- `GET /api/assets` - List all assets (with filters)
- `GET /api/assets/stats` - Get asset statistics
- `GET /api/assets/lifecycle` - Get lifecycle heatmap data
- `POST /api/assets` - Create new asset
- `GET /api/assets/:id` - Get asset by ID
- `PUT /api/assets/:id` - Update asset
- `DELETE /api/assets/:id` - Delete asset (Admin only)
- `POST /api/assets/bulk` - Bulk create assets

### Changes
- `GET /api/changes` - List all change requests
- `GET /api/changes/stats` - Get change statistics
- `POST /api/changes` - Create new change request
- `GET /api/changes/:id` - Get change by ID
- `PUT /api/changes/:id` - Update change request
- `POST /api/changes/:id/submit` - Submit for approval
- `POST /api/changes/:id/approve` - Approve/Reject change
- `POST /api/changes/:id/implement` - Mark as implemented
- `POST /api/changes/:id/close` - Close change request

## 🎨 Features

### Asset Inventory
- ✅ Auto-generated Asset IDs (AST-XXXXXX)
- ✅ Asset types: Servers, Network, Storage, Applications, Databases, Endpoints
- ✅ DC/DR location tracking
- ✅ Criticality classification (Critical/High/Medium/Low)
- ✅ Owner and department assignment
- ✅ BIA mapping status
- ✅ Bulk import via CSV

### Change Management
- ✅ Workflow: Draft → Submitted → Approved → Implemented → Closed
- ✅ Change types: Standard, Normal, Emergency
- ✅ Risk level assessment
- ✅ Multi-level approval
- ✅ Rollback plan support
- ✅ Full audit trail

### Dashboard & Visualization
- ✅ Asset count by category (donut chart)
- ✅ Criticality distribution
- ✅ DC vs DR split comparison
- ✅ Asset lifecycle heatmap
- ✅ Change success rate
- ✅ KPI tiles

### Security & Compliance
- ✅ Role-Based Access Control (RBAC)
- ✅ Immutable audit logs
- ✅ JWT authentication
- ✅ Input validation & sanitization
- ✅ ISO 27001 / CERT-In aligned

## 👥 Roles & Permissions

| Role | Assets | Changes | Users | Audit |
|------|--------|---------|-------|-------|
| Admin | Full | Full | Full | View |
| Security Team | Create/Edit | Approve | - | View |
| Infra Team | Create/Edit | Create/Implement | - | View |
| Approver | View | Approve | - | View |
| Auditor | View | View | View | View |

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Chart.js, Lucide Icons
- **Backend**: Node.js, Express, Mongoose, JWT, Bcrypt
- **Database**: MongoDB
- **Tools**: Postman (API testing), MongoDB Compass

## 📄 License

APEPDCL Internal Use Only

## Threat Intelligence Module

This repository now includes a Threat Intelligence Dashboard that enriches asset and vulnerability data with open-source feeds.

### Backend additions
- New schema objects in `backend/src/db/schema.sql`: `threat_iocs`, `threat_actors`, `cve_context`, `feed_runs`, `threat_alerts`, and `mitre_technique_stats`.
- Collectors:
  - `npm run collect:cisa-kev`
  - `npm run collect:epss`
  - `npm run collect:abusech`
  - `npm run collect:threat-intel` (orchestrated refresh)
- Threat routes under `/api/threat-intel`:
  - `GET /iocs`, `GET /actors`, `GET /trending`, `GET /mitre-heatmap`
  - `GET /asset-match`, `GET /cve-context/:cveId`
  - `POST /refresh`
  - `GET /alerts/stream` (SSE for near real-time alerting)

### Frontend additions
- New route: `/threat-intel`
- New page: `frontend/src/pages/ThreatIntelDashboard.jsx`
- Shared risk/score badges and threat widgets added under `frontend/src/components`.
- Asset Register now displays a threat status badge per row (CLEAN/SUSPICIOUS/COMPROMISED).

### Environment
Use `backend/.env.example` for threat-intel variables and feed endpoints.