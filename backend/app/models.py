from typing import Literal, Optional
from pydantic import BaseModel, Field, field_validator


WeightKey = Literal["distance", "time", "cost"]


class NodeCreate(BaseModel):
    id: str = Field(..., min_length=1, max_length=50)
    name: str = Field(..., min_length=1, max_length=100)
    x: float
    y: float

    @field_validator("id")
    @classmethod
    def normalize_id(cls, value: str) -> str:
        return value.strip()


class Node(NodeCreate):
    pass


class EdgeCreate(BaseModel):
    from_node: str = Field(..., min_length=1)
    to_node: str = Field(..., min_length=1)
    distance: float = Field(..., gt=0)
    time: float = Field(..., gt=0)
    cost: float = Field(..., gt=0)


class Edge(BaseModel):
    from_node: str
    to_node: str
    distance: float
    time: float
    cost: float


class RouteRequest(BaseModel):
    source: str = Field(..., min_length=1)
    destination: str = Field(..., min_length=1)
    weight: WeightKey = "distance"


class RouteResponse(BaseModel):
    path: list[str]
    total_distance: float
    total_time: float
    total_cost: float
    optimized_by: WeightKey


class DeleteEdgeRequest(BaseModel):
    from_node: str
    to_node: str


class GraphSnapshot(BaseModel):
    nodes: list[Node]
    edges: list[Edge]
    route: Optional[RouteResponse] = None
