# 🐳 Docker Installation & Running EcoCycle

## Step 1: Install Docker Desktop

### Download & Install

1. ✅ **Download page is now open in your browser**
2. Click the **"Download for Windows"** button
3. Wait for `Docker Desktop Installer.exe` to download
4. Run the installer (double-click the downloaded file)

### Installation Steps

1. Click **"OK"** to accept the configuration
2. Wait for installation to complete (2-5 minutes)
3. Click **"Close and restart"** when prompted
4. **IMPORTANT: Restart your computer** after installation

### After Restart

1. Docker Desktop will start automatically
2. Accept the service agreement if prompted
3. You may need to enable WSL 2 (Windows will guide you)
4. Wait for Docker to show "Docker Desktop is running"

## Step 2: Verify Docker Installation

Open PowerShell and run:

```powershell
docker --version
docker-compose --version
```

You should see version numbers for both commands.

## Step 3: Run EcoCycle with Docker

Once Docker is installed and running:

### Option A: Quick Start (Recommended)

```powershell
cd "C:\Users\777an\Desktop\e waste"
docker-compose up -d --build
```

This will:
- ✅ Build all containers (Backend, Frontend, AI Services, Database, Redis)
- ✅ Start all services
- ✅ Set up the network

### Option B: Step by Step

```powershell
# Navigate to project
cd "C:\Users\777an\Desktop\e waste"

# Build containers
docker-compose build

# Start services in detached mode
docker-compose up -d

# Check if services are running
docker-compose ps
```

## Step 4: Access the Application

After starting with Docker, access these URLs:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **AI Image**: http://localhost:8001
- **AI Route**: http://localhost:8002
- **AI Analytics**: http://localhost:8003

## Step 5: Useful Docker Commands

### Check Running Containers
```powershell
docker-compose ps
```

### View Logs
```powershell
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Stop Services
```powershell
docker-compose down
```

### Restart Services
```powershell
docker-compose restart
```

### Rebuild After Changes
```powershell
docker-compose up -d --build
```

### Remove Everything (Fresh Start)
```powershell
docker-compose down -v
docker-compose up -d --build
```

## Troubleshooting

### Docker Desktop Not Starting
- Make sure virtualization is enabled in BIOS
- Check if WSL 2 is installed
- Try restarting Docker Desktop

### Port Already in Use
```powershell
# Stop all containers
docker-compose down

# Or stop specific services running outside Docker
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Container Build Fails
```powershell
# Clean Docker cache
docker system prune -a

# Rebuild
docker-compose build --no-cache
docker-compose up -d
```

### Can't Connect to Services
- Wait 30 seconds after starting for all services to initialize
- Check if all containers are running: `docker-compose ps`
- Check logs: `docker-compose logs -f`

## What Docker Does

Docker will automatically:
- ✅ Install Python dependencies
- ✅ Install Node.js dependencies
- ✅ Set up PostgreSQL database
- ✅ Set up Redis cache
- ✅ Configure networking between services
- ✅ Start all services in correct order
- ✅ Handle port mapping

## Benefits of Docker

- ✅ **No manual setup needed** - Everything configured automatically
- ✅ **Isolated environment** - No conflicts with your system
- ✅ **One command deployment** - `docker-compose up`
- ✅ **Easy cleanup** - `docker-compose down`
- ✅ **Works everywhere** - Same on all systems

## After Docker is Running

Once you see all services are up:

```powershell
docker-compose ps
```

Should show:
```
NAME                    STATUS
ecocycle-backend        Up
ecocycle-frontend       Up
ecocycle-postgres       Up (healthy)
ecocycle-redis          Up (healthy)
ecocycle-ai-image       Up
ecocycle-ai-route       Up
ecocycle-ai-analytics   Up
```

Then open your browser:
- http://localhost:3000 - Full application
- http://localhost:8000/docs - API documentation

## Need Help?

If Docker installation fails or you have issues:
1. Make sure Windows is up to date
2. Enable virtualization in BIOS
3. Install WSL 2: `wsl --install`
4. Restart your computer
5. Try Docker installation again

---

**Note**: Docker installation requires a computer restart. After restart, come back to this folder and run:

```powershell
cd "C:\Users\777an\Desktop\e waste"
docker-compose up -d --build
```

That's it! 🎉

