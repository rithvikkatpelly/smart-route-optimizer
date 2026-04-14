from fastapi import APIRouter, HTTPException

from ..graph import GraphStore
from ..models import DeleteEdgeRequest, Edge, EdgeCreate


def build_router(store: GraphStore) -> APIRouter:
    router = APIRouter(prefix="/edges", tags=["edges"])

    @router.post("", response_model=Edge, status_code=201)
    def create_edge(payload: EdgeCreate) -> Edge:
        edge = Edge(**payload.model_dump())
        try:
            store.add_edge(edge)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        return edge

    @router.delete("", status_code=204)
    def delete_edge(payload: DeleteEdgeRequest) -> None:
        try:
            store.remove_edge(payload.from_node, payload.to_node)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc

    return router
