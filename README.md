# Smart Route & Optimization Engine (Days 1–5)

A full-stack starter project for a route optimization app based on weighted graphs.

## What is included
This version covers the plan through **Day 5**:
- repo structure and project scope
- backend graph engine
- Dijkstra shortest path
- path reconstruction
- FastAPI endpoints:
  - `GET /health`
  - `GET /graph`
  - `POST /nodes`
  - `DELETE /nodes/{node_id}`
  - `POST /edges`
  - `DELETE /edges`
  - `POST /route`
  - `POST /seed`
- basic React frontend MVP
- simple graph visualization with nodes, edges, and highlighted route
- forms to add nodes, add edges, and compute a route

## Tech stack
- Backend: Python + FastAPI
- Frontend: React + Vite
- Data: in-memory graph store

## Project structure
```text
smart-route-optimizer-days1-5/
  backend/
    app/
      algorithms/
        dijkstra.py
      routes/
        edges.py
        nodes.py
        optimize.py
      graph.py
      main.py
      models.py
    tests/
      test_graph.py
    requirements.txt
  frontend/
    src/
      api/
        client.js
      components/
        GraphCanvas.jsx
        RouteForm.jsx
      App.jsx
      main.jsx
    package.json
```

## Data model
### Node
```json
{
  "id": "A",
  "name": "Start",
  "x": 120,
  "y": 140
}
```

### Edge
```json
{
  "from_node": "A",
  "to_node": "B",
  "distance": 5,
  "time": 8,
  "cost": 2
}
```

## Backend setup
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API will run at `http://localhost:8000`.

## Frontend setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:5173`.

## Quick start
1. Start the backend.
2. In another terminal, start the frontend.
3. Click **Load Sample Graph** or add your own nodes and edges.
4. Pick source, destination, and optimize by `distance`, `time`, or `cost`.
5. Click **Find Route**.

## Sample route request
```bash
curl -X POST http://localhost:8000/route \
  -H "Content-Type: application/json" \
  -d '{
    "source": "A",
    "destination": "D",
    "weight": "distance"
  }'
```

## Notes
- The graph is directed right now for simplicity.
- Node deletion also removes connected edges.
- This version is intentionally lightweight and interview-friendly.
- Stretch work like dynamic traffic, caching, and multi-stop optimization can be added next.

## Good next steps
- day 6+: improve the UI/UX
- add traffic multipliers
- add LRU cache for repeated route queries
- add A* and multi-stop optimization
- persist data with SQLite
