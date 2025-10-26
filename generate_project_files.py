"""
Auto-generate all EcoCycle project files
Run this script to create the complete project structure
"""
import os
from pathlib import Path

# Get the script's directory
BASE_DIR = Path(__file__).parent

print("🌍 Generating EcoCycle Project Files...")
print(f"📁 Base directory: {BASE_DIR}")

# Backend files to create
backend_files = {
    "backend/config.py": '''"""Configuration management for EcoCycle backend"""
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "EcoCycle API"
    VERSION: str = "1.0.0"
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/ecocycle"
    SECRET_KEY: str = "dev-secret-key"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REDIS_URL: str = "redis://localhost:6379/0"
    
    class Config:
        env_file = ".env"

settings = Settings()
''',
    "backend/database.py": '''"""Database connection"""
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from config import settings

engine = create_engine(settings.DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
''',
    "backend/main.py": '''"""FastAPI Application"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="EcoCycle API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Welcome to EcoCycle API", "status": "operational"}

@app.get("/health")
def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
''',
    "backend/models/__init__.py": '# Models package',
    "backend/routes/__init__.py": '# Routes package',
    "backend/schemas/__init__.py": '# Schemas package',
    "backend/services/__init__.py": '# Services package',
}

# Frontend files
frontend_files = {
    "frontend/package.json": '''{
  "name": "ecocycle-frontend",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "14.1.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "typescript": "5.3.3",
    "@types/react": "18.2.48",
    "@types/node": "20.11.5",
    "tailwindcss": "3.4.1"
  }
}''',
    "frontend/next.config.js": '''module.exports = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  },
}''',
    "frontend/tsconfig.json": '''{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler",
    "paths": {
      "@/*": ["./*"]
    }
  }
}''',
    "frontend/.env.local.example": '''NEXT_PUBLIC_API_URL=http://localhost:8000''',
    "frontend/app/page.tsx": '''export default function Home() {
  return (
    <main className="min-h-screen p-24">
      <h1 className="text-4xl font-bold">Welcome to EcoCycle</h1>
      <p className="mt-4">AI-Powered E-Waste Recycling Platform</p>
    </main>
  )
}''',
    "frontend/app/layout.tsx": '''import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}''',
    "frontend/app/globals.css": '''@tailwindcss base;
@tailwindcss components;
@tailwindcss utilities;''',
}

# AI Services
ai_files = {
    "ai_services/image_classification/main.py": '''from fastapi import FastAPI
app = FastAPI(title="Image Classification Service")

@app.get("/")
def root():
    return {"service": "Image Classification", "status": "operational"}

@app.get("/health")
def health():
    return {"status": "healthy"}
''',
    "ai_services/image_classification/requirements.txt": '''fastapi==0.109.0
uvicorn==0.27.0''',
    "ai_services/image_classification/Dockerfile": '''FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8001
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8001"]''',
    
    "ai_services/route_optimization/main.py": '''from fastapi import FastAPI
app = FastAPI(title="Route Optimization Service")

@app.get("/")
def root():
    return {"service": "Route Optimization", "status": "operational"}

@app.get("/health")
def health():
    return {"status": "healthy"}
''',
    "ai_services/route_optimization/requirements.txt": '''fastapi==0.109.0
uvicorn==0.27.0''',
    "ai_services/route_optimization/Dockerfile": '''FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8002
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8002"]''',
    
    "ai_services/analytics/main.py": '''from fastapi import FastAPI
app = FastAPI(title="Analytics Service")

@app.get("/")
def root():
    return {"service": "Analytics", "status": "operational"}

@app.get("/health")
def health():
    return {"status": "healthy"}
''',
    "ai_services/analytics/requirements.txt": '''fastapi==0.109.0
uvicorn==0.27.0''',
    "ai_services/analytics/Dockerfile": '''FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8003
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8003"]''',
}

# Combine all files
all_files = {**backend_files, **frontend_files, **ai_files}

# Create files
created_count = 0
for filepath, content in all_files.items():
    full_path = BASE_DIR / filepath
    full_path.parent.mkdir(parents=True, exist_ok=True)
    full_path.write_text(content, encoding='utf-8')
    created_count += 1
    print(f"✅ Created: {filepath}")

print(f"\n🎉 Successfully created {created_count} files!")
print(f"\n📚 Next steps:")
print(f"1. cd '{BASE_DIR}'")
print(f"2. docker-compose up -d")
print(f"3. Open http://localhost:3000")


