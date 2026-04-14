from app.graph import GraphStore
from app.models import Edge, Node


def make_store() -> GraphStore:
    store = GraphStore()
    for node_id, x, y in [("A", 0, 0), ("B", 1, 1), ("C", 2, 2)]:
        store.add_node(Node(id=node_id, name=node_id, x=x, y=y))
    store.add_edge(Edge(from_node="A", to_node="B", distance=2, time=3, cost=5))
    store.add_edge(Edge(from_node="B", to_node="C", distance=2, time=1, cost=1))
    store.add_edge(Edge(from_node="A", to_node="C", distance=10, time=10, cost=10))
    return store


def test_route_optimized_by_distance() -> None:
    store = make_store()
    result = store.route("A", "C", "distance")
    assert result.path == ["A", "B", "C"]
    assert result.total_distance == 4.0


def test_remove_node_cascades_edges() -> None:
    store = make_store()
    store.remove_node("B")
    assert len(store.list_edges()) == 1
