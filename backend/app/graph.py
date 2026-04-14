from __future__ import annotations

from dataclasses import dataclass
from math import inf
from typing import Dict

from .algorithms.dijkstra import reconstruct_path, shortest_paths
from .models import Edge, GraphSnapshot, Node, RouteResponse


@dataclass
class EdgeWeights:
    distance: float
    time: float
    cost: float


class GraphStore:
    def __init__(self) -> None:
        self.nodes: dict[str, Node] = {}
        self.adjacency: dict[str, dict[str, dict[str, float]]] = {}

    def add_node(self, node: Node) -> None:
        if node.id in self.nodes:
            raise ValueError(f"Node '{node.id}' already exists")
        self.nodes[node.id] = node
        self.adjacency[node.id] = {}

    def remove_node(self, node_id: str) -> None:
        if node_id not in self.nodes:
            raise ValueError(f"Node '{node_id}' does not exist")
        del self.nodes[node_id]
        del self.adjacency[node_id]
        for source in self.adjacency:
            self.adjacency[source].pop(node_id, None)

    def add_edge(self, edge: Edge) -> None:
        if edge.from_node not in self.nodes or edge.to_node not in self.nodes:
            raise ValueError("Both nodes must exist before adding an edge")

        self.adjacency[edge.from_node][edge.to_node] = {
            "distance": edge.distance,
            "time": edge.time,
            "cost": edge.cost,
        }

    def remove_edge(self, from_node: str, to_node: str) -> None:
        if from_node not in self.adjacency or to_node not in self.adjacency[from_node]:
            raise ValueError(f"Edge '{from_node}' -> '{to_node}' does not exist")
        del self.adjacency[from_node][to_node]

    def list_edges(self) -> list[Edge]:
        edges: list[Edge] = []
        for source, neighbors in self.adjacency.items():
            for target, attrs in neighbors.items():
                edges.append(
                    Edge(
                        from_node=source,
                        to_node=target,
                        distance=attrs["distance"],
                        time=attrs["time"],
                        cost=attrs["cost"],
                    )
                )
        return edges

    def snapshot(self) -> GraphSnapshot:
        return GraphSnapshot(nodes=list(self.nodes.values()), edges=self.list_edges())

    def route(self, source: str, destination: str, weight: str) -> RouteResponse:
        if source not in self.nodes or destination not in self.nodes:
            raise ValueError("Source and destination must both exist")

        result = shortest_paths(self.adjacency, source, weight)
        if result.distances[destination] == inf:
            raise ValueError(f"No path found from {source} to {destination}")

        path = reconstruct_path(result.previous, source, destination)

        total_distance = 0.0
        total_time = 0.0
        total_cost = 0.0
        for a, b in zip(path, path[1:]):
            attrs = self.adjacency[a][b]
            total_distance += attrs["distance"]
            total_time += attrs["time"]
            total_cost += attrs["cost"]

        return RouteResponse(
            path=path,
            total_distance=round(total_distance, 2),
            total_time=round(total_time, 2),
            total_cost=round(total_cost, 2),
            optimized_by=weight,  # type: ignore[arg-type]
        )

    def seed_sample(self) -> GraphSnapshot:
        self.nodes.clear()
        self.adjacency.clear()

        sample_nodes = [
            Node(id="A", name="A", x=100, y=120),
            Node(id="B", name="B", x=260, y=80),
            Node(id="C", name="C", x=220, y=220),
            Node(id="D", name="D", x=420, y=150),
        ]
        for node in sample_nodes:
            self.add_node(node)

        sample_edges = [
            Edge(from_node="A", to_node="B", distance=4, time=6, cost=2),
            Edge(from_node="A", to_node="C", distance=3, time=5, cost=1),
            Edge(from_node="C", to_node="B", distance=2, time=2, cost=1),
            Edge(from_node="B", to_node="D", distance=5, time=7, cost=2),
            Edge(from_node="C", to_node="D", distance=6, time=4, cost=3),
        ]
        for edge in sample_edges:
            self.add_edge(edge)

        return self.snapshot()
