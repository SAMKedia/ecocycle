# ♻️ EcoCycle - Smart E-Waste Management Platform

<div align="center">

![EcoCycle](https://img.shields.io/badge/EcoCycle-Smart%20Recycling-10b981)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688)
![Python](https://img.shields.io/badge/Python-3.11-blue)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED)
![License](https://img.shields.io/badge/License-MIT-yellow)

**A comprehensive platform for responsible e-waste disposal with AI-powered image classification, reward system, and route optimization.**

[Live Demo](#) | [Documentation](./HOW_TO_RUN_COMPLETE_GUIDE.md) | [Deployment Guide](./DEPLOYMENT_GUIDE.md)

</div>

---

## 🌟 Features

### 🎯 **For Users**
- ✅ **Smart Pickup Scheduling** - Schedule e-waste pickups at your convenience
- 🤖 **AI Image Classification** - Upload photos for instant e-waste categorization
- 🎁 **Rewards System** - Earn points for recycling, redeem for vouchers
- 📊 **Environmental Impact Tracking** - See your CO₂ savings and contribution
- 📱 **Real-time Tracking** - Monitor your pickup status live

### 👨‍💼 **For Recyclers**
- 📍 **Optimized Routes** - AI-powered route planning for efficient pickups
- 📦 **Pickup Management** - Accept and manage collection requests
- 💰 **Revenue Tracking** - Monitor earnings and performance
- 🗺️ **Interactive Map** - View all scheduled pickups on map

### 🔐 **For Admins**
- 📈 **Analytics Dashboard** - Platform-wide statistics and insights
- 👥 **User Management** - Manage users, recyclers, and permissions
- 💳 **Revenue Analytics** - Track commissions and payouts
- 🌍 **Environmental Impact** - Monitor total CO₂ saved and materials recycled

---

## 🎨 Screenshots

### Landing Page
Modern dark-themed landing page with smooth animations

### User Dashboard
![Dashboard](https://via.placeholder.com/800x400?text=User+Dashboard)

### AI Image Classifier
![AI Classifier](https://via.placeholder.com/800x400?text=AI+Image+Classifier)

### Admin Analytics
![Admin Dashboard](https://via.placeholder.com/800x400?text=Admin+Dashboard)

---

## 🛠️ Tech Stack

### **Frontend**
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **Lucide Icons** - Beautiful icons

### **Backend**
- **FastAPI** - High-performance Python API framework
- **SQLAlchemy** - SQL ORM
- **PostgreSQL** - Relational database
- **Redis** - Caching and session management
- **JWT** - Secure authentication

### **AI/ML Services**
- **Image Classification** - TensorFlow/PyTorch models
- **Route Optimization** - Custom routing algorithms
- **Analytics Engine** - Data processing and insights

### **DevOps**
- **Docker & Docker Compose** - Containerization
- **Nginx** - Reverse proxy (optional)
- **GitHub Actions** - CI/CD (optional)

---

## 🚀 Quick Start

### **Prerequisites**
- Docker Desktop (recommended) OR
- Node.js 18+ and Python 3.11+

### **Option 1: Using Docker (Recommended)**

```bash
# 1. Clone the repository
git clone https://github.com/SAMKedia/ecocycle.git
cd ecocycle

# 2. Start all services
docker-compose up -d

# 3. Wait 30 seconds, then seed the database
docker exec ecocycle-backend python seed_data.py

# 4. Open your browser
http://localhost:3000
```

### **Option 2: Manual Setup**

See [HOW_TO_RUN_COMPLETE_GUIDE.md](./HOW_TO_RUN_COMPLETE_GUIDE.md) for detailed manual setup instructions.

---

## 🔑 Test Accounts

| Role | Email | Password | Features |
|------|-------|----------|----------|
| **User** | user1@example.com | password123 | Schedule pickups, earn rewards |
| **Recycler** | recycler1@example.com | password123 | Manage pickups, optimize routes |
| **Admin** | admin@ecocycle.com | admin123 | Platform analytics, user management |

---

## 📁 Project Structure

```
ecocycle/
├── frontend/                 # Next.js frontend application
│   ├── app/                 # Next.js app directory
│   │   ├── dashboard/       # User dashboard pages
│   │   ├── login/           # Authentication pages
│   │   ├── components/      # Reusable React components
│   │   └── lib/            # Utilities and API client
│   └── public/             # Static assets
│
├── backend/                 # FastAPI backend application
│   ├── models/             # SQLAlchemy database models
│   ├── routes/             # API route handlers
│   ├── schemas/            # Pydantic validation schemas
│   ├── auth.py             # Authentication logic
│   ├── database.py         # Database configuration
│   └── main.py             # FastAPI application entry
│
├── ai_services/            # AI/ML microservices
│   ├── image_classifier/   # E-waste image classification
│   ├── route_optimizer/    # Pickup route optimization
│   └── analytics/          # Data analytics service
│
├── docker-compose.yml      # Docker orchestration
├── START_PROJECT.bat       # Windows quick start script
└── README.md              # This file
```

---

## 📚 Documentation

- 📖 [Complete Running Guide](./HOW_TO_RUN_COMPLETE_GUIDE.md) - Detailed setup instructions
- 🚀 [Deployment Guide](./DEPLOYMENT_GUIDE.md) - Deploy to production
- ✅ [Deployment Checklist](./DEPLOY_CHECKLIST.md) - Step-by-step deployment
- ⚡ [Quick Start](./QUICK_START.txt) - Quick reference card

---

## 🌐 API Documentation

Once running, visit:
- **Interactive API Docs**: http://localhost:8000/docs
- **Alternative Docs**: http://localhost:8000/redoc

### **Key Endpoints**

```
Authentication:
  POST   /api/auth/register       - Register new user
  POST   /api/auth/login          - Login user
  GET    /api/auth/me             - Get current user

Pickups:
  GET    /api/pickups/my-pickups  - Get user's pickups
  POST   /api/pickups             - Create pickup request
  PUT    /api/pickups/{id}        - Update pickup
  DELETE /api/pickups/{id}        - Cancel pickup

Rewards:
  GET    /api/rewards/vouchers    - List available vouchers
  POST   /api/rewards/vouchers/{id}/redeem - Redeem voucher
  GET    /api/rewards/my-points   - Get user points

Admin:
  GET    /api/admin/dashboard-stats - Platform statistics
  GET    /api/admin/users          - List all users
```

---

## 🔧 Configuration

### **Environment Variables**

#### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

#### Backend (`.env`)
```env
DATABASE_URL=postgresql://user:password@localhost:5432/ecocycle
SECRET_KEY=your-secret-key-here
REDIS_URL=redis://localhost:6379
CORS_ORIGINS=http://localhost:3000
```

---

## 🧪 Testing

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test

# E2E tests
npm run test:e2e
```

---

## 🚀 Deployment

### **Free Deployment (Recommended for Demos)**

1. **Backend**: Deploy on [Railway](https://railway.app) (Free tier)
2. **Frontend**: Deploy on [Vercel](https://vercel.com) (Free tier)
3. **Database**: Included with Railway

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

### **Production Deployment**

- Docker on VPS (DigitalOcean, Linode) - $5-6/month
- AWS (Elastic Beanstalk + Amplify)
- Google Cloud (Cloud Run + Firebase)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- FastAPI for the high-performance backend framework
- All open-source contributors

---

## 📧 Contact

- **Developer**: SAMKedia
- **GitHub**: [@SAMKedia](https://github.com/SAMKedia)
- **Email**: your-email@example.com

---

## 🌟 Star History

If you find this project useful, please consider giving it a star! ⭐

---

<div align="center">

**Built with ❤️ for a sustainable future**

[⬆ Back to Top](#-ecocycle---smart-e-waste-management-platform)

</div>
