from fastapi import FastAPI
app = FastAPI(title="Route Optimization Service")

@app.get("/")
def root():
    return {"service": "Route Optimization", "status": "operational"}

@app.get("/health")
def health():
    return {"status": "healthy"}
