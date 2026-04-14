import React, { useMemo, useState } from "react";

const cardStyle = {
  background: "white",
  borderRadius: 16,
  padding: 16,
  border: "1px solid #e5e7eb",
};

const fieldStyle = {
  display: "grid",
  gap: 8,
  marginBottom: 12,
};

function NumberInput({ label, value, onChange }) {
  return (
    <label style={fieldStyle}>
      <span>{label}</span>
      <input type="number" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

export default function RouteForm({ nodes, onAddNode, onAddEdge, onRoute, onSeed, loading }) {
  const [nodeForm, setNodeForm] = useState({ id: "", name: "", x: 120, y: 120 });
  const [edgeForm, setEdgeForm] = useState({
    from_node: "",
    to_node: "",
    distance: 1,
    time: 1,
    cost: 1,
  });
  const [routeForm, setRouteForm] = useState({
    source: "",
    destination: "",
    weight: "distance",
  });

  const nodeIds = useMemo(() => nodes.map((n) => n.id), [nodes]);

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={cardStyle}>
        <h3>Add Node</h3>
        <label style={fieldStyle}>
          <span>ID</span>
          <input value={nodeForm.id} onChange={(e) => setNodeForm({ ...nodeForm, id: e.target.value })} />
        </label>
        <label style={fieldStyle}>
          <span>Name</span>
          <input value={nodeForm.name} onChange={(e) => setNodeForm({ ...nodeForm, name: e.target.value })} />
        </label>
        <NumberInput label="X position" value={nodeForm.x} onChange={(v) => setNodeForm({ ...nodeForm, x: Number(v) })} />
        <NumberInput label="Y position" value={nodeForm.y} onChange={(v) => setNodeForm({ ...nodeForm, y: Number(v) })} />
        <button onClick={() => onAddNode(nodeForm)} disabled={loading}>Add Node</button>
      </div>

      <div style={cardStyle}>
        <h3>Add Edge</h3>
        <label style={fieldStyle}>
          <span>From</span>
          <select value={edgeForm.from_node} onChange={(e) => setEdgeForm({ ...edgeForm, from_node: e.target.value })}>
            <option value="">Select node</option>
            {nodeIds.map((id) => <option key={id} value={id}>{id}</option>)}
          </select>
        </label>
        <label style={fieldStyle}>
          <span>To</span>
          <select value={edgeForm.to_node} onChange={(e) => setEdgeForm({ ...edgeForm, to_node: e.target.value })}>
            <option value="">Select node</option>
            {nodeIds.map((id) => <option key={id} value={id}>{id}</option>)}
          </select>
        </label>
        <NumberInput label="Distance" value={edgeForm.distance} onChange={(v) => setEdgeForm({ ...edgeForm, distance: Number(v) })} />
        <NumberInput label="Time" value={edgeForm.time} onChange={(v) => setEdgeForm({ ...edgeForm, time: Number(v) })} />
        <NumberInput label="Cost" value={edgeForm.cost} onChange={(v) => setEdgeForm({ ...edgeForm, cost: Number(v) })} />
        <button onClick={() => onAddEdge(edgeForm)} disabled={loading}>Add Edge</button>
      </div>

      <div style={cardStyle}>
        <h3>Find Route</h3>
        <label style={fieldStyle}>
          <span>Source</span>
          <select value={routeForm.source} onChange={(e) => setRouteForm({ ...routeForm, source: e.target.value })}>
            <option value="">Select node</option>
            {nodeIds.map((id) => <option key={id} value={id}>{id}</option>)}
          </select>
        </label>
        <label style={fieldStyle}>
          <span>Destination</span>
          <select value={routeForm.destination} onChange={(e) => setRouteForm({ ...routeForm, destination: e.target.value })}>
            <option value="">Select node</option>
            {nodeIds.map((id) => <option key={id} value={id}>{id}</option>)}
          </select>
        </label>
        <label style={fieldStyle}>
          <span>Optimize by</span>
          <select value={routeForm.weight} onChange={(e) => setRouteForm({ ...routeForm, weight: e.target.value })}>
            <option value="distance">distance</option>
            <option value="time">time</option>
            <option value="cost">cost</option>
          </select>
        </label>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => onRoute(routeForm)} disabled={loading}>Find Route</button>
          <button onClick={onSeed} disabled={loading}>Load Sample Graph</button>
        </div>
      </div>
    </div>
  );
}
