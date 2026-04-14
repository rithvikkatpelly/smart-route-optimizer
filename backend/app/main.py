from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .graph import GraphStore
from .routes import edges, nodes, optimize

app = FastAPI(title="Smart Route Optimizer API", version="0.1.0")
store = GraphStore()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


app.include_router(nodes.build_router(store))
app.include_router(edges.build_router(store))
app.include_router(optimize.build_router(store))
