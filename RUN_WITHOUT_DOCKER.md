# 🚀 Running EcoCycle Without Docker

Since Docker is not installed, you can run the project locally using Python and Node.js.

## Prerequisites

You need to install:
1. **Python 3.11+** - Download from https://python.org
2. **Node.js 18+** - Download from https://nodejs.org
3. **PostgreSQL 15+** - Download from https://postgresql.org
4. **Redis** (Optional for full features)

## Quick Start (Simplified - No Database Required)

For a quick demo without database setup:

### 1. Run Backend (Terminal 1)

```powershell
cd "C:\Users\777an\Desktop\e waste\backend"

# Create virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\activate

# Install dependencies
pip install fastapi uvicorn pydantic

# Run backend
python main.py
```

Backend will be available at: **http://localhost:8000**

### 2. Run Frontend (Terminal 2)

```powershell
cd "C:\Users\777an\Desktop\e waste\frontend"

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will be available at: **http://localhost:3000**

### 3. Run AI Services (Optional - Terminal 3, 4, 5)

#### Image Classification:
```powershell
cd "C:\Users\777an\Desktop\e waste\ai_services\image_classification"
pip install fastapi uvicorn
python main.py
```
Available at: **http://localhost:8001**

#### Route Optimization:
```powershell
cd "C:\Users\777an\Desktop\e waste\ai_services\route_optimization"
pip install fastapi uvicorn
python main.py
```
Available at: **http://localhost:8002**

#### Analytics:
```powershell
cd "C:\Users\777an\Desktop\e waste\ai_services\analytics"
pip install fastapi uvicorn
python main.py
```
Available at: **http://localhost:8003**

## Full Setup With Database (Advanced)

For the complete experience with database:

### Step 1: Install PostgreSQL

1. Download PostgreSQL 15+ from https://www.postgresql.org/download/windows/
2. Install and remember your password
3. Create database:
   ```sql
   CREATE DATABASE ecocycle;
   ```

### Step 2: Configure Backend

Edit `backend/.env.example`, rename to `.env`:
```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/ecocycle
SECRET_KEY=your-secret-key-here
```

### Step 3: Install Backend Dependencies

```powershell
cd "C:\Users\777an\Desktop\e waste\backend"
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

### Step 4: Run Backend

```powershell
python main.py
```

### Step 5: Run Frontend

```powershell
cd "C:\Users\777an\Desktop\e waste\frontend"
npm install
npm run dev
```

## Testing the Application

1. **Backend API**: Open http://localhost:8000
   - You should see: `{"message":"Welcome to EcoCycle API","status":"operational"}`

2. **API Docs**: Open http://localhost:8000/docs
   - Interactive API documentation

3. **Frontend**: Open http://localhost:3000
   - You should see the EcoCycle welcome page

4. **Health Checks**:
   - Backend: http://localhost:8000/health
   - AI Image: http://localhost:8001/health
   - AI Route: http://localhost:8002/health
   - AI Analytics: http://localhost:8003/health

## Quick Test Commands

Open PowerShell and test:

```powershell
# Test Backend
Invoke-RestMethod -Uri "http://localhost:8000/health"

# Test Frontend (open in browser)
Start-Process "http://localhost:3000"
```

## Troubleshooting

### Port Already in Use

If you get "port already in use" error:
```powershell
# Find what's using port 8000
netstat -ano | findstr :8000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

### Python Not Found

Install Python from https://python.org and make sure to check "Add Python to PATH" during installation.

### Node/NPM Not Found

Install Node.js from https://nodejs.org - it includes npm.

## Project Structure

```
e waste/
├── backend/          ✅ FastAPI Backend (Port 8000)
├── frontend/         ✅ Next.js Frontend (Port 3000)
├── ai_services/      ✅ AI Services (Ports 8001-8003)
│   ├── image_classification/
│   ├── route_optimization/
│   └── analytics/
└── docker-compose.yml (for Docker users)
```

## Next Steps

1. ✅ Backend running on http://localhost:8000
2. ✅ Frontend running on http://localhost:3000
3. ✅ Test the API at http://localhost:8000/docs
4. ✅ Open the app at http://localhost:3000

## Need Full Features?

For the complete platform with all features (database, authentication, AI, etc.):

1. **Install Docker Desktop** from https://www.docker.com/products/docker-desktop
2. Restart your computer
3. Run: `docker-compose up -d`
4. Access at http://localhost:3000

---

**Project Created Successfully! ✅**

Your EcoCycle project is in: `C:\Users\777an\Desktop\e waste`

**Questions?** Check README.md or SETUP_GUIDE.md


