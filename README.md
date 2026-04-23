# VitarnCore - Project Factory Command Center

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green)](https://fastapi.tiangolo.com/)
[![Master Project](https://img.shields.io/badge/Master%20Project-Command%20Center-amber)](https://vitarncore.com/)

The unified Project Factory Command Center dashboard for managing and monitoring the complete Vitarn 100-project collection.

## 🌟 Features

- **Centralized Dashboard**: Single interface for monitoring all 100 projects
- **Real-time Monitoring**: Live status updates across the entire project ecosystem
- **Project Grid**: Visual overview of all projects with quick access
- **Factory Statistics**: Aggregate metrics on code, commits, and build performance
- **System Overview**: CPU, memory, network, and database health monitoring
- **Security Status**: Centralized security monitoring across all services
- **Glassmorphism UI**: Premium dark mode design with smooth animations
- **Unified API**: Single endpoint for accessing all project data

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **TailwindCSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

## 📦 Installation

### Prerequisites
- Node.js 18+
- Python 3.9+

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3009`

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8009`

## 🚀 Usage

1. **Launch Dashboard**: Start the VitarnCore command center
2. **Monitor Projects**: View status of all 100 projects in the project grid
3. **Check System Health**: Review CPU, memory, and network utilization
4. **View Statistics**: Access factory-wide metrics and performance data
5. **Manage Services**: Control and configure individual project services

## 📁 Project Structure

```
VitarnCore/
├── code/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── ProjectGrid.jsx
│   │   │   │   ├── FactoryStats.jsx
│   │   │   │   └── SystemOverview.jsx
│   │   │   ├── App.jsx
│   │   │   ├── main.jsx
│   │   │   └── index.css
│   │   ├── package.json
│   │   └── vite.config.js
│   └── backend/
│       ├── main.py
│       └── requirements.txt
├── docs/
│   └── Abstract.md
└── README.md
```

## 🔧 API Endpoints

- `GET /api/projects` - List all projects
- `GET /api/projects/{id}` - Get specific project details
- `GET /api/system/status` - Get system-wide status
- `GET /api/factory/stats` - Get factory statistics
- `GET /api/health` - Health check

## 📊 Monitored Projects

The Final 10 (91-100):
- **EtherShop** (Commerce/Crypto) - Port 3000
- **SafeZone** (Security/AI) - Port 3001
- **ZenNode** (Infrastructure) - Port 3002
- **AquaScan** (Eco/IoT) - Port 3003
- **NeuroMove** (Health/Robotics) - Port 3004
- **SkyPath** (Aero/AI) - Port 3005
- **SmartLease** (LegalTech) - Port 3006
- **VibePulse** (Social/AI) - Port 3007
- **BioSentry** (Health/IoT) - Port 3008
- **VitarnCore** (Master Project) - Port 3009

## 🔒 Security Features

- Role-based access control
- Centralized authentication
- SSL/TLS encryption
- Audit logging
- Firewall monitoring
- Secure API endpoints

## 🌐 Roadmap

- [ ] Integration with CI/CD pipelines
- [ ] Automated deployment capabilities
- [ ] Advanced alerting system
- [ ] Cross-project analytics
- [ ] Mobile command center app
- [ ] Multi-region deployment support

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📧 Contact

For inquiries, contact the Vitarn development team.

---

**Vitarn Project Factory - 100 Projects Complete**
