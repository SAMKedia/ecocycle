# 🚀 EcoCycle - Complete Running Guide

## 📋 **Table of Contents**
1. [Prerequisites](#prerequisites)
2. [Quick Start (Recommended)](#quick-start-recommended)
3. [Manual Setup (Without Docker)](#manual-setup-without-docker)
4. [Testing the Application](#testing-the-application)
5. [Common Issues & Solutions](#common-issues--solutions)
6. [Stopping the Project](#stopping-the-project)

---

## 1. Prerequisites

### **Required Software:**

✅ **Docker Desktop** (Recommended - Easiest way)
- Download from: https://www.docker.com/products/docker-desktop
- Version: Latest stable version
- **Important**: Make sure Docker is running before starting the project

✅ **OR** Manual Installation (if not using Docker):
- **Node.js** v18+ and npm (for frontend)
- **Python** 3.11+ (for backend)
- **PostgreSQL** 13+ (database)
- **Redis** (cache)

---

## 2. Quick Start (Recommended)

### **Using the Batch File (Windows):**

1. **Open the project folder:**
   ```
   C:\Users\777an\Desktop\E waste
   ```

2. **Double-click on `START_PROJECT.bat`**
   - This will automatically start all services
   - Wait for all containers to be ready (about 30-60 seconds)

3. **Open your browser and go to:**
   ```
   http://localhost:3000
   ```

4. **Login with test credentials:**
   - **Email:** `user1@example.com`
   - **Password:** `password123`

**That's it! The project should be running.**

---

### **Using Command Line:**

1. **Open PowerShell or Command Prompt**

2. **Navigate to project directory:**
   ```bash
   cd "C:\Users\777an\Desktop\E waste"
   ```

3. **Start all services:**
   ```bash
   docker-compose up -d
   ```

4. **Wait for services to be ready (about 30-60 seconds)**

5. **Seed the database with test data:**
   ```bash
   docker exec ecocycle-backend python seed_data.py
   ```

6. **Open browser:**
   ```
   http://localhost:3000
   ```

---

## 3. Manual Setup (Without Docker)

### **Step 1: Setup Backend**

1. **Open PowerShell/Terminal in the `backend` folder**

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   ```bash
   # Windows
   .\venv\Scripts\activate
   
   # Mac/Linux
   source venv/bin/activate
   ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Create `.env` file in `backend` folder:**
   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/ecocycle
   REDIS_URL=redis://localhost:6379
   SECRET_KEY=dev-secret-key-change-in-production-12345
   ```

6. **Start PostgreSQL and Redis** (use local installations or Docker)

7. **Run database migrations:**
   ```bash
   alembic upgrade head
   ```

8. **Seed database:**
   ```bash
   python seed_data.py
   ```

9. **Start backend server:**
   ```bash
   python main.py
   ```
   - Backend will run on: http://localhost:8000

---

### **Step 2: Setup Frontend**

1. **Open a NEW PowerShell/Terminal in the `frontend` folder**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` file in `frontend` folder:**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

4. **Start frontend server:**
   ```bash
   npm run dev
   ```
   - Frontend will run on: http://localhost:3000

---

## 4. Testing the Application

### **Test Accounts:**

| Role | Email | Password | Points |
|------|-------|----------|--------|
| **User** | user1@example.com | password123 | 1,245 |
| **User** | user2@example.com | password123 | 850 |
| **Recycler** | recycler1@example.com | password123 | - |
| **Admin** | admin@ecocycle.com | admin123 | - |

---

### **Features to Test:**

1. **Login/Register:**
   - Go to http://localhost:3000/login
   - Try logging in with any test account above

2. **User Dashboard:**
   - View your points and stats
   - See environmental impact

3. **Schedule Pickup:**
   - Click on "Schedule Pickup" or go to `/dashboard/pickup`
   - Fill out the form
   - Submit and see confirmation

4. **AI Image Classification:**
   - Click on "AI Classifier" or go to `/dashboard/upload`
   - Upload an image
   - See AI analysis results

5. **Rewards:**
   - View available vouchers
   - Redeem rewards (if you have enough points)

6. **Admin Dashboard:**
   - Login with admin account
   - Go to `/dashboard/admin`
   - View platform statistics

---

## 5. Common Issues & Solutions

### **Issue 1: "Docker is not running"**
**Solution:**
1. Open Docker Desktop
2. Wait for it to fully start (green icon)
3. Try running `docker-compose up -d` again

---

### **Issue 2: "Port 3000 is already in use"**
**Solution:**
```bash
# Stop any process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

---

### **Issue 3: "Cannot connect to backend"**
**Solution:**
1. Check if backend is running:
   ```bash
   docker-compose ps
   ```
2. Check backend logs:
   ```bash
   docker-compose logs backend
   ```
3. Restart backend:
   ```bash
   docker-compose restart backend
   ```

---

### **Issue 4: "Login not working / 401 Unauthorized"**
**Solution:**
1. Make sure database is seeded:
   ```bash
   docker exec ecocycle-backend python seed_data.py
   ```
2. Clear browser cache and cookies
3. Restart both frontend and backend:
   ```bash
   docker-compose restart frontend backend
   ```

---

### **Issue 5: "Module not found" errors in frontend**
**Solution:**
```bash
# Rebuild frontend with fresh install
docker-compose down
docker-compose build frontend --no-cache
docker-compose up -d
```

---

### **Issue 6: "Database connection error"**
**Solution:**
1. Wait for PostgreSQL to be fully ready (30 seconds after starting)
2. Check PostgreSQL logs:
   ```bash
   docker-compose logs postgres
   ```
3. Restart PostgreSQL:
   ```bash
   docker-compose restart postgres
   ```

---

## 6. Stopping the Project

### **Using Docker:**

```bash
# Stop all services (keeps data)
docker-compose stop

# Stop and remove containers (keeps data)
docker-compose down

# Stop and remove everything including data (clean slate)
docker-compose down -v
```

---

### **Manual Setup:**

1. Press `Ctrl+C` in each terminal window (frontend and backend)
2. Deactivate Python virtual environment:
   ```bash
   deactivate
   ```

---

## 📁 **Project Structure**

```
E waste/
├── backend/              # Python FastAPI backend
│   ├── main.py          # Entry point
│   ├── auth.py          # Authentication logic
│   ├── models/          # Database models
│   ├── routes/          # API endpoints
│   ├── schemas/         # Pydantic schemas
│   └── seed_data.py     # Test data seeder
├── frontend/            # Next.js frontend
│   ├── app/             # Pages and components
│   │   ├── dashboard/   # Dashboard pages
│   │   ├── login/       # Login page
│   │   ├── register/    # Register page
│   │   └── components/  # Reusable components
│   └── lib/             # API client
├── docker-compose.yml   # Docker configuration
└── START_PROJECT.bat    # Quick start script
```

---

## 🔗 **Important URLs**

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:3000 |
| **Backend API** | http://localhost:8000 |
| **API Docs** | http://localhost:8000/docs |
| **Database** | localhost:5432 |
| **Redis** | localhost:6379 |

---

## 🎯 **Next Steps After Running**

1. ✅ Login with a test account
2. ✅ Explore the dashboard
3. ✅ Schedule a pickup
4. ✅ Try AI image classification
5. ✅ Redeem rewards
6. ✅ Login as admin and view analytics

---

## 📞 **Need Help?**

If you encounter any issues:

1. **Check the logs:**
   ```bash
   docker-compose logs frontend
   docker-compose logs backend
   ```

2. **Restart everything:**
   ```bash
   docker-compose restart
   ```

3. **Clean start:**
   ```bash
   docker-compose down -v
   docker-compose up -d --build
   ```

---

## 🎉 **That's It!**

You now know how to:
- ✅ Start the project (Docker or manual)
- ✅ Test all features
- ✅ Troubleshoot common issues
- ✅ Stop the project

**Enjoy using EcoCycle! ♻️**

