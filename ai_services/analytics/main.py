from fastapi import FastAPI
app = FastAPI(title="Analytics Service")

@app.get("/")
def root():
    return {"service": "Analytics", "status": "operational"}

@app.get("/health")
def health():
    return {"status": "healthy"}
