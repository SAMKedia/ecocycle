# 🚀 EcoCycle - Deployment Guide

## 📋 **Table of Contents**
1. [Quick Deployment (Free & Easy)](#quick-deployment-free--easy)
2. [Vercel + Railway (Recommended)](#option-1-vercel--railway-recommended)
3. [Docker on VPS](#option-2-docker-on-vps)
4. [AWS/Google Cloud/Azure](#option-3-awsgoogle-cloudazure)
5. [Environment Variables Setup](#environment-variables-setup)
6. [Post-Deployment Checklist](#post-deployment-checklist)

---

## 🎯 **Quick Deployment (Free & Easy)**

### **Best Free Combination:**
- **Frontend**: Vercel (Free tier, amazing for Next.js)
- **Backend**: Railway or Render (Free tier with PostgreSQL included)
- **Database**: Included with Railway/Render
- **Total Cost**: $0/month for testing and demos!

---

## ⭐ **Option 1: Vercel + Railway (Recommended)**

### **Why This Option?**
✅ Completely FREE for demos and hackathons  
✅ Automatic deployments from Git  
✅ HTTPS included  
✅ Database included  
✅ Easy setup (15-20 minutes)  

---

## **Step 1: Deploy Backend on Railway**

### **1.1 Create Railway Account**
1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project"

### **1.2 Deploy from GitHub**

**Option A: Deploy from this project**
1. Push your code to GitHub:
   ```bash
   cd "C:\Users\777an\Desktop\E waste"
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/ecocycle.git
   git push -u origin main
   ```

2. In Railway:
   - Click "Deploy from GitHub repo"
   - Select your repository
   - Select the `backend` folder

**Option B: Quick Deploy (No GitHub needed)**
1. In Railway, click "New Project" → "Empty Project"
2. Add a service → Deploy from local directory
3. Upload your `backend` folder

### **1.3 Add PostgreSQL Database**
1. In your Railway project, click "+ New"
2. Select "Database" → "PostgreSQL"
3. Railway will automatically create database and set `DATABASE_URL`

### **1.4 Set Environment Variables**
1. Click on your backend service
2. Go to "Variables" tab
3. Add these variables:

```env
DATABASE_URL=${POSTGRES_URL}  # Auto-set by Railway
SECRET_KEY=your-super-secret-key-change-this-in-production-12345
REDIS_URL=redis://localhost:6379  # Optional for now
CORS_ORIGINS=https://your-frontend-url.vercel.app
```

### **1.5 Add Start Command**
1. In "Settings" → "Deploy"
2. Set Start Command:
   ```bash
   pip install -r requirements.txt && python seed_data.py && python main.py
   ```

### **1.6 Get Your Backend URL**
1. Go to "Settings" → "Networking"
2. Click "Generate Domain"
3. Copy the URL (e.g., `https://ecocycle-backend-production.up.railway.app`)

---

## **Step 2: Deploy Frontend on Vercel**

### **2.1 Create Vercel Account**
1. Go to https://vercel.com
2. Sign up with GitHub

### **2.2 Deploy Frontend**

1. Click "Add New Project"
2. Import your GitHub repository
3. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

### **2.3 Set Environment Variables**
1. Go to "Settings" → "Environment Variables"
2. Add:
   ```env
   NEXT_PUBLIC_API_URL=https://your-backend-url.up.railway.app
   ```

### **2.4 Deploy**
1. Click "Deploy"
2. Wait 2-3 minutes
3. Your site will be live at `https://your-project.vercel.app`

---

## **Step 3: Update CORS in Backend**

### **On Railway:**
1. Go to your backend service
2. Update `CORS_ORIGINS` environment variable:
   ```
   https://your-project.vercel.app
   ```
3. Redeploy the service

### **In Code (Alternative):**
Update `backend/main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Local development
        "https://your-project.vercel.app",  # Production
        "https://*.vercel.app",  # All Vercel preview deployments
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## 🐳 **Option 2: Docker on VPS**

### **Providers:**
- DigitalOcean ($4-6/month)
- Linode ($5/month)
- Vultr ($5/month)
- AWS EC2 (Free tier for 1 year)

### **Step 1: Setup VPS**

1. **Create a VPS instance**
   - Ubuntu 22.04 LTS
   - At least 2GB RAM
   - 2 CPU cores

2. **Connect via SSH**
   ```bash
   ssh root@your-vps-ip
   ```

3. **Install Docker**
   ```bash
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh
   
   # Install Docker Compose
   apt install docker-compose -y
   ```

### **Step 2: Deploy Your Project**

1. **Copy project to VPS**
   ```bash
   # On your local machine
   scp -r "C:\Users\777an\Desktop\E waste" root@your-vps-ip:/root/ecocycle
   ```

2. **On the VPS, create environment file**
   ```bash
   cd /root/ecocycle
   
   # Create .env file
   cat > .env << EOF
   DATABASE_URL=postgresql://user:password@postgres:5432/ecocycle
   SECRET_KEY=your-super-secret-production-key-change-this
   REDIS_URL=redis://redis:6379
   NEXT_PUBLIC_API_URL=http://your-vps-ip:8000
   EOF
   ```

3. **Update docker-compose.yml for production**
   ```bash
   nano docker-compose.yml
   ```
   
   Add these changes:
   ```yaml
   services:
     frontend:
       ports:
         - "80:3000"  # Changed from 3000:3000
       environment:
         - NEXT_PUBLIC_API_URL=http://your-vps-ip:8000
   
     backend:
       ports:
         - "8000:8000"
       environment:
         - DATABASE_URL=postgresql://user:password@postgres:5432/ecocycle
         - SECRET_KEY=${SECRET_KEY}
   ```

4. **Start everything**
   ```bash
   docker-compose up -d --build
   
   # Seed database
   docker exec ecocycle-backend python seed_data.py
   ```

5. **Access your app**
   - Frontend: `http://your-vps-ip`
   - Backend: `http://your-vps-ip:8000`

### **Step 3: Setup Domain (Optional)**

1. **Point domain to VPS IP**
   - Add A record: `@ → your-vps-ip`
   - Add A record: `api → your-vps-ip`

2. **Install Nginx**
   ```bash
   apt install nginx -y
   ```

3. **Configure Nginx**
   ```bash
   nano /etc/nginx/sites-available/ecocycle
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   
   server {
       listen 80;
       server_name api.your-domain.com;
       
       location / {
           proxy_pass http://localhost:8000;
           proxy_http_version 1.1;
           proxy_set_header Host $host;
       }
   }
   ```

4. **Enable site**
   ```bash
   ln -s /etc/nginx/sites-available/ecocycle /etc/nginx/sites-enabled/
   nginx -t
   systemctl reload nginx
   ```

5. **Install SSL (HTTPS)**
   ```bash
   apt install certbot python3-certbot-nginx -y
   certbot --nginx -d your-domain.com -d api.your-domain.com
   ```

---

## ☁️ **Option 3: AWS/Google Cloud/Azure**

### **AWS Deployment**

1. **Deploy Backend on AWS Elastic Beanstalk**
   ```bash
   # Install EB CLI
   pip install awsebcli
   
   # Initialize
   cd backend
   eb init -p python-3.11 ecocycle-backend
   
   # Create environment
   eb create ecocycle-prod
   
   # Set environment variables
   eb setenv SECRET_KEY=your-secret DATABASE_URL=your-db-url
   
   # Deploy
   eb deploy
   ```

2. **Deploy Frontend on AWS Amplify**
   - Go to AWS Amplify Console
   - Connect your GitHub repo
   - Select `frontend` as root directory
   - Set `NEXT_PUBLIC_API_URL` environment variable
   - Deploy

3. **Setup RDS Database**
   - Create PostgreSQL RDS instance
   - Update `DATABASE_URL` in Elastic Beanstalk

### **Google Cloud Deployment**

1. **Deploy Backend on Cloud Run**
   ```bash
   # Build and push container
   gcloud builds submit --tag gcr.io/YOUR_PROJECT/ecocycle-backend backend/
   
   # Deploy
   gcloud run deploy ecocycle-backend \
     --image gcr.io/YOUR_PROJECT/ecocycle-backend \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated
   ```

2. **Deploy Frontend on Firebase Hosting**
   ```bash
   cd frontend
   npm run build
   firebase init hosting
   firebase deploy
   ```

---

## 🔧 **Environment Variables Setup**

### **Backend (.env)**
```env
# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname

# Security
SECRET_KEY=your-super-secret-production-key-min-32-chars

# Cache (Optional)
REDIS_URL=redis://host:6379

# CORS
CORS_ORIGINS=https://your-frontend-domain.com,https://*.vercel.app

# Email (Optional - for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# AWS S3 (Optional - for image uploads)
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_BUCKET_NAME=ecocycle-uploads
AWS_REGION=us-east-1
```

### **Frontend (.env.local)**
```env
# API URL (IMPORTANT!)
NEXT_PUBLIC_API_URL=https://your-backend-url.com

# Optional analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## ✅ **Post-Deployment Checklist**

### **1. Test Backend**
```bash
# Health check
curl https://your-backend-url.com/health

# API docs
https://your-backend-url.com/docs
```

### **2. Test Frontend**
- Visit your frontend URL
- Try logging in
- Schedule a pickup
- Check if API calls work

### **3. Seed Database (First Time Only)**
```bash
# Railway/Render
railway run python seed_data.py

# Docker VPS
docker exec ecocycle-backend python seed_data.py

# SSH directly
ssh root@your-vps
cd /path/to/backend
source venv/bin/activate
python seed_data.py
```

### **4. Setup Monitoring**
- Enable Railway/Render logs
- Setup error tracking (Sentry)
- Setup uptime monitoring (UptimeRobot)

### **5. Security**
- ✅ Change `SECRET_KEY` to a random 32+ character string
- ✅ Update `CORS_ORIGINS` to your actual domain
- ✅ Enable HTTPS
- ✅ Setup firewall rules
- ✅ Regular backups for database

---

## 🎯 **Quick Deployment Commands**

### **Update Frontend**
```bash
# Vercel (automatic on git push)
git add .
git commit -m "Update frontend"
git push

# Manual deploy
cd frontend
vercel --prod
```

### **Update Backend**
```bash
# Railway (automatic on git push)
git add .
git commit -m "Update backend"
git push

# Manual redeploy
railway up
```

### **Database Migrations**
```bash
# Railway
railway run alembic upgrade head

# Docker VPS
docker exec ecocycle-backend alembic upgrade head
```

---

## 📊 **Estimated Costs**

| Option | Frontend | Backend | Database | Total/Month |
|--------|----------|---------|----------|-------------|
| **Vercel + Railway** | Free | Free | Free | **$0** |
| **VPS + Docker** | Included | Included | Included | **$5-6** |
| **AWS (minimal)** | $5 | $10 | $15 | **$30** |
| **AWS (production)** | $15 | $50 | $50 | **$115** |

---

## 🎬 **Quick Start Deployment (10 Minutes)**

### **For Hackathon/Demo:**

1. **Push to GitHub** (2 min)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push
   ```

2. **Deploy Backend on Railway** (3 min)
   - Import GitHub repo
   - Add PostgreSQL
   - Set `SECRET_KEY`
   - Deploy

3. **Deploy Frontend on Vercel** (3 min)
   - Import GitHub repo
   - Set `NEXT_PUBLIC_API_URL`
   - Deploy

4. **Seed Database** (1 min)
   ```bash
   railway run python seed_data.py
   ```

5. **Test** (1 min)
   - Open frontend URL
   - Login with test account
   - Done! 🎉

---

## 🆘 **Common Deployment Issues**

### **Issue 1: "Cannot connect to backend"**
**Solution:**
- Check `NEXT_PUBLIC_API_URL` is set correctly
- Check CORS settings in backend
- Ensure backend is running

### **Issue 2: "Database connection failed"**
**Solution:**
- Verify `DATABASE_URL` is set
- Run migrations: `alembic upgrade head`
- Check database is running

### **Issue 3: "502 Bad Gateway"**
**Solution:**
- Check backend logs
- Ensure all dependencies are installed
- Verify port configuration

---

## 📞 **Support**

For deployment help:
1. Check service logs
2. Review environment variables
3. Test API endpoints directly
4. Check CORS configuration

---

## 🎉 **You're Live!**

Once deployed, share your links:
- 🌐 Frontend: `https://your-project.vercel.app`
- 🔌 Backend: `https://your-backend.up.railway.app`
- 📚 API Docs: `https://your-backend.up.railway.app/docs`

**Happy deploying! 🚀**

