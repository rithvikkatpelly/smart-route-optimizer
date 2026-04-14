import React, { useEffect, useState } from "react";
import GraphCanvas from "./components/GraphCanvas.jsx";
import RouteForm from "./components/RouteForm.jsx";
import { api } from "./api/client.js";

const pageStyle = {
  padding: 24,
  maxWidth: 1200,
  margin: "0 auto",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "380px 1fr",
  gap: 20,
  alignItems: "start",
};

const panelStyle = {
  background: "white",
  borderRadius: 16,
  padding: 16,
  border: "1px solid #e5e7eb",
};

export default function App() {
  const [graph, setGraph] = useState({ nodes: [], edges: [] });
  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("Backend should be running on localhost:8000.");

  async function refreshGraph() {
    const data = await api.graph();
    setGraph({ nodes: data.nodes, edges: data.edges });
  }

  useEffect(() => {
    refreshGraph().catch(() => {
      setMessage("Could not reach backend. Start FastAPI on http://localhost:8000.");
    });
  }, []);

  async function wrap(action, successMessage) {
    try {
      setLoading(true);
      setMessage("");
      await action();
      if (successMessage) setMessage(successMessage);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  function onAddNode(payload) {
    return wrap(async () => {
      await api.addNode(payload);
      await refreshGraph();
    }, `Added node ${payload.id}`);
  }

  function onAddEdge(payload) {
    return wrap(async () => {
      await api.addEdge(payload);
      await refreshGraph();
    }, `Added edge ${payload.from_node} → ${payload.to_node}`);
  }

  function onRoute(payload) {
    return wrap(async () => {
      const result = await api.route(payload);
      setRoute(result);
    }, "Route computed");
  }

  function onSeed() {
    return wrap(async () => {
      const data = await api.seed();
      setGraph({ nodes: data.nodes, edges: data.edges });
      setRoute(null);
    }, "Loaded sample graph");
  }

  return (
    <div style={pageStyle}>
      <h1>Smart Route & Optimization Engine</h1>
      <p style={{ marginTop: -8, color: "#4b5563" }}>
        Days 1–5 build: graph setup, Dijkstra backend, and simple React visualization.
      </p>

      <div style={gridStyle}>
        <RouteForm
          nodes={graph.nodes}
          onAddNode={onAddNode}
          onAddEdge={onAddEdge}
          onRoute={onRoute}
          onSeed={onSeed}
          loading={loading}
        />

        <div style={{ display: "grid", gap: 16 }}>
          <div style={panelStyle}>
            <h3>Graph View</h3>
            <GraphCanvas nodes={graph.nodes} edges={graph.edges} route={route} />
          </div>

          <div style={panelStyle}>
            <h3>Status</h3>
            <p>{message}</p>
            {route && (
              <div>
                <p><strong>Path:</strong> {route.path.join(" → ")}</p>
                <p><strong>Distance:</strong> {route.total_distance}</p>
                <p><strong>Time:</strong> {route.total_time}</p>
                <p><strong>Cost:</strong> {route.total_cost}</p>
                <p><strong>Optimized by:</strong> {route.optimized_by}</p>
              </div>
            )}
          </div>

          <div style={panelStyle}>
            <h3>Current Graph Data</h3>
            <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>
              {JSON.stringify(graph, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
