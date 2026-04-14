from __future__ import annotations

from dataclasses import dataclass
from heapq import heappop, heappush
from math import inf
from typing import Dict, Tuple


@dataclass
class DijkstraResult:
    distances: dict[str, float]
    previous: dict[str, str | None]


def shortest_paths(adjacency: dict[str, dict[str, dict[str, float]]], source: str, weight: str) -> DijkstraResult:
    if source not in adjacency:
        raise ValueError(f"Unknown source node: {source}")

    distances: Dict[str, float] = {node_id: inf for node_id in adjacency}
    previous: Dict[str, str | None] = {node_id: None for node_id in adjacency}
    distances[source] = 0.0

    heap: list[Tuple[float, str]] = [(0.0, source)]

    while heap:
        current_distance, current_node = heappop(heap)

        if current_distance > distances[current_node]:
            continue

        for neighbor, attrs in adjacency[current_node].items():
            edge_weight = attrs[weight]
            candidate = current_distance + edge_weight

            if candidate < distances[neighbor]:
                distances[neighbor] = candidate
                previous[neighbor] = current_node
                heappush(heap, (candidate, neighbor))

    return DijkstraResult(distances=distances, previous=previous)


def reconstruct_path(previous: dict[str, str | None], source: str, destination: str) -> list[str]:
    if source == destination:
        return [source]

    path: list[str] = []
    current: str | None = destination

    while current is not None:
        path.append(current)
        if current == source:
            break
        current = previous[current]

    if not path or path[-1] != source:
        raise ValueError(f"No path found from {source} to {destination}")

    return list(reversed(path))
