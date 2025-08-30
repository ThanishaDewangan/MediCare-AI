# MediCare AI Deployment Guide

## Prerequisites

- Docker & Docker Compose
- Node.js 16+ (for manual deployment)
- MongoDB 4.4+
- SSL Certificate (for production)

## Quick Docker Deployment

### 1. Environment Setup
```bash
# Clone repository
git clone <your-repo-url>
cd medicare-ai

# Copy environment file
cp .env.example .env
# Edit .env with production values
```

### 2. Start with Docker Compose
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### 3. Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: localhost:27017

## Manual Deployment

### Backend Deployment

1. **Prepare Environment**
```bash
cd backend
npm install --production
cp .env.example .env
# Configure production environment variables
```

2. **Start Backend**
```bash
npm start
```

### Frontend Deployment

1. **Build React App**
```bash
cd frontend
npm install
npm run build
```

2. **Serve with Nginx**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /path/to/frontend/build;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://localhost:5000/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Production Configuration

### Environment Variables

**Backend (.env)**
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://username:password@localhost:27017/medicare-ai
JWT_SECRET=your-super-secure-jwt-secret
ENCRYPTION_KEY=your-256-bit-encryption-key
FRONTEND_URL=https://yourdomain.com
EMAIL_SERVICE=ses
EMAIL_USERNAME=your-ses-username
EMAIL_PASSWORD=your-ses-password
```

**Frontend (.env.production)**
```env
REACT_APP_API_URL=https://api.yourdomain.com/api/v1
REACT_APP_SOCKET_URL=https://api.yourdomain.com
```

### Database Setup

1. **MongoDB Production Setup**
```bash
# Create production user
mongo admin
> db.createUser({
    user: "medicareai",
    pwd: "secure-password",
    roles: ["readWrite"]
  })
```

2. **Backup Strategy**
```bash
# Daily backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --host localhost --db medicare-ai --out /backups/medicare-ai_$DATE
```

### Security Checklist

- [ ] SSL/TLS certificates configured
- [ ] Environment variables secured
- [ ] Database authentication enabled
- [ ] Firewall rules configured
- [ ] Rate limiting enabled
- [ ] CORS origins restricted
- [ ] Security headers implemented
- [ ] Input validation active
- [ ] Audit logging enabled

### Monitoring Setup

1. **Application Monitoring**
```bash
# Install PM2 for process management
npm install -g pm2

# Start backend with PM2
pm2 start backend/src/server.js --name medicare-ai-backend

# Monitor processes
pm2 monit
```

2. **Log Management**
```bash
# Rotate logs
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

### Performance Optimization

1. **Backend Optimizations**
- Enable gzip compression
- Implement Redis caching
- Optimize database queries
- Use CDN for static assets

2. **Frontend Optimizations**
- Code splitting with React.lazy
- Image optimization
- Bundle size analysis
- Service worker caching

### Health Checks

Create health check endpoints:

```javascript
// backend/src/routes/health.js
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.env.npm_package_version
  });
});
```

### Troubleshooting

**Common Issues:**

1. **MongoDB Connection Failed**
```bash
# Check MongoDB status
systemctl status mongod
# Check connection string
mongo "mongodb://username:password@localhost:27017/medicare-ai"
```

2. **Frontend Build Fails**
```bash
# Clear npm cache
npm cache clean --force
# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

3. **SSL Certificate Issues**
```bash
# Test SSL configuration
openssl s_client -connect yourdomain.com:443
# Renew Let's Encrypt certificate
certbot renew
```

### Scaling Considerations

1. **Horizontal Scaling**
- Load balancer configuration
- Database replication
- Session management with Redis
- Container orchestration

2. **Vertical Scaling**
- Server resource monitoring
- Database optimization
- Application profiling
- Memory leak detection

### Compliance Maintenance

**HIPAA Compliance:**
- Regular security audits
- Access log reviews
- Encryption verification
- Backup testing
- Incident response procedures

### Support & Maintenance

**Regular Tasks:**
- [ ] Security updates
- [ ] Dependency updates
- [ ] Database maintenance
- [ ] Log rotation
- [ ] Backup verification
- [ ] Performance monitoring
- [ ] SSL certificate renewal

**Monthly Reviews:**
- [ ] Security audit
- [ ] Performance analysis
- [ ] User feedback review
- [ ] System optimization
- [ ] Documentation updates

For production deployment support, contact: devops@medicare-ai.com