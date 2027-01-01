import React, { useEffect, useMemo, useRef, useState } from "react";
import { dijkstra } from "../algorithms/dijkstra";
import { astar } from "../algorithms/astar";
import { bfs } from "../algorithms/bfs";
import { dfs } from "../algorithms/dfs";
import { info } from "../algorithms/info";
import { createGrid, getNeighbors, numCols, startNode, endNode } from "../utils/grid";

const algorithms = {
  dijkstra: { name: "Dijkstra", run: dijkstra },
  astar: { name: "A*", run: astar },
  bfs: { name: "BFS", run: bfs },
  dfs: { name: "DFS", run: dfs },
};

const STEP_MS = 20;
const keyOf = (node) => `${node.row}-${node.col}`;

// the algorithms write onto the nodes, so each search gets a fresh grid
function search(id, start, end, walls) {
  const grid = createGrid();
  grid.flat().forEach((node) => (node.isWall = walls.has(keyOf(node))));
  const to = grid[end.row][end.col];
  const visited = algorithms[id].run(grid, grid[start.row][start.col], to, getNeighbors);
  const found = visited.includes(to);
  const path = [];
  for (let node = found ? to : null; node; node = node.previousNode) {
    path.unshift(node);
  }
  return { visited, path, found };
}

export default function PathfindingVisualizer() {
  const [algorithm, setAlgorithm] = useState("dijkstra");
  const [start, setStart] = useState(startNode);
  const [end, setEnd] = useState(endNode);
  const [walls, setWalls] = useState(new Set());
  const [marks, setMarks] = useState({});
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);
  const drag = useRef(null); // "start", "end", "draw" or "erase"
  const timers = useRef([]);

  const stopTimers = () => timers.current.forEach(clearTimeout);

  useEffect(() => {
    const release = () => (drag.current = null);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      stopTimers();
    };
  }, []);

  const clearSearch = () => {
    stopTimers();
    timers.current = [];
    setMarks({});
    setResult(null);
    setRunning(false);
  };

  const apply = (row, col) => {
    const key = `${row}-${col}`;
    const isStart = key === keyOf(start);
    const isEnd = key === keyOf(end);

    if (drag.current === "start" || drag.current === "end") {
      if (isStart || isEnd || walls.has(key)) return;
      (drag.current === "start" ? setStart : setEnd)({ row, col });
    } else {
      if (isStart || isEnd) return;
      const next = new Set(walls);
      drag.current === "draw" ? next.add(key) : next.delete(key);
      setWalls(next);
    }
    clearSearch();
  };

  const handlePointerDown = (e, row, col) => {
    if (running) return;
    // lets touch drags reach other cells
    e.target.releasePointerCapture(e.pointerId);
    const key = `${row}-${col}`;
    if (key === keyOf(start)) drag.current = "start";
    else if (key === keyOf(end)) drag.current = "end";
    else {
      drag.current = walls.has(key) ? "erase" : "draw";
      apply(row, col);
    }
  };

  const visualize = () => {
    clearSearch();
    setRunning(true);

    const { visited, path, found } = search(algorithm, start, end, walls);

    const frames = [
      ...visited.map((node) => [node, "visited-node"]),
      ...path.map((node) => [node, "path-node"]),
    ];
    timers.current = frames.map(([node, mark], i) =>
      setTimeout(() => setMarks((m) => ({ ...m, [keyOf(node)]: mark })), STEP_MS * i)
    );
    timers.current.push(
      setTimeout(() => {
        setResult({ found, visited: visited.length, steps: path.length - 1 });
        setRunning(false);
      }, STEP_MS * frames.length)
    );
  };

  const reset = () => {
    clearSearch();
    setWalls(new Set());
    setStart(startNode);
    setEnd(endNode);
  };

  const classFor = (node) => {
    const key = keyOf(node);
    if (key === keyOf(start)) return "grid-cell start-node";
    if (key === keyOf(end)) return "grid-cell end-node";
    if (walls.has(key)) return "grid-cell wall-node";
    return `grid-cell ${marks[key] || ""}`;
  };

  const comparison = useMemo(
    () => Object.keys(algorithms).map((id) => ({ id, ...search(id, start, end, walls) })),
    [start, end, walls]
  );
  const current = info[algorithm];

  return (
    <main className="page">
      <header>
        <h1>Pathfinding Visualizer</h1>
        <p>See how four classic search algorithms explore the same maze.</p>
      </header>

      <div className="controls">
        <div className="tabs">
          {Object.entries(algorithms).map(([id, { name }]) => (
            <button
              key={id}
              className={id === algorithm ? "tab active" : "tab"}
              aria-pressed={id === algorithm}
              disabled={running}
              onClick={() => {
                setAlgorithm(id);
                clearSearch();
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="actions">
          <button className="btn" onClick={reset}>Reset</button>
          <button className="btn btn-primary" onClick={visualize} disabled={running}>
            {running ? "Searching..." : "Visualize"}
          </button>
        </div>
      </div>

      <div className="layout">
        <section className="panel board">
          <div className="grid-container" style={{ gridTemplateColumns: `repeat(${numCols}, max-content)` }}>
            {createGrid().flat().map((node) => (
              <div
                key={keyOf(node)}
                className={classFor(node)}
                onPointerDown={(e) => handlePointerDown(e, node.row, node.col)}
                onPointerEnter={() => drag.current && !running && apply(node.row, node.col)}
              />
            ))}
          </div>
          <ul className="legend">
            <li><i className="start-node" />Start</li>
            <li><i className="end-node" />End</li>
            <li><i className="wall-node" />Wall</li>
            <li><i className="visited-node" />Visited</li>
            <li><i className="path-node" />Path</li>
          </ul>
          <p className="status" role="status">
            {!result
              ? "Drag the start or end to move it. Drag on empty cells to draw walls."
              : !result.found
              ? "No path found. The walls cut the end off from the start."
              : `Visited ${result.visited} cells and found a path of ${result.steps} steps.`}
          </p>
        </section>

        <aside className="panel">
          <h2>How {algorithms[algorithm].name} works</h2>
          <p>{current.idea}</p>
          <dl>
            <dt>Data structure</dt><dd>{current.structure}</dd>
            <dt>Time complexity</dt><dd>{current.time}</dd>
            <dt>Shortest path?</dt><dd>{current.shortest}</dd>
            <dt>Used for</dt><dd>{current.use}</dd>
          </dl>
          <p className="note">
            V is the number of cells and E the connections between them. The code here favours
            readability over speed: it uses sorted arrays instead of a binary heap.
          </p>
        </aside>
      </div>

      <section className="panel">
        <h2>Compare on this maze</h2>
        <table>
          <thead>
            <tr><th>Algorithm</th><th>Cells visited</th><th>Path steps</th></tr>
          </thead>
          <tbody>
            {comparison.map(({ id, visited, path, found }) => (
              <tr key={id} className={id === algorithm ? "active" : ""}>
                <td>{algorithms[id].name}</td>
                <td>{visited.length}</td>
                <td>{found ? path.length - 1 : "No path"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          Try this: build a long wall with one gap, then compare. Fewer visited cells means less
          searching; fewer steps means a better route.
        </p>
      </section>
    </main>
  );
}
