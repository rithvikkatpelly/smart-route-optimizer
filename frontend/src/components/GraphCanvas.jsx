import React from "react";

const styles = {
  svg: {
    width: "100%",
    height: 360,
    background: "white",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: 700,
    fill: "#111827",
  },
};

function isRouteEdge(routePath, fromNode, toNode) {
  if (!routePath || routePath.length < 2) return false;
  for (let i = 0; i < routePath.length - 1; i += 1) {
    if (routePath[i] === fromNode && routePath[i + 1] === toNode) return true;
  }
  return false;
}

export default function GraphCanvas({ nodes, edges, route }) {
  const routePath = route?.path || [];

  return (
    <svg viewBox="0 0 520 360" style={styles.svg}>
      <defs>
        <marker
          id="arrow"
          markerWidth="10"
          markerHeight="10"
          refX="8"
          refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0,0 L0,6 L9,3 z" fill="#6b7280" />
        </marker>
        <marker
          id="route-arrow"
          markerWidth="10"
          markerHeight="10"
          refX="8"
          refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          <path d="M0,0 L0,6 L9,3 z" fill="#dc2626" />
        </marker>
      </defs>

      {edges.map((edge) => {
        const from = nodes.find((n) => n.id === edge.from_node);
        const to = nodes.find((n) => n.id === edge.to_node);
        if (!from || !to) return null;

        const highlight = isRouteEdge(routePath, edge.from_node, edge.to_node);
        return (
          <g key={`${edge.from_node}-${edge.to_node}`}>
            <line
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={highlight ? "#dc2626" : "#6b7280"}
              strokeWidth={highlight ? 4 : 2}
              markerEnd={`url(#${highlight ? "route-arrow" : "arrow"})`}
            />
            <text
              x={(from.x + to.x) / 2}
              y={(from.y + to.y) / 2 - 8}
              textAnchor="middle"
              style={{ fontSize: 12, fill: highlight ? "#dc2626" : "#374151" }}
            >
              d:{edge.distance} t:{edge.time} c:{edge.cost}
            </text>
          </g>
        );
      })}

      {nodes.map((node) => {
        const inRoute = routePath.includes(node.id);
        return (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r="18"
              fill={inRoute ? "#fee2e2" : "#dbeafe"}
              stroke={inRoute ? "#dc2626" : "#2563eb"}
              strokeWidth="3"
            />
            <text x={node.x} y={node.y + 4} textAnchor="middle" style={styles.label}>
              {node.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
