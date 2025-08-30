# MediCare AI - Comprehensive Healthcare Management Platform

A full-stack AI-powered healthcare platform that connects patients, doctors, and healthcare administrators through intelligent features including symptom analysis, appointment management, telemedicine, and predictive health analytics.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (v4.4+)
- npm or yarn

### Installation

1. **Clone and Install**
   ```bash
   git clone <your-repo-url>
   cd medicare-ai
   npm install  # Installs both backend and frontend
   ```

2. **Environment Setup**
   ```bash
   cd backend
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start Development**
   ```bash
   npm run dev  # Starts both backend (port 5000) and frontend (port 3000)
   ```

## 🏗 Architecture

### Backend (Node.js/Express)
- **Authentication**: JWT with role-based access
- **Database**: MongoDB with Mongoose
- **Security**: HIPAA-compliant with encryption
- **API**: RESTful with comprehensive validation

### Frontend (React)
- **Framework**: React 18 with hooks
- **State**: Context API + useReducer
- **Routing**: React Router DOM
- **UI**: Custom components + Chart.js

## 📊 Features

✅ **Multi-Role Authentication** (Patient/Doctor/Admin)  
✅ **AI Symptom Checker** with risk assessment  
✅ **Telemedicine Platform** with video calls  
✅ **Health Analytics** with interactive charts  
✅ **HIPAA Compliance** with audit trails  
✅ **Responsive Design** for all devices  

## 🔒 Security

- End-to-end encryption for sensitive data
- Role-based access control
- Comprehensive audit logging
- Input validation and sanitization
- Rate limiting and DDoS protection

## 📱 Demo Credentials

**Patient Login:**
- Email: patient@demo.com
- Password: Demo123!

**Doctor Login:**
- Email: doctor@demo.com  
- Password: Demo123!

**Admin Login:**
- Email: admin@demo.com
- Password: Demo123!

## 🚀 Deployment

### Docker
```bash
docker-compose up -d
```

### Manual Deployment
```bash
# Build frontend
cd frontend && npm run build

# Start production server
cd backend && npm start
```

## 📋 Project Structure

```
medicare-ai/
├── backend/           # Node.js API
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middleware/
│   │   └── utils/
│   └── package.json
├── frontend/          # React App  
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── contexts/
│   │   ├── services/
│   │   └── hooks/
│   └── package.json
└── docs/             # Documentation
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🆘 Support

- Email: support@medicare-ai.com
- Documentation: [docs.medicare-ai.com](https://docs.medicare-ai.com)
- Issues: [GitHub Issues](https://github.com/medicare-ai/platform/issues)

---

**MediCare AI** - Transforming healthcare delivery through intelligent technology.