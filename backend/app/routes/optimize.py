from fastapi import APIRouter, HTTPException

from ..graph import GraphStore
from ..models import GraphSnapshot, RouteRequest, RouteResponse


def build_router(store: GraphStore) -> APIRouter:
    router = APIRouter(tags=["optimize"])

    @router.post("/route", response_model=RouteResponse)
    def find_route(payload: RouteRequest) -> RouteResponse:
        try:
            return store.route(payload.source, payload.destination, payload.weight)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

    @router.get("/graph", response_model=GraphSnapshot)
    def get_graph() -> GraphSnapshot:
        return store.snapshot()

    @router.post("/seed", response_model=GraphSnapshot)
    def seed_graph() -> GraphSnapshot:
        return store.seed_sample()

    return router
