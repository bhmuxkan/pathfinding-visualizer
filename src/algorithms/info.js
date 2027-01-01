export const info = {
  dijkstra: {
    idea: "Always expand the closest unvisited cell. The search spreads outward in order of distance from the start.",
    structure: "Priority queue, ordered by distance",
    time: "O((V + E) log V) with a binary heap",
    shortest: "Yes, if no edge has a negative cost",
    use: "Road networks where some routes cost more than others.",
  },
  astar: {
    idea: "Like Dijkstra, but it also estimates the distance left to the goal, so it tries promising cells first.",
    structure: "Priority queue, ordered by f = g + h",
    time: "O((V + E) log V) worst case with a binary heap",
    shortest: "Yes, if the estimate never exceeds the real distance",
    use: "Game characters and map navigation.",
  },
  bfs: {
    idea: "Visit every cell one step away, then every cell two steps away, and so on.",
    structure: "Queue (first in, first out)",
    time: "O(V + E)",
    shortest: "Yes, when every move costs the same",
    use: "Fewest hops in a social or computer network.",
  },
  dfs: {
    idea: "Follow one route as far as it goes, then back up and try another.",
    structure: "Stack (last in, first out)",
    time: "O(V + E)",
    shortest: "No. It returns the first path it finds",
    use: "Maze generation, cycle detection, topological sorting.",
  },
};
