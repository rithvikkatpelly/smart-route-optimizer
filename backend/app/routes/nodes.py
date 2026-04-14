from fastapi import APIRouter, HTTPException

from ..graph import GraphStore
from ..models import Node, NodeCreate


def build_router(store: GraphStore) -> APIRouter:
    router = APIRouter(prefix="/nodes", tags=["nodes"])

    @router.post("", response_model=Node, status_code=201)
    def create_node(payload: NodeCreate) -> Node:
        node = Node(**payload.model_dump())
        try:
            store.add_node(node)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        return node

    @router.delete("/{node_id}", status_code=204)
    def delete_node(node_id: str) -> None:
        try:
            store.remove_node(node_id)
        except ValueError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc

    return router
