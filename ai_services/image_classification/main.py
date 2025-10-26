from fastapi import FastAPI
app = FastAPI(title="Image Classification Service")

@app.get("/")
def root():
    return {"service": "Image Classification", "status": "operational"}

@app.get("/health")
def health():
    return {"status": "healthy"}
